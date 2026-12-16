import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { cmdBuild, listExamples } from '../bin/rf.mjs';

const HOME = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BIN = path.join(HOME, 'bin', 'rf.mjs');
const ALLOWED_AG_FIELDS = new Set(['name', 'displayName', 'version', 'description', 'logo', 'suggestedPrompts', 'author', 'homepage', 'repository', 'disabled']);

function walk(dir) {
	const out = [];
	for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, e.name);
		if (e.isDirectory()) out.push(...walk(full));
		else out.push(full);
	}
	return out;
}

function assertValidZip(zipPath) {
	const buf = fs.readFileSync(zipPath);
	assert.ok(buf.length > 22, `ZIP too small: ${zipPath}`);
	assert.equal(buf.readUInt32LE(0), 0x04034b50, `Invalid local header signature: ${zipPath}`);
	const eocdOffset = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
	assert.ok(eocdOffset >= 0, `Missing EOCD signature: ${zipPath}`);
	const entryCount = buf.readUInt16LE(eocdOffset + 10);
	assert.ok(entryCount > 0, `Empty ZIP archive: ${zipPath}`);
	return entryCount;
}

// 1. Build and validate every example profile across all 3 targets
const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), 'rf-smoke-'));
try {
	for (const example of listExamples()) {
		const exampleDir = path.join(HOME, 'examples', example);
		const outDir = path.join(tmpBase, example);
		const { skillNames, cfg } = cmdBuild(exampleDir, { out: outDir, quiet: true });
		assert.equal(skillNames.length, 8, `${example}: expected 8 skills`);

		// Check no unresolved template placeholders in generated text files
		for (const file of walk(outDir)) {
			if (!/\.(md|json|sh|css|txt)$/i.test(file)) continue;
			const content = fs.readFileSync(file, 'utf8');
			assert.ok(!/\{\{[^}]+\}\}/.test(content), `Unresolved template placeholder in ${file}`);
		}

		// Validate claude-plugin + .plugin archive
		const cpManifest = JSON.parse(fs.readFileSync(path.join(outDir, 'claude-plugin', '.claude-plugin', 'plugin.json'), 'utf8'));
		assert.equal(cpManifest.name, cfg.plugin.name);
		const pluginZip = path.join(outDir, `${cfg.plugin.name}.plugin`);
		const pluginEntries = assertValidZip(pluginZip);
		assert.ok(pluginEntries >= 10, `${example}: .plugin archive has too few entries`);

		// Validate antigravity-plugin manifest & rules
		const agManifest = JSON.parse(fs.readFileSync(path.join(outDir, 'antigravity-plugin', 'plugin.json'), 'utf8'));
		for (const key of Object.keys(agManifest)) {
			assert.ok(ALLOWED_AG_FIELDS.has(key), `Invalid Antigravity plugin.json field "${key}"`);
		}
		const agRules = fs.readFileSync(path.join(outDir, 'antigravity-plugin', 'rules', 'AGENTS.md'), 'utf8');
		assert.ok(agRules.includes('NO JAVASCRIPT'), `${example}: AGENTS.md missing Rule #1`);

		// Validate standalone .skill ZIPs
		for (const skill of skillNames) {
			const skillZip = path.join(outDir, 'skills', `${skill}.skill`);
			assertValidZip(skillZip);
		}

		// Validate fixed build_document.sh (no duplicate --metadata title)
		const buildSh = fs.readFileSync(path.join(outDir, 'claude-plugin', 'skills', 'role-analysis-hr-script', 'scripts', 'build_document.sh'), 'utf8');
		assert.ok(buildSh.includes('--metadata pagetitle='), 'build_document.sh must use pagetitle for PDF');
		assert.ok(!buildSh.includes('--metadata title='), 'build_document.sh must not pass duplicate title metadata');

		console.log(`ok ${example} — ${skillNames.length} skills, 3 targets (${pluginEntries} entries in .plugin)`);
	}

	// 2. Verify regular LinkedIn mode (product-company has no Sales Navigator)
	const prodStrategy = fs.readFileSync(path.join(tmpBase, 'product-company', 'claude-plugin', 'skills', 'sourcing-strategy-generator', 'SKILL.md'), 'utf8');
	assert.ok(prodStrategy.includes('--source linkedin'), 'product-company should default to --source linkedin');
	assert.ok(!prodStrategy.includes('Sales Navigator block:'), 'product-company should omit Sales Navigator block');
	const prodLinkedin = fs.readFileSync(path.join(tmpBase, 'product-company', 'claude-plugin', 'skills', 'linkedin-candidate-sourcing', 'SKILL.md'), 'utf8');
	assert.ok(prodLinkedin.includes('regular LinkedIn search'), 'product-company should default to regular LinkedIn search');
	console.log('ok linkedin-free mode — verified without Sales Navigator');

	// 3. Verify CLI commands: list, doctor, init
	const listOut = execFileSync(process.execPath, [BIN, 'list'], { encoding: 'utf8' });
	assert.ok(listOut.includes('peopleforce') && listOut.includes('greenhouse') && listOut.includes('ashby'));
	const docOut = execFileSync(process.execPath, [BIN, 'doctor', path.join(HOME, 'examples', 'outsourcing-agency')], { encoding: 'utf8' });
	assert.ok(docOut.includes('Northstar Dev'));
	const initDir = path.join(tmpBase, 'inited-profile');
	execFileSync(process.execPath, [BIN, 'init', initDir, '--from', 'product-company'], { encoding: 'utf8' });
	assert.ok(fs.existsSync(path.join(initDir, 'config.json')));
	console.log('ok cli — list, doctor, init');

	// 4. Privacy guard: ensure zero real personal/company identifiers in repo source
	const forbidden = ['Limestone', 'cher-crm', 'Iryna'];
	for (const file of walk(HOME)) {
		const rel = path.relative(HOME, file);
		if (rel.startsWith('.git') || rel.startsWith('dist') || rel.startsWith('node_modules') || rel === path.join('test', 'smoke.mjs')) continue;
		if (!/\.(md|json|mjs|sh|css|txt)$/i.test(file)) continue;
		const content = fs.readFileSync(file, 'utf8');
		for (const word of forbidden) {
			assert.ok(!content.toLowerCase().includes(word.toLowerCase()), `Forbidden real-data string "${word}" found in ${rel}`);
		}
	}
	console.log('ok privacy — zero real personal/company data in repo');
} finally {
	fs.rmSync(tmpBase, { recursive: true, force: true });
}
