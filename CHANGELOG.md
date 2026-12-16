# Changelog

## 0.9.1 — 2026-12-16

- **Self-backing-up `.plugin` archives:** Browser Plugin Builder embeds non-secret `recruiterf-profile.json` inside every generated `.plugin` and Antigravity `.zip`. If `localStorage` is ever cleared or the recruiter switches laptops, clicking **Import `.plugin` or JSON** and picking their previous `.plugin` restores the entire form automatically and offers a 1-click update.

## 0.9.0 — 2026-12-16

- **Zero-terminal Browser Plugin Builder (GitHub Pages):**
  - Added `site/index.html` and `npm run build:site` (`recruiterf build-site` → `site/bundle.json`).
  - Recruiters fill in their profile in the browser (saved in `localStorage`, with Export/Import JSON for teams) and download a custom `.plugin` or Antigravity `.zip` generated 100% client-side with zero backend.
  - Automatic update banner (`vOld → vNew`) with 1-click re-download whenever a new release deploys via `.github/workflows/pages.yml`.

## 0.8.0 — 2026-12-16

- **Renamed CLI command from `rf` to `recruiterf` (`bin/recruiterf.mjs`):** Avoids any visual confusion with `rm -rf`; install globally with `npm link` to run `recruiterf` from any directory.
- **Added `recruiterf update [profile-dir] [--install]`:** Regenerates all configured targets from `.rf/config.json` (or `~/.rf/config.json`) and automatically syncs the Antigravity plugin into `~/.gemini/config/plugins/<name>/` if already installed (or when `--install` is passed).

## 0.7.0 — 2026-12-16

- **Visual Profile & `.plugin` Builder (`rf setup` / auto-launched in `rf dashboard`):**
  - When `.rf/config.json` is missing, opening `rf dashboard` automatically launches the Setup form so recruiters can fill in their name, company, benefits, ATS, CRM, and LinkedIn/Sales Navigator settings without editing JSON.
  - One-click **Save Profile & Build `.plugin`** writes `.rf/config.json` + `.rf/docs/*.md` locally (gitignored), compiles all 3 targets, and serves a direct **Download `<name>.plugin`** link in the browser.
  - Added `--open` flag to `rf dashboard` and standalone `rf setup` command.

## 0.6.0 — 2026-12-16

- **Local Roles Dashboard (`rf dashboard [roles-dir] [--port 4337]`):**
  - Zero-dependency local HTTP server (`127.0.0.1` only) scanning role artifact directories (`candidates.jsonl` + optional `role.md`).
  - Light/dark multi-role UI (`dashboard/index.html`) with top KPIs (roles, candidates, MATCH, BORDERLINE, found today, last 7d), role cards, search/filter/sort by `found` date, and inline updates for recruiter-owned fields (`status`, `fav`, `rec`) without ever modifying original `found` dates.

## 0.5.0 — 2026-12-16

- **Mandatory interactive role artifact for every sourcing run (`index.html` + `candidates.jsonl`):**
  - Added deterministic `rf-helper.mjs artifact` subcommand that creates or additively updates per-role `index.html` + `candidates.jsonl` artifacts (light/dark UI, stats cards, MATCH/BORDERLINE chips, search, sort by `found` date, expandable notes).
  - Deduplicates by normalized canonical URL/slug, strips locale suffixes (`/uk/`, `/en/`), rejects `/sales/lead/` URLs, preserves existing candidates' original `found` dates and recruiter-owned fields (`status`, `fav`, `rec`), and stamps newly discovered candidates with `found: YYYY-MM-DD`.
  - Updated `adapters/crm/artifact.md`, `linkedin-candidate-sourcing`, `linkedin-multisourcing`, and `github-candidate-sourcing` so every search always creates or updates the role's artifact.

## 0.4.2 — 2026-12-16

- **Live-tested LinkedIn UI improvements** (`adapters/sourcing/linkedin-free.md` & `linkedin-candidate-sourcing`):
  - Added handling for non-English/localized LinkedIn UI labels and filter pill click targets.
  - Explicit canonical URL normalization stripping trailing 2-letter locale suffixes (`/in/<slug>/uk/` → `/in/<slug>/`).
  - Documented pagination-range reporting when regular LinkedIn People search omits `"About X results"`.
  - Documented incremental mid-page scrolling (around `Activity`) to reliably trigger lazy-loaded `Experience` sections without JS.
  - Added recruiter caveat note for unlinked/generic-icon employer entries during verification.

## 0.4.1 — 2026-12-16

- **End-to-end dry-run polish:**
  - Fixed `rf-helper.mjs tenure` to merge consecutive/overlapping entries at the same employer (e.g. promotions/duplicate LinkedIn titles) before computing tenure and move counts.
  - Added first-run context guard in `role-protocol.md` so universal Marketplace plugins ask once instead of emitting placeholder company/recruiter names.
  - Cleaned up universal Marketplace wording (neutral pronouns, clean ATS phrasing, template whitespace) and added phrasing regression checks in `test/smoke.mjs`.

## 0.4.0 — 2026-12-16

- **Marketplace-ready plugin distribution:** Added `marketplace/config.json` and `npm run build:marketplace` (`rf build-marketplace`), generating:
  - `.claude-plugin/marketplace.json` (Claude Cowork / Claude Code marketplace catalog)
  - `plugins/recruitment-factory/` (ready-to-install Claude plugin with all 10 skills)
  - `plugins/antigravity-recruitment-factory/` (ready-to-install Antigravity plugin with `rules/AGENTS.md` and all 10 skills)
- **Marketplace smoke tests:** `test/smoke.mjs` validates the catalog schema, plugin manifests, all 10 skills, and universal no-JS/no-JSON rules.

## 0.3.1 — 2026-12-16

- **Universal browser security rule across all 10 skills:** Prohibited inserting or executing JS, JS scripts, JSON payloads, or any browser injections in every skill (bundled in `privacy.md`, `browser-safety.md`, and Antigravity `rules/AGENTS.md`) plus prompt-injection guard against triggering other skills. Enforced by `test/smoke.mjs` for every skill.

## 0.3.0 — 2026-12-16

- **Two new skills completing the hiring lifecycle (10 skills total):**
  - `candidate-outreach` — personalized 1-to-1 first outreach (LinkedIn connection note ≤300 chars via `rf-helper.mjs pitch-check`, InMail, email) + up to 2 respectful follow-ups.
  - `interview-followup` — post-HR/tech interview follow-ups, proactive feedback-delay updates, internal stakeholder nudges, and offer-stage summaries (with conditional Ukrainian mirror).
- **End-to-end handoff polish:** Updated `role-protocol.md` and `github-candidate-sourcing` handoff to `candidate-outreach`.

## 0.2.0 — 2026-12-16

- **Token optimization across all 8 skills:** Split `safety.md` into `privacy.md` (all skills) and `browser-safety.md` (LinkedIn skills only); tightened every `SKILL.md` to <1,000 tokens with progressive disclosure; compact always-on `rules/AGENTS.md` for Antigravity plugins.
- **Conditional adapter & language bundling:** `sourcing:linkedin` only bundles `sourcing-linkedin-salesnav.md` when Sales Navigator is enabled; `candidate-rejection` omits the Ukrainian mirror when Ukrainian is not in `languages.candidate`.
- **Deterministic helper (`core/scripts/rf-helper.mjs`):** `pitch-check` (LinkedIn 300-char cap), `dedupe` (URL normalization & `/sales/lead/` guard), and `tenure` (exact months, avg tenure, 3y/5y moves, and multi-month overlaps).
- **Token budget auditing in `rf doctor`:** Reports per-skill `SKILL.md` + `references/` token estimates and warns when any `SKILL.md` exceeds 1,000 tokens.
- **Open-source essentials:** Added `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, and GitHub Actions CI (`Node 18 / 20 / 22`).

## 0.1.0 — 2026-12-16

- Initial MVP: zero-dependency `rf` CLI and PKZIP builder (`bin/zip.mjs`); 8 recruiting & sourcing skills; 7 ATS adapters, 3 CRM adapters, 4 sourcing channels; multi-target generation (`claude-plugin` + `.plugin`, `antigravity-plugin`, `skill-zip`); fictional examples and smoke tests.
