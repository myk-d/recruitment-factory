#!/usr/bin/env node
// rf-helper — deterministic recruiting helper for LLM skills (no dependencies, Node >= 18).
// Subcommands:
//   pitch-check "<message>"                                       Verify LinkedIn 300-char limit (target <=250 with [role link])
//   dedupe <existing.json> <incoming.json>                        Normalize LinkedIn/GitHub URLs and return new/duplicate/invalid lists
//   tenure <jobs.json>                                            Compute job months, avg tenure, 3y/5y moves, and overlaps >1 month
//   artifact <dir> --title "..." --label "..." --add <new.json>   Create or incrementally update role artifact (index.html + candidates.jsonl)
import fs from 'node:fs';
import path from 'node:path';

function normUrl(raw) {
	let s = String(raw || '').trim().toLowerCase();
	if (!s) return { key: '', canonical: '', slug: '', isSalesLead: false };
	s = s.split('?')[0].split('#')[0].replace(/\/+$/, '');
	if (s.includes('/sales/lead/')) return { key: s, canonical: s, slug: '', isSalesLead: true };
	const stripped = s.replace(/^https?:\/\//, '').replace(/^www\./, '');
	const key = stripped.replace(/^(linkedin\.com\/in\/[^/]+)\/[a-z]{2}(?:-[a-z]{2})?$/, '$1');
	const mLi = key.match(/^linkedin\.com\/in\/([^/]+)$/);
	const mGh = key.match(/^github\.com\/([^/]+)$/);
	const slug = mLi ? mLi[1] : mGh ? mGh[1] : key.replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
	const canonical = mLi ? `https://www.linkedin.com/in/${mLi[1]}/` : mGh ? `https://github.com/${mGh[1]}` : raw.trim();
	return { key, canonical, slug, isSalesLead: false };
}

function parseYM(str, now) {
	if (!str || /^present|now|current$/i.test(String(str).trim())) {
		return now.getFullYear() * 12 + now.getMonth();
	}
	const m = String(str).trim().match(/^(\d{4})(?:-(\d{1,2}))?/);
	if (!m) throw new Error(`Invalid date "${str}" (expected YYYY-MM or "present")`);
	return Number(m[1]) * 12 + (m[2] ? Number(m[2]) - 1 : 0);
}

function escHtml(s) {
	return String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function renderArtifactHtml(title, label, updatedDate) {
	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escHtml(title)} — Candidates</title>
<style>
:root{--bg:#fafaf8;--fg:#1f2328;--mut:#6b7280;--line:#e5e7eb;--card:#fff;--m:#15803d;--mbg:#dcfce7;--b:#b45309;--bbg:#fef3c7;--n:#6b7280;--nbg:#f1f5f9;--acc:#2563eb}
@media(prefers-color-scheme:dark){:root{--bg:#16181b;--fg:#e6e8eb;--mut:#9aa3ad;--line:#2d3238;--card:#1e2125;--m:#86efac;--mbg:#14391f;--b:#fcd34d;--bbg:#3b2f0e;--n:#aab4c0;--nbg:#262b31;--acc:#7aa7ff}}
*{box-sizing:border-box}body{margin:0;font:14px/1.45 system-ui,sans-serif;background:var(--bg);color:var(--fg)}
header{padding:20px 24px 8px}h1{margin:0 0 4px;font-size:20px}.sub{color:var(--mut);font-size:13px}
.stats{display:flex;gap:10px;flex-wrap:wrap;padding:8px 24px}
.stat{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px 14px;min-width:110px}
.stat b{display:block;font-size:20px}.stat span{color:var(--mut);font-size:12px}
.bar{display:flex;gap:8px;flex-wrap:wrap;padding:8px 24px;align-items:center}
input,select{font:inherit;padding:7px 10px;border:1px solid var(--line);border-radius:6px;background:var(--card);color:var(--fg)}
input{min-width:240px}
.chips button{font:inherit;padding:6px 12px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--fg);cursor:pointer}
.chips button.on{background:var(--acc);color:#fff;border-color:var(--acc)}
.cnt{color:var(--mut);margin-left:auto}
.wrap{padding:0 24px 40px;overflow-x:auto}
table{border-collapse:collapse;width:100%;background:var(--card);border:1px solid var(--line);border-radius:8px}
th,td{text-align:left;padding:9px 10px;border-bottom:1px solid var(--line);vertical-align:top}
th{font-size:12px;color:var(--mut);font-weight:600;position:sticky;top:0;background:var(--card)}
tr.row{cursor:pointer}tr.row:hover td{background:var(--nbg)}
.tag{display:inline-block;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:600}
.MATCH{background:var(--mbg);color:var(--m)}.BORDERLINE{background:var(--bbg);color:var(--b)}.NA{background:var(--nbg);color:var(--n)}
.st{display:inline-block;margin:1px 3px 1px 0;padding:0 6px;border-radius:4px;background:var(--nbg);font-size:12px}
.hl{color:var(--mut);font-size:12px}
tr.det td{background:var(--nbg);white-space:pre-wrap}
a{color:var(--acc)}
</style>
</head>
<body>
<header>
<h1>${escHtml(title)}</h1>
<div class="sub">Role label: <code>${escHtml(label)}</code> · Updated: ${escHtml(updatedDate)} · Private sourcing artifact.</div>
</header>
<div class="stats" id="stats"></div>
<div class="bar">
<div class="chips" id="chips"></div>
<input id="q" placeholder="Search: name, stack, location, notes...">
<select id="sort"><option value="found">Newest first</option><option value="name">By name</option><option value="cls">By class</option></select>
<label><input type="checkbox" id="fav" style="min-width:0"> favorites only</label>
<span class="cnt" id="cnt"></span>
</div>
<div class="wrap"><table>
<thead><tr><th>Candidate</th><th>Class</th><th>Location</th><th>Stack</th><th>Found</th><th>Status</th></tr></thead>
<tbody id="tb"></tbody></table></div>
<script>
const LBL={MATCH:'MATCH',BORDERLINE:'BORDERLINE','—':'Unrated'};
let D=[],cls='all';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function render(){
  const q=$('q').value.toLowerCase(),s=$('sort').value,fav=$('fav').checked;
  let r=D.filter(x=>(cls==='all'||x.cls===cls)&&(!fav||x.fav)&&(!q||(x.name+' '+x.headline+' '+x.loc+' '+(x.stack||[]).join(' ')+' '+(x.notes||'')).toLowerCase().includes(q)));
  const ord={MATCH:0,BORDERLINE:1,'—':2};
  r.sort((a,b)=>s==='name'?a.name.localeCompare(b.name):s==='cls'?((ord[a.cls]??2)-(ord[b.cls]??2))||b.found.localeCompare(a.found):b.found.localeCompare(a.found));
  $('cnt').textContent=r.length+' of '+D.length;
  $('tb').innerHTML=r.map(x=>{const k=x.cls==='—'?'NA':x.cls;return '<tr class="row" data-id="'+esc(x.id)+'"><td><b>'+esc(x.name)+'</b><div class="hl">'+esc(x.headline)+'</div></td><td><span class="tag '+k+'">'+(LBL[x.cls]||esc(x.cls))+'</span></td><td>'+esc(x.loc)+'</td><td>'+(x.stack||[]).map(t=>'<span class="st">'+esc(t)+'</span>').join('')+'</td><td>'+esc(x.found)+'</td><td>'+esc(x.status)+'</td></tr>'}).join('');
}
$('tb').addEventListener('click',e=>{
  if(e.target.closest('a'))return;
  const tr=e.target.closest('tr.row');if(!tr)return;
  const n=tr.nextElementSibling;
  if(n&&n.classList.contains('det')){n.remove();return}
  const x=D.find(d=>d.id===tr.dataset.id);
  const d=document.createElement('tr');d.className='det';
  d.innerHTML='<td colspan="6">'+esc(x.notes||'No notes')+(x.rec?'\\n\\nRecruiter notes: '+esc(x.rec):'')+'\\n<a href="'+esc(x.url)+'" target="_blank" rel="noopener">Open profile</a></td>';
  tr.after(d);
});
['q','sort','fav'].forEach(i=>$(i).addEventListener('input',render));
fetch('candidates.jsonl').then(r=>r.text()).then(t=>{
  D=t.trim()?t.trim().split('\\n').map(l=>JSON.parse(l)):[];
  const c=k=>D.filter(x=>x.cls===k).length;
  $('stats').innerHTML=[['Total',D.length],['MATCH',c('MATCH')],['BORDERLINE',c('BORDERLINE')],['Unrated',c('—')]].map(([a,b])=>'<div class="stat"><b>'+b+'</b><span>'+a+'</span></div>').join('');
  $('chips').innerHTML=[['all','All'],['MATCH','MATCH'],['BORDERLINE','BORDERLINE'],['—','Unrated']].map(([k,l])=>'<button data-k="'+k+'" class="'+(k==='all'?'on':'')+'">'+l+'</button>').join('');
  $('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cls=b.dataset.k;[...$('chips').children].forEach(x=>x.classList.toggle('on',x===b));render()});
  render();
}).catch(()=>{$('cnt').textContent='Failed to load candidates.jsonl'});
</script>
</body>
</html>
`;
}

const [cmd, ...args] = process.argv.slice(2);

if (cmd === 'pitch-check') {
	const text = args.join(' ');
	const len = [...text].length;
	const hasPlaceholder = text.includes('[role link]');
	const targetMax = hasPlaceholder ? 250 : 300;
	const ok = len <= 300 && (!hasPlaceholder || len <= 250);
	const status = len > 300 ? `FAIL (${len} chars — over 300-char LinkedIn cap by ${len - 300})` : hasPlaceholder && len > 250 ? `WARN (${len} chars — over 250-char target with [role link] by ${len - 250})` : `OK (${len} chars, target <=${targetMax})`;
	console.log(status);
	process.exit(ok ? 0 : 1);
}

if (cmd === 'dedupe') {
	if (args.length < 2) {
		console.error('Usage: rf-helper.mjs dedupe <existing.json> <incoming.json>');
		process.exit(2);
	}
	const existing = JSON.parse(fs.readFileSync(args[0], 'utf8'));
	const incoming = JSON.parse(fs.readFileSync(args[1], 'utf8'));
	const seen = new Set(existing.map((u) => normUrl(u).key).filter(Boolean));
	const unique = [];
	const duplicates = [];
	const invalidSalesNav = [];
	for (const raw of incoming) {
		const { key, isSalesLead } = normUrl(raw);
		if (!key) continue;
		if (isSalesLead) invalidSalesNav.push(raw);
		else if (seen.has(key)) duplicates.push(raw);
		else {
			seen.add(key);
			unique.push(raw);
		}
	}
	console.log(JSON.stringify({ unique, duplicates, invalidSalesNav }, null, 2));
	process.exit(0);
}

if (cmd === 'tenure') {
	if (!args[0]) {
		console.error('Usage: rf-helper.mjs tenure <jobs.json>');
		process.exit(2);
	}
	const now = new Date();
	const nowM = now.getFullYear() * 12 + now.getMonth();
	const rawJobs = JSON.parse(fs.readFileSync(args[0], 'utf8'))
		.map((j) => {
			const startM = parseYM(j.start, now);
			const endM = parseYM(j.end, now);
			return { employer: String(j.employer || '').trim(), title: j.title || '', start: j.start, end: j.end || 'present', startM, endM };
		})
		.sort((a, b) => a.startM - b.startM);

	// Merge consecutive/overlapping entries for the same employer (e.g. promotions/duplicate titles on LinkedIn)
	const jobs = [];
	for (const j of rawJobs) {
		const prev = jobs.find((p) => p.employer.toLowerCase() === j.employer.toLowerCase() && j.startM <= p.endM + 1);
		if (prev) {
			prev.endM = Math.max(prev.endM, j.endM);
			if (j.endM >= prev.endM) prev.end = j.end;
			if (j.title && !prev.title.includes(j.title)) prev.title = prev.title ? `${prev.title} → ${j.title}` : j.title;
		} else {
			jobs.push({ ...j });
		}
	}
	for (const j of jobs) j.months = Math.max(1, j.endM - j.startM + 1);

	const avgMonths = jobs.length ? Math.round((jobs.reduce((a, j) => a + j.months, 0) / jobs.length) * 10) / 10 : 0;
	const movesLast3y = jobs.filter((j) => j.startM >= nowM - 36).length;
	const movesLast5y = jobs.filter((j) => j.startM >= nowM - 60).length;
	const shortStays3y = jobs.filter((j) => j.startM >= nowM - 36 && j.months < 12).length;
	const overlaps = [];
	for (let i = 0; i < jobs.length; i++) {
		for (let k = i + 1; k < jobs.length; k++) {
			if (jobs[i].employer.toLowerCase() === jobs[k].employer.toLowerCase()) continue;
			const ovStart = Math.max(jobs[i].startM, jobs[k].startM);
			const ovEnd = Math.min(jobs[i].endM, jobs[k].endM);
			const ovMonths = ovEnd - ovStart + 1;
			if (ovMonths > 1) {
				overlaps.push({ a: jobs[i].employer, b: jobs[k].employer, months: ovMonths });
			}
		}
	}
	console.log(
		JSON.stringify(
			{
				jobs: jobs.map(({ employer, title, start, end, months }) => ({ employer, title, start, end, months })),
				avgMonths,
				movesLast3y,
				movesLast5y,
				shortStays3y,
				overlaps,
			},
			null,
			2,
		),
	);
	process.exit(0);
}

if (cmd === 'artifact') {
	const dir = args[0];
	if (!dir) {
		console.error('Usage: rf-helper.mjs artifact <dir> --title "..." --label "..." --add <new-candidates.json> [--date YYYY-MM-DD]');
		process.exit(2);
	}
	const flags = {};
	for (let i = 1; i < args.length; i++) {
		if (args[i].startsWith('--')) flags[args[i].slice(2)] = args[++i];
	}
	const today = flags.date || new Date().toISOString().slice(0, 10);
	const title = flags.title || path.basename(dir);
	const label = flags.label || path.basename(dir).toLowerCase().replace(/[^a-z0-9-]+/g, '-');
	fs.mkdirSync(dir, { recursive: true });

	const jsonlPath = path.join(dir, 'candidates.jsonl');
	const existing = fs.existsSync(jsonlPath)
		? fs
				.readFileSync(jsonlPath, 'utf8')
				.trim()
				.split('\n')
				.filter(Boolean)
				.map((l) => JSON.parse(l))
		: [];
	const seenKeys = new Set(existing.map((c) => normUrl(c.url).key || c.id).filter(Boolean));
	const incoming = flags.add ? JSON.parse(fs.readFileSync(flags.add, 'utf8')) : [];

	let added = 0;
	let skipped = 0;
	let invalid = 0;
	for (const raw of incoming) {
		const u = normUrl(raw.url);
		if (u.isSalesLead) {
			invalid++;
			continue;
		}
		const key = u.key || raw.id;
		if (!key || seenKeys.has(key)) {
			skipped++;
			continue;
		}
		seenKeys.add(key);
		const clsNorm = /^match|full$/i.test(String(raw.cls || raw.match || ''))
			? 'MATCH'
			: /^borderline$/i.test(String(raw.cls || raw.match || ''))
				? 'BORDERLINE'
				: '—';
		existing.push({
			id: raw.id || u.slug,
			name: raw.name || raw.fullName || '',
			url: u.canonical || raw.url || '',
			headline: raw.headline || '',
			loc: raw.loc || raw.location || '',
			stack: Array.isArray(raw.stack) ? raw.stack : [],
			cls: clsNorm,
			notes: raw.notes || raw.screeningNotes || '',
			status: '',
			fav: null,
			found: raw.found || today,
			rec: null,
		});
		added++;
	}

	fs.writeFileSync(jsonlPath, existing.map((c) => JSON.stringify(c)).join('\n') + (existing.length ? '\n' : ''), 'utf8');
	fs.writeFileSync(path.join(dir, 'index.html'), renderArtifactHtml(title, label, today), 'utf8');

	const matchCount = existing.filter((c) => c.cls === 'MATCH').length;
	const borderCount = existing.filter((c) => c.cls === 'BORDERLINE').length;
	console.log(JSON.stringify({ dir, updated: today, added, skippedDuplicates: skipped, invalidSalesNav: invalid, total: existing.length, match: matchCount, borderline: borderCount }, null, 2));
	process.exit(0);
}

console.error('Usage: rf-helper.mjs <pitch-check|dedupe|tenure|artifact> ...');
process.exit(2);
