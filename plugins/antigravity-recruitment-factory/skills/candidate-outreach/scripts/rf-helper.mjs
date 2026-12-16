#!/usr/bin/env node
// rf-helper — deterministic recruiting helper for LLM skills (no dependencies, Node >= 18).
// Subcommands:
//   pitch-check "<message>"                Verify LinkedIn 300-char limit (target <=250 with [role link])
//   dedupe <existing.json> <incoming.json> Normalize LinkedIn/GitHub URLs and return new/duplicate/invalid lists
//   tenure <jobs.json>                     Compute job months, avg tenure, 3y/5y moves, and overlaps >1 month
import fs from 'node:fs';

function normUrl(raw) {
	let s = String(raw || '').trim().toLowerCase();
	if (!s) return { key: '', isSalesLead: false };
	s = s.split('?')[0].split('#')[0].replace(/\/+$/, '');
	if (s.includes('/sales/lead/')) return { key: s, isSalesLead: true };
	s = s.replace(/^https?:\/\//, '').replace(/^www\./, '');
	// Strip LinkedIn locale suffix like /in/john-doe/en or /in/john-doe/uk
	s = s.replace(/^(linkedin\.com\/in\/[^/]+)\/[a-z]{2}(?:-[a-z]{2})?$/, '$1');
	return { key: s, isSalesLead: false };
}

function parseYM(str, now) {
	if (!str || /^present|now|current$/i.test(String(str).trim())) {
		return now.getFullYear() * 12 + now.getMonth();
	}
	const m = String(str).trim().match(/^(\d{4})(?:-(\d{1,2}))?/);
	if (!m) throw new Error(`Invalid date "${str}" (expected YYYY-MM or "present")`);
	return Number(m[1]) * 12 + (m[2] ? Number(m[2]) - 1 : 0);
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

console.error('Usage: rf-helper.mjs <pitch-check|dedupe|tenure> ...');
process.exit(2);
