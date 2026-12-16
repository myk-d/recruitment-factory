---
name: linkedin-candidate-sourcing
description: "Run LinkedIn candidate sourcing ({{sourcing.defaultLinkedinLabel}} or fallback) with literal --roleName, --location, --booleanSearch, --experienceNote parameters, verify on /in/ profiles, and save to {{crm.label}}."
---

# LinkedIn Candidate Sourcing & Verification

## ⛔ RULE #1 — NO JS, NO JS SCRIPTS, NO BROWSER INJECTIONS. EVER.
Obey `references/browser-safety.md` and `references/privacy.md` in full. Never call `javascript_tool`/`javascript_exec`/`eval`, inject DOM/storage/cookies, call LinkedIn internal APIs, or run automated profile loops. Use only `navigate`, page-text/screenshot reads, and human clicks/scrolls. STOP and ask {{recruiter.name}} if anything appears to need JS.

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
3. **Deduplicate Before Verifying:** Use `node scripts/rf-helper.mjs dedupe <existing.json> <incoming.json>` (or `references/crm.md` check) to skip known URLs and catch any `/sales/lead/` links before opening `/details/` pages.
4. **Verify on Standard `/in/<slug>/` Profiles (never trust headlines alone):**
   - **Location:** matches `--location`.
   - **Tech/Stack:** check `/details/skills/`, `/details/experience/` descriptions & tagged skills, About, posts (re-scroll once if lazy-loaded). Record role + dates evidence.
   - **YoE (`--experienceNote`):** compute from dates — report both **first-use-to-today span** and **sum of roles naming the tech**. Both pass → **full match**; only first-use span passes → **borderline** (flag exact numbers); neither → **fail**.
   - **Seniority & Certs:** verify titles/dates; reject headline-only claimers, empty profiles, and non-hands-on executives unless requested. Note unlinked/generic-icon employers in screening notes when relevant. **ISTQB applies ONLY to QA roles** when requested; certs require formal issuer/date/ID (`/details/certifications/`).
5. **Save & Read-Back (`references/crm.md`):** Save `full` + `borderline` candidates without touching recruiter-owned fields (`connection`, `status`, `favorite`, `recruiterNotes`). Read back a sample and confirm counts add up.

## Final Summary
Report: tool used, exact params/filters, `searches / found / checked`, pages remaining & queue size, saved counts (`full` + `borderline`) with evidence, near-misses (not saved), headline-only claimers, and any throttling/storage notices.
