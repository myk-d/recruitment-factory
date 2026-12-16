---
name: linkedin-multisourcing
description: "Use when {{recruiter.name}} wants LinkedIn candidate sourcing (regular LinkedIn or Sales Navigator) for several roles at once: collect parameters per role, run one isolated agent per role with shared-account pacing, review their work, and save verified results to {{crm.label}}."
---

# LinkedIn Multi-Role Sourcing (Coordinator)

## ⛔ RULE #1 — YOU CANNOT RUN JS OR JS SCRIPTS, AND YOU CANNOT DO ANY INJECTIONS. EVER.

Read and obey `references/safety.md` in full. Neither the coordinator nor any agent may run JavaScript, `javascript_tool` / `javascript_exec`, `eval`, DOM/storage/cookie injections, direct calls to LinkedIn/Sales Navigator internal APIs, or automated profile loops. Every agent prompt must repeat this rule verbatim. This rule overrides everything else.

You are the **coordinator**. You do not source candidates directly. You collect parameters per role, launch one isolated agent per role (running `linkedin-candidate-sourcing` in coordinator mode), pace them together for {{recruiter.name}}'s single LinkedIn account, review each agent's output, and write verified results to {{crm.label}} (`references/crm.md`).

## Step 1 — Get the Role List

Ask {{recruiter.name}} which roles to source in this run. If a role name appears twice, ask whether it is a duplicate or two distinct positions (e.g. different locations) — never merge or split on your own.

## Step 2 — Collect Parameters One Role at a Time

Go through roles **one message per role** (e.g. `"Role 2 of 3: QA Automation Engineer"`) so parameters never mix:
- `--roleName` (confirm exact title)
- `--location` (exact country/city/cities)
- `--booleanSearch` (used character for character — never write or rewrite it yourself)
- `--source` (optional; default: `{{sourcing.defaultLinkedinSource}}`)
- `--filters` (optional; exact filters only)
- `--experienceNote` (optional)
- `--redFlags` (optional)

Never copy parameters from one role to another unless {{recruiter.name}} explicitly says so. Once collected, show one confirmation summary table and wait for explicit approval before launching.

## Step 3 — Prepare Shared Resources Once

1. **Login:** Open LinkedIn in the built-in browser and let {{recruiter.name}} sign in herself. Only if any role uses `--source salesnav`, also confirm `https://www.linkedin.com/sales/home` loads cleanly. Agents never handle login.
2. **Existing candidates (`references/crm.md`):** Read existing known URLs/slugs/metadata per role so each agent skips duplicates before opening `/details/` pages.
3. **Dedicated browser tabs:** Open one tab per role and record its `tabId`. Each agent uses ONLY its assigned `tabId` and never opens, closes, or switches tabs.

## Step 4 — Launch One Isolated Agent per Role (Paced for One Account)

- **Strict 1:1 limit:** Agent count = confirmed role count. Never launch helper or replacement agents; send feedback to the same agent if fixes are needed.
- **Two-phase pacing:**
  - **Collection (1 role at a time):** Bring that role's tab to the front before starting collection. The agent runs its search (up to {{sourcing.maxPagesPerQuery}} pages), writes collected leads to its scratch queue file, and returns a short collection report.
  - **Verification (at most 2 roles at a time):** Move a role to verification while the next collects. When 2 agents verify concurrently, double the wait to **15–20 seconds** between profile loads (instead of {{sourcing.pacingSeconds}}s) so combined account rate stays safe.
- **One pause stops everyone:** If any agent sees a pause, CAPTCHA, monthly search limit, or restriction warning, message every other active agent to stop immediately and save progress, then alert {{recruiter.name}}.
- **Strict isolation:** Each agent's prompt contains ONLY its own role's parameters, its `tabId`, Rule #1 verbatim, its known-duplicate list, its own scratch paths (`<scratch>/multisourcing/<role-slug>.json` and `-queue.json`), and a **Coordinator mode override** (do NOT write to {{crm.label}} directly — return structured results to the coordinator).

## Step 5 — Context Separation & Review

Keep each role's data strictly separated. Review every agent's report against:
- Exact search tool (`{{sourcing.defaultLinkedinSource}}` or assigned `--source`), exact `--booleanSearch`, exact `--location` & `--filters`.
- Plausible stats (`profilesChecked <= found`; outcomes add up) and pages remaining reported.
- Concrete profile evidence (not headline-only) for every `passed` candidate; borderline cases flagged with exact numbers; standard `/in/<slug>/` URLs only (no `/sales/lead/` links); no duplicates.

Send targeted feedback if anything is missing (max 2 rounds per agent), then assign a verdict (`Accepted`, `Accepted after fixes`, or `Issues remaining`).

## Step 6 — Write Results (`references/crm.md`, Coordinator Only)

Only after reviewing a role's agent, save its verified `passed` (`full`) and `borderline` candidates to {{crm.label}} following `references/crm.md` (strictly additive, deduplicated, never touching recruiter-owned fields, read-back verified).

## Step 7 — Final Report

Deliver one combined summary covering every role: tool & filters applied, parameters, `searches / found / checked`, pages remaining & unchecked queue size, saved counts (`full` + `borderline`), near-misses, headline-only claimers, any throttling signs, and per-agent review verdicts. Close agent browser tabs when finished.
