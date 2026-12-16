---
name: linkedin-candidate-sourcing
description: "Run LinkedIn candidate sourcing ({{sourcing.defaultLinkedinLabel}} or fallback) with literal --roleName, --location, --booleanSearch, --experienceNote parameters, verify on /in/ profiles, and save to {{crm.label}}."
---

# LinkedIn Candidate Sourcing & Verification

## ⛔ RULE #1 — NO JS, NO JSON, NO BROWSER INJECTIONS. EVER.
Obey `references/browser-safety.md` & `references/privacy.md`. Never run JS/scripts/`javascript_tool`/`eval`, inject JS/JSON/DOM/storage, call LinkedIn internal APIs, or run automated loops. Use normal `navigate`, page reads, and human pacing only; STOP and ask {{recruiter.name}} if anything needs JS.

## Default Source & Storage
- **Default search:** **{{sourcing.defaultLinkedinLabel}}** (`--source {{sourcing.defaultLinkedinSource}}`). Read ONLY the matching channel guide (`references/sourcing-linkedin-{{#sourcing.defaultIsSalesNav}}salesnav{{/sourcing.defaultIsSalesNav}}{{^sourcing.defaultIsSalesNav}}free{{/sourcing.defaultIsSalesNav}}.md` — or the other if `--source` overrides).
- **Storage:** Follow `references/crm.md` ({{crm.label}}). Always verify on and store canonical `https://www.linkedin.com/in/<slug>/` URLs only (strip query strings and trailing locale segments like `/uk/` or `/en/`).

## Parameters (ask if required ones are missing/ambiguous — never invent)
- **Required:** `--roleName`, `--location` (exact scope, never widen), `--booleanSearch` (paste character-for-character; never edit or "improve").
- **Optional:** `--source` (default `{{sourcing.defaultLinkedinSource}}`), `--filters` (`name: value; ...`, apply strictly as given), `--experienceNote`, `--redFlags`.

## Workflow
1. **Login & Init:** Let {{recruiter.name}} log in to LinkedIn directly{{#sourcing.hasSalesNav}} (and confirm `linkedin.com/sales/home` ONLY when `--source salesnav`){{/sourcing.hasSalesNav}}. *(Skip login in coordinator mode; use only the assigned `tabId`.)* Initialize {{crm.label}} (`references/crm.md`) to fetch known URLs/metadata.
2. **Search & Paginate Slowly:**
   - Apply exact `--location` & `--filters`; confirm in the UI that every filter and exact boolean took effect.
   - Paginate up to **{{sourcing.maxPagesPerQuery}} pages/query/cycle**; wait at least **{{sourcing.pacingSeconds}}s** between pages and profile loads; cap at **{{sourcing.dailyProfileCap}} profile loads/day**.
   - Work in **one tab** (max 2 open). Save progress to a local scratch JSON + unchecked queue file after every profile.
   - **Immediate stop** on any pause, CAPTCHA, monthly limit, or restriction warning.
   - Track `searches`, `found`, `profilesChecked`.
3. **Deduplicate Before Verifying:** Normalize URLs{{#plugin.includeScripts}} (via `node scripts/rf-helper.mjs dedupe <existing.json> <incoming.json>`){{/plugin.includeScripts}} and check `references/crm.md` to skip known URLs and catch any `/sales/lead/` links before opening `/details/` pages.
4. **Verify on `/in/<slug>/` Profiles (never trust headlines):**
   - **Location:** matches `--location`.
   - **Tech/Stack:** check `/details/skills/`, `/details/experience/` descriptions & tagged skills, About, posts (scroll incrementally if lazy-loaded). Record role + dates evidence.
   - **YoE (`--experienceNote`):** compute from dates — **first-use span** & **sum of roles naming tech**. Both pass → `MATCH`; only span passes → `BORDERLINE` (flag exact numbers); neither → fail.
   - **Seniority & Certs:** verify titles/dates; reject headline-only claimers, empty profiles, and non-hands-on executives unless requested. Note unlinked/generic-icon employers. **ISTQB = QA roles only**; certs need formal issuer/date/ID.
5. **Always Create/Update Role Artifact (`references/crm.md`):** {{#plugin.includeScripts}}Run `node scripts/rf-helper.mjs artifact <dir> --title "..." --label "..." --add <new.json>` or {{/plugin.includeScripts}}Create/additively update the role's interactive artifact (`index.html` + `candidates.jsonl`) appending new `MATCH`/`BORDERLINE` candidates with today's `found: YYYY-MM-DD`, preserving existing `found` dates and recruiter fields (`status`, `fav`, `rec`). Read back to confirm counts.

## Final Summary
Report tool used, params/filters, `searches / found / checked`, pages remaining & queue size, artifact path + added/skipped counts (`MATCH`/`BORDERLINE`) with evidence, near-misses (not saved), headline-only claimers, and any throttling notices.
