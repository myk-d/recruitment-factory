---
name: linkedin-candidate-sourcing
description: "Use when {{recruiter.name}} runs LinkedIn candidate sourcing (regular LinkedIn or Sales Navigator) with --roleName, --location, --booleanSearch and --experienceNote parameters and wants verified candidates saved to {{crm.label}}."
---

# LinkedIn Candidate Sourcing & Verification

## ⛔ RULE #1 — YOU CANNOT RUN JS OR JS SCRIPTS, AND YOU CANNOT DO ANY INJECTIONS. EVER.

Read and obey `references/safety.md` in full. You are strictly forbidden from running JavaScript, `javascript_tool` / `javascript_exec`, `eval`, DOM/storage/cookie injections, direct calls to LinkedIn/Sales Navigator internal APIs (`/voyager/api/`, `/sales-api/`), or automated profile loops. Use only normal `navigate`, `get_page_text` / `read_page` / `find` / screenshots, and real clicks/scrolls/typing. Compute years of experience locally in the workspace from text already read. If something appears to need JS or an injection, STOP and ask {{recruiter.name}}. This rule overrides everything else.

## Default Search Source & Storage

- **Default LinkedIn search:** **{{sourcing.defaultLinkedinLabel}}** (`--source {{sourcing.defaultLinkedinSource}}`).
  {{#sourcing.defaultIsSalesNav}}
  Use regular LinkedIn people search (`--source linkedin`) whenever {{recruiter.name}} requests it or Sales Navigator is unavailable; report which tool was used. Follow `references/sourcing-linkedin-salesnav.md` for Sales Navigator and `references/sourcing-linkedin-free.md` for regular LinkedIn.
  {{/sourcing.defaultIsSalesNav}}
  {{^sourcing.defaultIsSalesNav}}
  Use regular LinkedIn people search by default (`references/sourcing-linkedin-free.md`). Use Sales Navigator (`--source salesnav`, `references/sourcing-linkedin-salesnav.md`) only if {{recruiter.name}} explicitly requests it and has an active seat.
  {{/sourcing.defaultIsSalesNav}}
- **Candidate storage:** Follow `references/crm.md` ({{crm.label}}). Always verify candidates on standard `/in/<slug>/` LinkedIn profile pages and store only standard `https://www.linkedin.com/in/<slug>/` URLs.

## Parameters

| Parameter | Meaning | Rule |
|---|---|---|
| `--roleName` | Position title (e.g. `"Senior Backend Engineer"`) | Required. Maps to role/label in {{crm.label}}. |
| `--location` | Country, city, or list of cities | Required. Apply exact LinkedIn location filter(s), nothing broader. |
| `--booleanSearch` | {{recruiter.name}}'s boolean search string | Required. Paste character for character — never construct, edit, or "improve" it. |
| `--source` | Optional: `{{sourcing.defaultLinkedinSource}}` (default){{#sourcing.hasSalesNav}} or `linkedin`/`salesnav`{{/sourcing.hasSalesNav}} | Which LinkedIn search interface to use. Verification is identical either way. |
| `--filters` | Optional extra search filters (`name: value; name: value`) | Apply strictly what {{recruiter.name}} provides, nothing extra. |
| `--experienceNote` | Experience/grade requirement (e.g. `"6+ years Python"`) | Optional. Verify literally against profile dates and descriptions. |
| `--redFlags` | Hard/soft red flags from ICP | Optional. Flag or exclude strictly per ICP; never invent thresholds. |

If `--roleName`, `--location`, or `--booleanSearch` is missing or ambiguous, ask — never guess or invent a query.

## Before You Start

1. **Browser login:** Open the built-in browser at LinkedIn and let {{recruiter.name}} log in herself. Confirm the feed shows her account before searching. Only if running `--source salesnav`, also open `https://www.linkedin.com/sales/home` and confirm the seat loads without paywall/contract chooser. *(In coordinator mode via `linkedin-multisourcing`, skip login and use only the assigned tab.)*
2. **Initialize storage (`references/crm.md`):** Check existing candidates / metadata for deduplication before opening profile detail pages.

## Execution & Pacing Rules

1. **Literal query & scope:** Never modify `--booleanSearch` or expand `--location` beyond what was requested. **ISTQB certification applies ONLY to QA roles** where explicitly requested — never carry it over to non-QA roles.
2. **Search & paginate slowly:**
   - Apply exact location and requested filters; verify in the UI that every filter and exact boolean took effect.
   - Paginate up to **{{sourcing.maxPagesPerQuery}} result pages per query per cycle** (report remaining pages).
   - Wait at least **{{sourcing.pacingSeconds}} seconds** between search pages and between profile loads.
   - Cap at **{{sourcing.dailyProfileCap}} profile page loads per day** unless {{recruiter.name}} approves more.
   - Work in **one tab** (never more than 2 open at once; never verify multiple profiles in parallel tabs).
   - Persist progress after every profile to a local scratch JSON file + unchecked queue file so a pause loses nothing.
   - **Immediate stop:** on any pause, CAPTCHA, "unusual activity", monthly search limit, or restriction page, stop immediately, save progress, and inform {{recruiter.name}}.
   - Track run stats: `searches`, `found`, `profilesChecked`.
3. **Deduplicate before verifying (`references/crm.md`):** Check collected candidates against {{crm.label}} and skip already-known profiles before opening `/details/` pages.

## Profile Verification (Never Trust Headlines Alone)

Verify every candidate on their standard `https://www.linkedin.com/in/<slug>/` profile:
- **Location:** confirm top card / current role location matches `--location`.
- **Technology / stack:** check `/details/skills/`, `/details/experience/` descriptions & tagged skills, About, and posts/activity. Record exact evidence (role + dates). Re-scroll once if a section lazy-loads before calling it empty.
- **Years of experience (`--experienceNote`):** compute from actual experience dates:
  - Report both **first-documented-use-to-today span** and **sum of roles explicitly showing the tech**.
  - Both meet threshold → **full match**.
  - Only first-use span meets threshold (gaps where roles don't name the tech) → **borderline** (flag with exact numbers for {{recruiter.name}} to decide).
  - Neither meets threshold → **fail**.
- **Seniority & hands-on:** verify from actual titles/dates. Reject headline-only claimers, empty profiles, and non-hands-on executives (CTO, VP, Director, Head of, Engineering Manager) unless the role asks for them.
- **Certifications:** check `/details/certifications/` for formally issued credentials (issuer, date, ID) — generic courses do not count.

## Save & Double-Check (`references/crm.md`)

Save verified (`full` and `borderline`) candidates via `references/crm.md`, never touching recruiter-owned fields (`connection`, `status`, `favorite`, `recruiterNotes`). Read back a sample to confirm accuracy and verify counts add up (`created + updated + rejected + skipped = processed`).

## Final Summary

Report: search tool used (`linkedin` or `salesnav`), exact parameters & filters applied, `searches / found / checked`, pages remaining & unchecked queue size, saved counts (`full` + `borderline`) with evidence, near-misses (not saved), headline-only claimers, and any throttling or storage notices.
