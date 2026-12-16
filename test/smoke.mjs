import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { cmdBuild, cmdUpdate, listExamples } from '../bin/recruiterf.mjs';
import { startDashboard } from '../bin/dashboard.mjs';

const HOME = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BIN = path.join(HOME, 'bin', 'recruiterf.mjs');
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
		assert.equal(skillNames.length, 10, `${example}: expected 10 skills`);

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
		assert.ok(agRules.includes('NO JS / NO JSON / NO BROWSER INJECTIONS'), `${example}: AGENTS.md missing universal no-JS/no-JSON ban`);

		// Validate standalone .skill ZIPs, token budget, and universal no-JS/no-JSON ban in ALL skills
		for (const skill of skillNames) {
			const skillZip = path.join(outDir, 'skills', `${skill}.skill`);
			assertValidZip(skillZip);
			const skillMd = fs.readFileSync(path.join(outDir, 'claude-plugin', 'skills', skill, 'SKILL.md'), 'utf8');
			const estTok = Math.ceil(skillMd.length / 4);
			assert.ok(estTok <= 1000, `${example}/${skill}: SKILL.md too large (${estTok} est. tokens > 1000)`);
			const privRef = fs.readFileSync(path.join(outDir, 'claude-plugin', 'skills', skill, 'references', 'privacy.md'), 'utf8');
			assert.ok(privRef.includes('NO JS, NO JSON, NO BROWSER INJECTIONS'), `${example}/${skill}: missing universal no-JS/no-JSON rule`);
		}

		// Validate fixed build_document.sh (no duplicate --metadata title)
		const buildSh = fs.readFileSync(path.join(outDir, 'claude-plugin', 'skills', 'role-analysis-hr-script', 'scripts', 'build_document.sh'), 'utf8');
		assert.ok(buildSh.includes('--metadata pagetitle='), 'build_document.sh must use pagetitle for PDF');
		assert.ok(!buildSh.includes('--metadata title='), 'build_document.sh must not pass duplicate title metadata');

		console.log(`ok ${example} — ${skillNames.length} skills, 3 targets (${pluginEntries} entries in .plugin)`);
	}

	// 2. Verify regular LinkedIn mode & conditional bundling (product-company has no Sales Navigator and English-only)
	const prodStrategy = fs.readFileSync(path.join(tmpBase, 'product-company', 'claude-plugin', 'skills', 'sourcing-strategy-generator', 'SKILL.md'), 'utf8');
	assert.ok(prodStrategy.includes('--source linkedin'), 'product-company should default to --source linkedin');
	assert.ok(!prodStrategy.includes('Sales Navigator block:'), 'product-company should omit Sales Navigator block');
	const prodLinkedin = fs.readFileSync(path.join(tmpBase, 'product-company', 'claude-plugin', 'skills', 'linkedin-candidate-sourcing', 'SKILL.md'), 'utf8');
	assert.ok(prodLinkedin.includes('regular LinkedIn search'), 'product-company should default to regular LinkedIn search');
	assert.ok(
		!fs.existsSync(path.join(tmpBase, 'product-company', 'claude-plugin', 'skills', 'linkedin-candidate-sourcing', 'references', 'sourcing-linkedin-salesnav.md')),
		'product-company must not bundle sourcing-linkedin-salesnav.md',
	);
	const prodRejection = fs.readFileSync(path.join(tmpBase, 'product-company', 'claude-plugin', 'skills', 'candidate-rejection', 'SKILL.md'), 'utf8');
	assert.ok(!prodRejection.includes('Ukrainian Mirror'), 'English-only profile must omit Ukrainian Mirror');
	const prodFollowup = fs.readFileSync(path.join(tmpBase, 'product-company', 'claude-plugin', 'skills', 'interview-followup', 'SKILL.md'), 'utf8');
	assert.ok(!prodFollowup.includes('Ukrainian:'), 'English-only profile must omit Ukrainian followup line');
	console.log('ok conditional bundling — linkedin-free & language gating verified');

	// 2b. Verify deterministic helper script (pitch-check, dedupe, tenure)
	const helper = path.join(HOME, 'core', 'scripts', 'rf-helper.mjs');
	const pitchOk = execFileSync(process.execPath, [helper, 'pitch-check', 'Hi Alex, we are hiring a Senior Go Engineer at Kestrel Labs [role link] to build distributed telemetry. Interested? Send me your CV!'], { encoding: 'utf8' });
	assert.ok(pitchOk.startsWith('OK'), `pitch-check expected OK, got: ${pitchOk}`);

	const existingFile = path.join(tmpBase, 'existing.json');
	const incomingFile = path.join(tmpBase, 'incoming.json');
	fs.writeFileSync(existingFile, JSON.stringify(['https://www.linkedin.com/in/jane-doe/?trk=abc']));
	fs.writeFileSync(incomingFile, JSON.stringify(['https://linkedin.com/in/Jane-Doe/en/', 'https://www.linkedin.com/in/new-dev/', 'https://www.linkedin.com/sales/lead/ACw123,NAME_SEARCH,x']));
	const dedupeRes = JSON.parse(execFileSync(process.execPath, [helper, 'dedupe', existingFile, incomingFile], { encoding: 'utf8' }));
	assert.deepEqual(dedupeRes.unique, ['https://www.linkedin.com/in/new-dev/']);
	assert.equal(dedupeRes.duplicates.length, 1);
	assert.equal(dedupeRes.invalidSalesNav.length, 1);

	const jobsFile = path.join(tmpBase, 'jobs.json');
	fs.writeFileSync(
		jobsFile,
		JSON.stringify([
			{ employer: 'Alpha', title: 'Mid Dev', start: '2023-01', end: '2024-01' },
			{ employer: 'Alpha', title: 'Senior Dev', start: '2024-02', end: '2025-06' },
			{ employer: 'Beta', title: 'Consultant', start: '2024-06', end: '2025-01' },
		]),
	);
	const tenureRes = JSON.parse(execFileSync(process.execPath, [helper, 'tenure', jobsFile], { encoding: 'utf8' }));
	assert.equal(tenureRes.jobs.length, 2, 'consecutive roles at the same employer must be merged into one stint');
	assert.equal(tenureRes.jobs[0].months, 30);
	assert.equal(tenureRes.overlaps.length, 1);
	assert.equal(tenureRes.overlaps[0].months, 8);

	// Test incremental role artifact creation & date-preserving update
	const artDir = path.join(tmpBase, 'role-artifact');
	const batch1 = path.join(tmpBase, 'batch1.json');
	const batch2 = path.join(tmpBase, 'batch2.json');
	fs.writeFileSync(
		batch1,
		JSON.stringify([
			{ name: 'Ada Example', url: 'https://www.linkedin.com/in/ada-example/', headline: 'Senior Node.js Engineer', loc: 'Poland', stack: ['node', 'typescript', 'aws'], cls: 'full', notes: '7 yrs Node.js' },
		]),
	);
	const r1 = JSON.parse(execFileSync(process.execPath, [helper, 'artifact', artDir, '--title', 'Senior Node.js — Poland', '--label', 'senior-node-poland', '--add', batch1, '--date', '2026-12-10'], { encoding: 'utf8' }));
	assert.equal(r1.added, 1);
	assert.equal(r1.match, 1);
	assert.ok(fs.existsSync(path.join(artDir, 'index.html')));

	fs.writeFileSync(
		batch2,
		JSON.stringify([
			{ name: 'Ada Example', url: 'https://linkedin.com/in/ada-example/uk/?trk=1', headline: 'Dup', loc: 'Poland', stack: ['node'], cls: 'MATCH', notes: 'dup' },
			{ name: 'Bad Lead', url: 'https://www.linkedin.com/sales/lead/ACw999,NAME_SEARCH,x', headline: 'Lead', loc: 'Poland', stack: ['node'], cls: 'MATCH', notes: 'bad' },
			{ name: 'Taras Demo', url: 'https://www.linkedin.com/in/taras-demo/en/', headline: 'Full-Stack Dev', loc: 'Warsaw, Poland', stack: ['node', 'react'], cls: 'borderline', notes: '4.5 yrs Node.js' },
		]),
	);
	const r2 = JSON.parse(execFileSync(process.execPath, [helper, 'artifact', artDir, '--title', 'Senior Node.js — Poland', '--label', 'senior-node-poland', '--add', batch2, '--date', '2026-12-16'], { encoding: 'utf8' }));
	assert.equal(r2.added, 1);
	assert.equal(r2.skippedDuplicates, 1);
	assert.equal(r2.invalidSalesNav, 1);
	assert.equal(r2.total, 2);
	const lines = fs
		.readFileSync(path.join(artDir, 'candidates.jsonl'), 'utf8')
		.trim()
		.split('\n')
		.map((l) => JSON.parse(l));
	assert.equal(lines[0].found, '2026-12-10', 'existing candidate must keep original found date');
	assert.equal(lines[1].found, '2026-12-16', 'new candidate must get current found date');
	assert.equal(lines[1].url, 'https://www.linkedin.com/in/taras-demo/', 'locale suffix must be stripped');
	console.log('ok rf-helper — pitch-check, dedupe, tenure (incl. same-employer merge), artifact');

	// 2c. Verify local dashboard server (/api/state, /api/candidate, /api/profile auto-setup & /api/download/plugin)
	const tmpProfileDir = path.join(tmpBase, 'rf-profile');
	const { server, port } = await startDashboard({ rootDir: tmpBase, profileDir: tmpProfileDir, port: 0, quiet: true });
	try {
		const prof0 = await (await fetch(`http://127.0.0.1:${port}/api/profile`)).json();
		assert.equal(prof0.configured, false, 'fresh profileDir must report configured=false');

		const stateRes = await fetch(`http://127.0.0.1:${port}/api/state`);
		assert.equal(stateRes.status, 200);
		const state = await stateRes.json();
		assert.equal(state.configured, false);
		assert.equal(state.summary.roles, 1);
		assert.equal(state.summary.total, 2);

		const updRes = await fetch(`http://127.0.0.1:${port}/api/candidate`, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ slug: 'role-artifact', id: 'ada-example', status: 'hr-call', fav: true, rec: 'Strong AWS depth' }),
		});
		assert.equal(updRes.status, 200);
		const upd = await updRes.json();
		assert.equal(upd.ok, true);
		assert.equal(upd.candidate.status, 'hr-call');
		assert.equal(upd.candidate.fav, true);
		assert.equal(upd.candidate.found, '2026-12-10', 'dashboard update must preserve original found date');

		// Save profile via setup form API and download built .plugin
		const saveRes = await fetch(`http://127.0.0.1:${port}/api/profile`, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({
				recruiterName: 'Dana',
				companyName: 'Orbit Systems',
				companyType: 'product',
				atsType: 'greenhouse',
				crmType: 'artifact',
				defaultLinkedinSource: 'linkedin',
				channels: ['linkedin-free', 'github'],
				candidateLanguages: ['English'],
				companyDoc: '# About Orbit Systems\nRemote-first engineering team.',
			}),
		});
		assert.equal(saveRes.status, 200);
		const saved = await saveRes.json();
		assert.equal(saved.ok, true);
		assert.equal(saved.state.configured, true);
		assert.equal(saved.built.skills, 10);

		const dlRes = await fetch(`http://127.0.0.1:${port}/api/download/plugin`);
		assert.equal(dlRes.status, 200);
		const zipBuf = Buffer.from(await dlRes.arrayBuffer());
		assert.equal(zipBuf.readUInt32LE(0), 0x04034b50, 'downloaded .plugin must be a valid PKZIP');
		fs.rmSync(saved.built.outDir, { recursive: true, force: true });
		console.log('ok dashboard — /api/state, /api/candidate, /api/profile & .plugin download verified');
	} finally {
		await new Promise((r) => server.close(r));
	}

	// 3. Verify CLI commands: list, doctor, init
	const listOut = execFileSync(process.execPath, [BIN, 'list'], { encoding: 'utf8' });
	assert.ok(listOut.includes('peopleforce') && listOut.includes('greenhouse') && listOut.includes('ashby'));
	const docOut = execFileSync(process.execPath, [BIN, 'doctor', path.join(HOME, 'examples', 'outsourcing-agency')], { encoding: 'utf8' });
	assert.ok(docOut.includes('Northstar Dev'));
	const initDir = path.join(tmpBase, 'inited-profile');
	execFileSync(process.execPath, [BIN, 'init', initDir, '--from', 'product-company'], { encoding: 'utf8' });
	assert.ok(fs.existsSync(path.join(initDir, 'config.json')));
	const agSyncDir = path.join(tmpBase, 'ag-installed');
	const updPlugin = cmdUpdate(initDir, { out: path.join(tmpBase, 'upd-out'), install: true, agInstallDir: agSyncDir, quiet: true });
	assert.equal(updPlugin.syncedAntigravity, true);
	assert.ok(fs.existsSync(path.join(agSyncDir, 'plugin.json')));
	console.log('ok cli — list, doctor, init, update (+ Antigravity sync)');

	// 3b. Verify checked-in Marketplace catalog & plugins
	const mpCatalog = JSON.parse(fs.readFileSync(path.join(HOME, '.claude-plugin', 'marketplace.json'), 'utf8'));
	assert.equal(mpCatalog.plugins.length, 1);
	const mpPluginDir = path.resolve(HOME, mpCatalog.plugins[0].source);
	const mpPluginJson = JSON.parse(fs.readFileSync(path.join(mpPluginDir, '.claude-plugin', 'plugin.json'), 'utf8'));
	assert.equal(mpPluginJson.name, 'recruitment-factory');
	assert.equal(fs.readdirSync(path.join(mpPluginDir, 'skills')).length, 10, 'marketplace claude plugin must contain 10 skills');
	const mpAgDir = path.join(HOME, 'plugins', 'antigravity-recruitment-factory');
	const mpAgJson = JSON.parse(fs.readFileSync(path.join(mpAgDir, 'plugin.json'), 'utf8'));
	for (const key of Object.keys(mpAgJson)) {
		assert.ok(ALLOWED_AG_FIELDS.has(key), `Invalid marketplace Antigravity plugin.json field "${key}"`);
	}
	assert.ok(fs.readFileSync(path.join(mpAgDir, 'rules', 'AGENTS.md'), 'utf8').includes('NO JS / NO JSON / NO BROWSER INJECTIONS'));
	for (const file of walk(mpPluginDir)) {
		if (!file.endsWith('.md')) continue;
		const txt = fs.readFileSync(file, 'utf8');
		assert.ok(!/\b(the your|any your|herself)\b/i.test(txt), `Awkward marketplace phrasing in ${file}`);
	}
	console.log('ok marketplace — catalog, Claude plugin, and Antigravity plugin verified');

	// 3c. Verify static GitHub Pages bundle (site/bundle.json + site/index.html)
	const siteBundle = JSON.parse(fs.readFileSync(path.join(HOME, 'site', 'bundle.json'), 'utf8'));
	assert.equal(siteBundle.manifest.skills.length, 10);
	assert.ok(Object.keys(siteBundle.files).length >= 30, 'site/bundle.json missing template files');
	assert.ok(fs.existsSync(path.join(HOME, 'site', 'index.html')));
	console.log(`ok site — bundle.json (${Object.keys(siteBundle.files).length} templates, v${siteBundle.version}) verified`);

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
