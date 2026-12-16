// Local recruiting dashboard server (127.0.0.1 only, zero dependencies, Node >= 18).
// Scans a directory for role artifact folders containing candidates.jsonl (+ optional role.md),
// serves a multi-role funnel UI, and allows updating recruiter-owned fields (status, fav, rec)
// without ever modifying original found dates or candidate evidence.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cmdBuild, listAdapters } from './recruiterf.mjs';

const HOME = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HTML_PATH = path.join(HOME, 'dashboard', 'index.html');
export const DEFAULT_PORT = 4337;

function parseRoleMeta(dir) {
	const meta = {
		slug: path.basename(dir),
		title: path.basename(dir),
		status: 'sourcing',
		priority: 'normal',
		ats: '',
		budget: '',
		location: '',
	};
	const roleMd = path.join(dir, 'role.md');
	if (fs.existsSync(roleMd)) {
		const txt = fs.readFileSync(roleMd, 'utf8');
		const pick = (k) => {
			const m = txt.match(new RegExp(`\\*\\*${k}:\\*\\*\\s*(.+)`, 'i'));
			return m ? m[1].trim() : '';
		};
		meta.title = pick('Role') || meta.title;
		meta.status = (pick('Status') || meta.status).toLowerCase().split(/\s|\|/)[0];
		meta.priority = (pick('Priority') || meta.priority).toLowerCase().split(/\s|\|/)[0];
		meta.ats = pick('ATS') || '';
		meta.budget = pick('Budget') || '';
		meta.location = pick('Location / Format') || pick('Location') || '';
	} else {
		const idx = path.join(dir, 'index.html');
		if (fs.existsSync(idx)) {
			const m = fs.readFileSync(idx, 'utf8').match(/<h1>([^<]+)<\/h1>/i);
			if (m) meta.title = m[1].trim();
		}
	}
	return meta;
}

function readCandidates(jsonlPath) {
	if (!fs.existsSync(jsonlPath)) return [];
	return fs
		.readFileSync(jsonlPath, 'utf8')
		.trim()
		.split('\n')
		.filter(Boolean)
		.map((line) => {
			try {
				return JSON.parse(line);
			} catch {
				return null;
			}
		})
		.filter(Boolean);
}

export function scanRoles(rootDir) {
	const absRoot = path.resolve(rootDir);
	if (!fs.existsSync(absRoot)) return [];
	const roleDirs = [];

	// Support either pointing directly at one role dir OR a parent directory of role dirs
	if (fs.existsSync(path.join(absRoot, 'candidates.jsonl'))) {
		roleDirs.push(absRoot);
	} else {
		for (const e of fs.readdirSync(absRoot, { withFileTypes: true })) {
			if (!e.isDirectory() || e.name.startsWith('.')) continue;
			const sub = path.join(absRoot, e.name);
			if (fs.existsSync(path.join(sub, 'candidates.jsonl')) || fs.existsSync(path.join(sub, 'role.md'))) {
				roleDirs.push(sub);
			}
		}
	}

	const today = new Date().toISOString().slice(0, 10);
	const weekAgo = new Date(Date.now() - 7 * 86400_000).toISOString().slice(0, 10);

	return roleDirs
		.map((dir) => {
			const meta = parseRoleMeta(dir);
			const candidates = readCandidates(path.join(dir, 'candidates.jsonl'));
			const match = candidates.filter((c) => c.cls === 'MATCH').length;
			const borderline = candidates.filter((c) => c.cls === 'BORDERLINE').length;
			const foundToday = candidates.filter((c) => c.found === today).length;
			const found7d = candidates.filter((c) => c.found && c.found >= weekAgo).length;
			const lastFound = candidates.reduce((max, c) => (c.found && c.found > max ? c.found : max), '');
			return {
				...meta,
				dir,
				counts: { total: candidates.length, match, borderline, unrated: candidates.length - match - borderline, foundToday, found7d },
				lastFound,
				candidates,
			};
		})
		.sort((a, b) => (b.lastFound || '').localeCompare(a.lastFound || '') || a.title.localeCompare(b.title));
}

function updateCandidate(rootDir, { slug, id, status, fav, rec }) {
	const roles = scanRoles(rootDir);
	const role = roles.find((r) => r.slug === slug);
	if (!role) return { ok: false, error: `Role "${slug}" not found` };
	const jsonlPath = path.join(role.dir, 'candidates.jsonl');
	const rows = readCandidates(jsonlPath);
	const target = rows.find((c) => c.id === id);
	if (!target) return { ok: false, error: `Candidate "${id}" not found in "${slug}"` };
	// Strictly update recruiter-owned fields only — never touch found, url, notes, cls
	if (status !== undefined) target.status = String(status);
	if (fav !== undefined) target.fav = fav ? true : null;
	if (rec !== undefined) target.rec = rec ? String(rec) : null;
	fs.writeFileSync(jsonlPath, rows.map((c) => JSON.stringify(c)).join('\n') + '\n', 'utf8');
	return { ok: true, candidate: target };
}

function readProfileState(profileDir) {
	const cfgPath = path.join(profileDir, 'config.json');
	const configured = fs.existsSync(cfgPath);
	const config = configured ? JSON.parse(fs.readFileSync(cfgPath, 'utf8')) : null;
	const readDoc = (name) => {
		const p = path.join(profileDir, 'docs', name);
		return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
	};
	const pluginName = config?.plugin?.name || (config?.profileName ? `${config.profileName}-kit` : '');
	const outDir = config?.output?.dir ? path.resolve(HOME, config.output.dir) : path.join(HOME, 'dist', config?.profileName || 'local-profile');
	const pluginPath = pluginName ? path.join(outDir, `${pluginName}.plugin`) : '';
	return {
		configured,
		profileDir,
		config,
		docs: {
			company: readDoc('company.md'),
			communicationStyle: readDoc('communication-style.md'),
			techGlossary: readDoc('tech-glossary.md'),
		},
		options: {
			ats: listAdapters('ats'),
			crm: listAdapters('crm'),
			sourcing: listAdapters('sourcing'),
		},
		builtPlugin: pluginPath && fs.existsSync(pluginPath) ? { name: path.basename(pluginPath), path: pluginPath, antigravityDir: path.join(outDir, 'antigravity-plugin') } : null,
	};
}

function saveAndBuildProfile(profileDir, payload) {
	const slug = String(payload.companyName || 'my-team')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '') || 'my-team';
	const pluginName = `${slug}-recruiting`;
	const channels = Array.isArray(payload.channels) && payload.channels.length ? payload.channels : ['linkedin-free', 'github', 'google-xray'];
	const defaultLinkedin = payload.defaultLinkedinSource === 'salesnav' && channels.includes('linkedin-salesnav') ? 'salesnav' : 'linkedin';
	const langs = Array.isArray(payload.candidateLanguages) && payload.candidateLanguages.length ? payload.candidateLanguages : ['English'];

	const docsMap = {};
	const writeDoc = (key, filename, text) => {
		if (text && String(text).trim()) {
			const p = path.join(profileDir, 'docs', filename);
			fs.mkdirSync(path.dirname(p), { recursive: true });
			fs.writeFileSync(p, String(text).trim() + '\n', 'utf8');
			docsMap[key] = `docs/${filename}`;
		}
	};
	writeDoc('company', 'company.md', payload.companyDoc);
	writeDoc('communicationStyle', 'communication-style.md', payload.styleDoc);
	writeDoc('techGlossary', 'tech-glossary.md', payload.glossaryDoc);

	const outRel = path.join('dist', slug);
	const cfg = {
		profileName: slug,
		recruiter: {
			name: String(payload.recruiterName || 'Recruiter').trim(),
			role: String(payload.recruiterRole || 'IT Recruiter').trim(),
			signature: {
				en: String(payload.signatureEn || payload.recruiterName || 'Recruiter').trim(),
				uk: String(payload.signatureUk || payload.recruiterName || 'Рекрутер').trim(),
			},
			markets: String(payload.markets || 'Europe, Remote')
				.split(',')
				.map((s) => s.trim())
				.filter(Boolean),
		},
		company: {
			name: String(payload.companyName || 'My Company').trim(),
			type: payload.companyType === 'outsourcing' ? 'outsourcing' : 'product',
			stakeholderTitle: String(payload.stakeholderTitle || (payload.companyType === 'outsourcing' ? 'Resource Manager' : 'Hiring Manager')).trim(),
			contractType: String(payload.contractType || 'Full-time employment or B2B contract').trim(),
			hq: String(payload.hq || 'Remote').trim(),
		},
		ats: {
			type: payload.atsType || 'generic',
			label: String(payload.atsLabel || '').trim(),
		},
		crm: {
			type: payload.crmType || 'artifact',
			label: String(payload.crmLabel || '').trim(),
			baseUrl: String(payload.crmBaseUrl || '').trim(),
			tokenFile: String(payload.crmTokenFile || '').trim(),
		},
		sourcing: {
			channels,
			defaultLinkedinSource: defaultLinkedin,
			maxPagesPerQuery: 10,
			dailyProfileCap: '80-100',
			pacingSeconds: '8-10',
			allowBrowserJs: false,
		},
		languages: {
			analysis: String(payload.analysisLang || 'English').trim(),
			stakeholder: String(payload.stakeholderLang || 'English').trim(),
			pitch: 'English',
			screening: 'English',
			candidate: langs,
		},
		docs: docsMap,
		plugin: {
			name: pluginName,
			displayName: `${String(payload.companyName || 'My Company').trim()} Recruiting`,
			version: '0.1.0',
			description: `End-to-end IT recruiting & sourcing plugin for ${String(payload.companyName || 'My Company').trim()}.`,
		},
		output: {
			dir: outRel,
			targets: ['claude-plugin', 'antigravity-plugin', 'skill-zip'],
		},
	};

	fs.mkdirSync(profileDir, { recursive: true });
	const cfgPath = path.join(profileDir, 'config.json');
	fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n', 'utf8');
	const built = cmdBuild(cfgPath, { quiet: true });
	return { ok: true, state: readProfileState(profileDir), built: { outDir: built.outDir, skills: built.skillNames.length } };
}

export function startDashboard({ rootDir, profileDir, port = DEFAULT_PORT, quiet = false } = {}) {
	const absRoot = path.resolve(rootDir || process.cwd());
	const absProfileDir = path.resolve(profileDir || path.join(HOME, '.rf'));
	const server = http.createServer((req, res) => {
		const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
		if (req.method === 'GET' && url.pathname === '/api/ping') {
			res.writeHead(200, { 'content-type': 'application/json' });
			res.end(JSON.stringify({ ok: true }));
			return;
		}
		if (req.method === 'GET' && url.pathname === '/api/profile') {
			res.writeHead(200, { 'content-type': 'application/json' });
			res.end(JSON.stringify(readProfileState(absProfileDir)));
			return;
		}
		if (req.method === 'POST' && url.pathname === '/api/profile') {
			let body = '';
			req.on('data', (c) => (body += c));
			req.on('end', () => {
				try {
					const payload = JSON.parse(body || '{}');
					const result = saveAndBuildProfile(absProfileDir, payload);
					res.writeHead(200, { 'content-type': 'application/json' });
					res.end(JSON.stringify(result));
				} catch (err) {
					res.writeHead(400, { 'content-type': 'application/json' });
					res.end(JSON.stringify({ ok: false, error: err.message }));
				}
			});
			return;
		}
		if (req.method === 'GET' && url.pathname === '/api/download/plugin') {
			const st = readProfileState(absProfileDir);
			if (!st.builtPlugin || !fs.existsSync(st.builtPlugin.path)) {
				res.writeHead(404, { 'content-type': 'text/plain' });
				res.end('No built .plugin found yet. Save your profile first.');
				return;
			}
			res.writeHead(200, {
				'content-type': 'application/zip',
				'content-disposition': `attachment; filename="${st.builtPlugin.name}"`,
			});
			res.end(fs.readFileSync(st.builtPlugin.path));
			return;
		}
		if (req.method === 'GET' && url.pathname === '/api/state') {
			const roles = scanRoles(absRoot);
			const profile = readProfileState(absProfileDir);
			const summary = roles.reduce(
				(acc, r) => ({
					roles: acc.roles + 1,
					total: acc.total + r.counts.total,
					match: acc.match + r.counts.match,
					borderline: acc.borderline + r.counts.borderline,
					foundToday: acc.foundToday + r.counts.foundToday,
					found7d: acc.found7d + r.counts.found7d,
				}),
				{ roles: 0, total: 0, match: 0, borderline: 0, foundToday: 0, found7d: 0 },
			);
			res.writeHead(200, { 'content-type': 'application/json' });
			res.end(JSON.stringify({ rootDir: absRoot, configured: profile.configured, summary, roles }));
			return;
		}
		if (req.method === 'POST' && url.pathname === '/api/candidate') {
			let body = '';
			req.on('data', (c) => (body += c));
			req.on('end', () => {
				try {
					const payload = JSON.parse(body || '{}');
					const result = updateCandidate(absRoot, payload);
					res.writeHead(result.ok ? 200 : 400, { 'content-type': 'application/json' });
					res.end(JSON.stringify(result));
				} catch (err) {
					res.writeHead(400, { 'content-type': 'application/json' });
					res.end(JSON.stringify({ ok: false, error: err.message }));
				}
			});
			return;
		}
		if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html' || url.pathname === '/setup')) {
			res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
			res.end(fs.readFileSync(HTML_PATH, 'utf8'));
			return;
		}
		res.writeHead(404, { 'content-type': 'text/plain' });
		res.end('Not found');
	});

	return new Promise((resolve, reject) => {
		server.on('error', reject);
		server.listen(port, '127.0.0.1', () => {
			const actualPort = server.address().port;
			if (!quiet) {
				console.log(`recruiterf dashboard → http://127.0.0.1:${actualPort}  (scanning ${absRoot}; Ctrl+C to stop)`);
			}
			resolve({ server, port: actualPort });
		});
	});
}
