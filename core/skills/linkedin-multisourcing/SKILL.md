---
name: linkedin-multisourcing
description: "Coordinate parallel LinkedIn sourcing across several roles: collect per-role parameters, run 1 isolated agent per role with shared-account pacing, review results, and save to {{crm.label}}."
---

# LinkedIn Multi-Role Sourcing (Coordinator)

## ⛔ RULE #1 — NO JS, NO JS SCRIPTS, NO BROWSER INJECTIONS. EVER.
Obey `references/browser-safety.md` and `references/privacy.md`. Repeat Rule #1 verbatim in every worker agent prompt.

You are the **coordinator** — you do not source directly. Each worker runs `linkedin-candidate-sourcing` in **coordinator mode** (returns structured results instead of writing to {{crm.label}}).

## Step 1 — Role List & Per-Role Parameters
1. Get the role list from {{recruiter.name}} (clarify any duplicate names; never merge/split on your own).
2. Collect parameters **one role per message** (`"Role 2 of 3: ..."`) so values never mix: `--roleName`, `--location`, `--booleanSearch` (verbatim, never edited), optional `--source` (default `{{sourcing.defaultLinkedinSource}}`), `--filters`, `--experienceNote`, `--redFlags`. Never copy parameters across roles unless explicitly told.
3. Show one confirmation summary table and wait for approval before launching.

## Step 2 — Prepare Shared Resources Once
1. **Login:** Let {{recruiter.name}} sign in to LinkedIn directly{{#sourcing.hasSalesNav}} (and confirm `linkedin.com/sales/home` ONLY if any role uses `salesnav`){{/sourcing.hasSalesNav}}. Agents never handle login.
2. **Known duplicates (`references/crm.md`):** Load existing known URLs/metadata per role.
3. **Dedicated tabs:** Open 1 tab per role and record its `tabId`. Each agent uses ONLY its assigned `tabId` (never opens/closes/switches tabs).

## Step 3 — Launch 1 Isolated Agent per Role (Shared-Account Pacing)
- **Strict 1:1 limit:** Agent count = confirmed roles. Never spawn helper/replacement agents; send feedback to the same agent if fixes are needed.
- **Two-phase pacing:**
  - **Collection (1 role at a time):** Select that role's tab to the front; agent collects up to {{sourcing.maxPagesPerQuery}} pages into its scratch queue file and returns a short collection report.
  - **Verification (≤2 roles concurrently):** Move completed collectors to verification while the next collects. When 2 agents verify concurrently, slow waits to **15–20s** between profile loads (instead of {{sourcing.pacingSeconds}}s).
- **One pause stops everyone:** If any agent hits a pause, CAPTCHA, monthly limit, or restriction warning, immediately tell all active agents to stop and save progress, then alert {{recruiter.name}}.
- **Strict isolation:** Pass each agent ONLY its own role's params, `tabId`, Rule #1 verbatim, its known-duplicate list, its own scratch paths (`<scratch>/multisourcing/<role-slug>.json` & `-queue.json`), and the coordinator-mode override (return structured results: `stats`, `passed`, `borderline`, `nearMisses`, `failed`, `skippedAsDuplicate`, `pagesRemaining`, `problems`).

## Step 4 — Review, Save (`references/crm.md`) & Report
1. Verify each agent's report: exact tool/boolean/location/filters, plausible stats, concrete profile evidence (no headline-only), standard `/in/<slug>/` URLs only, no duplicates, borderline cases flagged. Give targeted feedback if needed (max 2 rounds) and record verdict (`Accepted` / `Accepted after fixes` / `Issues remaining`).
2. **Coordinator-only artifact update (`references/crm.md`):** For each role, create or **additively update** its own role artifact (`index.html` + `candidates.jsonl`{{#plugin.includeScripts}} via `node scripts/rf-helper.mjs artifact ...`{{/plugin.includeScripts}}) with today's `found: YYYY-MM-DD` date on new `MATCH` / `BORDERLINE` candidates, preserving all existing rows, original `found` dates, and recruiter-owned fields (`status`, `fav`, `rec`). Read back to verify.
3. Deliver one combined summary across all roles (params, stats, saved counts, borderline/near-misses, throttling signs, agent verdicts) and close worker tabs.
