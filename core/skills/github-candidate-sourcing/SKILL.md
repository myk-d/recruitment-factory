---
name: github-candidate-sourcing
description: "Find IT candidates on GitHub via REST API by stack, location, and recent activity, returning a verified shortlist with public-only profile links and fit notes."
---

# GitHub Candidate Sourcing

Find engineers on GitHub matching the role and return a verified shortlist for {{recruiter.name}}. Follow `references/sourcing-github.md` and `references/privacy.md`; read `references/crm.md` only when saving selected candidates, and `references/communication-style.md` only when drafting outreach.

## Inputs
Reuse stack/location from Role Analysis or ICP (`references/role-protocol.md`). Ask only for missing items (defaults in brackets):
- Role & seniority; must-have & nice-to-have tech; location (vary spellings, e.g. `"Kyiv"`, `"Kiev"`, `"Ukraine"`).
- Activity window `[last 12 months]` · min signal `[none — strong engineers often have quiet profiles]` · shortlist size `[15–20]`.

## Workflow
1. Search via public GitHub REST API (`https://api.github.com`) or public GitHub web search, pacing to stay under unauthenticated limits (~10 search req/min; report immediately if rate-limited):
   - **Users** (`GET /search/users`): narrow → broad variations across language & location spellings.
   - **Repos** (`GET /search/repositories`): `topic:<topic> language:<lang> pushed:>YYYY-MM-DD` → owners & top contributors.
   - **Profile deep-check:** `GET /users/{login}` and `GET /users/{login}/repos?sort=pushed&per_page=30`.
2. Evaluate each candidate on primary languages vs. must-haves, recent pushes, original maintained repos / OSS contributions (unchanged forks don't count), seniority hints, and public location/company/contact links.
3. Score **Strong / Possible / Weak** (drop Weak).

## Strict Privacy Rules
- Use **only** data publicly listed on the GitHub profile — **never** mine emails from git commit history or metadata.
- Never guess cross-platform identity without an explicit profile link. Mark ambiguous profiles `unverified`. No bulk messaging.

## Output (Always Produce/Update Role Artifact)
1. **Create or additively update the role's interactive artifact** (`index.html` + `candidates.jsonl`{{#plugin.includeScripts}} via `node scripts/rf-helper.mjs artifact <dir> --title "..." --label "..." --add <new.json>`{{/plugin.includeScripts}} per `references/crm.md`): map `Strong` → `MATCH`, `Possible` → `BORDERLINE`, set `found: YYYY-MM-DD` for newly found candidates, and never overwrite existing candidates' original `found` dates or recruiter fields.
2. Also show a compact summary table in chat (`| Name / login | Profile link | Location | Main stack | Last active | Fit | Found | Short note |`), exact search queries used, pool gaps, and offered next steps (widen search or hand off to `candidate-outreach` for warm 1-to-1 messages).
