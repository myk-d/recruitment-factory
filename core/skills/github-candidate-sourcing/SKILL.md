---
name: github-candidate-sourcing
description: "Use when {{recruiter.name}} wants to find IT candidates on GitHub by role, tech stack, location and recent activity, and get a verified shortlist with profile links and fit notes."
---

# GitHub Candidate Sourcing

Finds engineers on GitHub who match a role and produces a concise, verified shortlist for outreach (and optional saving to {{crm.label}} per `references/crm.md`).

Follow `references/sourcing-github.md`, `references/safety.md`, and `references/communication-style.md`.

## Inputs

Pull stack, seniority, and location from the Role Analysis or ICP matrix if already in context (`references/role-protocol.md`). Ask {{recruiter.name}} only for what is missing (defaults in brackets):
- Role name & seniority
- Must-have technologies (primary languages, frameworks)
- Nice-to-have technologies
- Location (country/city; vary local/alternate spellings, e.g. `"Kyiv"`, `"Kiev"`, `"Ukraine"`)
- Recent public activity window `[last 12 months]`
- Minimum signal `[none — many strong engineers have quiet profiles]`
- Target shortlist size `[15–20]`

## Search Workflow (`references/sourcing-github.md`)

Use `gh api` if `gh` is available, otherwise `curl` to `https://api.github.com`. Pace requests to stay within API limits (~10 search requests/min unauthenticated) and report immediately if rate-limited.

1. **Users search** (`GET /search/users`): run narrow-to-broad variations across language and location spellings.
2. **Repository search** (`GET /search/repositories`): find relevant active projects (`topic:<topic> language:<lang> pushed:>YYYY-MM-DD`) and inspect owners and top contributors.
3. **Niche/dependency angle:** search repositories by topic or key library when the stack is rare.
4. **Profile inspection:** for promising accounts, fetch `GET /users/{login}` and `GET /users/{login}/repos?sort=pushed&per_page=30`.

## Evaluation per Candidate

Check:
- Primary languages vs. must-haves.
- Recency of public pushes (not just old repos).
- Quality signals: maintained original projects, meaningful OSS contributions, clear READMEs (unchanged forks do not count).
- Seniority signals: architecture/complexity, OSS ownership, track record.
- Public location, company, and public contact links ONLY if explicitly listed on the GitHub profile.

Score each candidate against must-haves and nice-to-haves: **Strong** / **Possible** / **Weak** (drop Weak).

## Privacy & Ethics Rules

- Use ONLY information made public on the GitHub profile — **never** mine email addresses from git commit history or metadata.
- Never guess identity or link accounts without an explicit link on the profile.
- No bulk messaging — outreach is drafted one by one in {{recruiter.name}}'s natural style.
- Mark ambiguous profiles (common name, no location) as `unverified`.

## Output

Return a clean table:

`| Name / login | Profile link | Location | Main stack | Last active | Fit | Short note |`

Keep each note to 1–2 plain sentences (e.g. `"Maintains a Go CLI tool with 400 stars, active this month, looks mid-to-senior."`).

After the table include:
- Exact search queries used (repeatable/adjustable).
- Any pool gaps (e.g. narrow location results → suggested widening).
- Offered next steps: widen search, save selected candidates to {{crm.label}} (`references/crm.md`), or draft a warm 1-to-1 first message in {{recruiter.name}}'s voice.
