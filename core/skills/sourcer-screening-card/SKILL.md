---
name: sourcer-screening-card
description: "Score a candidate's CV, LinkedIn, review answers, or HR-call feedback against the role ICP (pre-call card, post-call update + {{company.stakeholderTitle}} summary, or multi-candidate comparison)."
---

# Sourcer Screening Card

Evaluate candidates for {{company.name}} in **{{languages.screening}}**. Read `references/scoring.md` and `references/privacy.md`; load `references/tech-glossary.md`, `references/ats.md`, and `references/communication-style.md` when validating baselines, {{ats.label}} actions, or stakeholder summaries.

## Modes (infer from input if unspecified)
1. **Pre-call screening (default):** CV + LinkedIn + review answers vs. ICP.
2. **Post-call update:** Add HR-call feedback, fact-check it against CV/LinkedIn, update score + {{company.stakeholderTitle}} summary.
3. **Role comparison:** Rank all screened candidates for one role on the same 100-pt scale.

## Inputs & Missing Data
Need: CV, LinkedIn (PDF/text; if link is blocked ask {{recruiter.name}} to paste — never log in or bypass), review answers (if any), role ICP (`references/role-protocol.md` — ask if missing, never invent), plus call feedback in Mode 2. If one source is missing, proceed and state what's missing; mark unchecked items `"not yet checked"`, never `"no"`.

## Audit Steps
1. **Resolved vs. Open:** List confirmed facts vs. unchecked knockouts/must-haves at the top. Never re-ask resolved items.
2. **Cross-source check:** Compare employers, titles, dates, YoE, skills, degrees, salary, and English across CV, LinkedIn, answers, and call feedback. Merge duplicate LinkedIn entries for the same employer first. Flag material mismatches politely as clarifications.
3. **YoE & Job History:** Calculate YoE from dates (core stack separately from other languages/internships) vs. JD & `references/tech-glossary.md` baselines.{{#plugin.includeScripts}} When shell is available, run `node scripts/rf-helper.mjs tenure <jobs.json>` to compute exact months, avg tenure, 3y/5y moves, short stays (<12m), and multi-month overlaps (>1m) deterministically.{{/plugin.includeScripts}} Also compute avg tenure, 3y/5y moves, short stays (<12m), multi-month overlaps (>1m), and split last 5 years into hands-on vs. management roles.
4. **Score (`references/scoring.md`):** Check knockouts first (**only knockouts reject**; flag over-budget candidates for {{company.stakeholderTitle}}). Apply ICP weights (or default `{{scoring.weights.mustHave}}`/`{{scoring.weights.niceToHave}}`/`{{scoring.weights.soft}}`), showing points per line.
5. **Red flags:** Repeated short stays, multi-month overlaps, vague dates, material source contradictions, skill-list-only must-haves, unbacked/evasive answers, outdated review-question version, or 2–3 recent non-hands-on years for an IC role.

## Outputs
- **Mode 1 (1-min read):** (1) Decision + score + {{ats.label}} recommendation (`"to clarify"` note if open items); (2) Resolved & Open; (3) Strengths (3–4 bullets) & Risks; (4) Job history table + tenure/moves/overlaps/hands-on split; (5) YoE vs. JD & baseline; (6) Source consistency; (7) Knockouts & Must-haves table (`Criterion | Status | Points | Evidence`); (8) Prioritized HR-call clarification list; (9) 1-line indicative-score note.
- **Mode 2:** (1) Factual errors in draft call notes vs. CV/LinkedIn; (2) Updated ICP table & old→new score; (3) Tactful {{company.stakeholderTitle}} summary (facts only — never auto-send); (4) Next decision needed.
- **Mode 3:** Sorted comparison table (`Candidate | Score | Mode | Decision | Main Strength | Main Risk | Open Must-haves | Salary | Notice`), noting mixed pre/post-call modes.
- **Optional 1-page card artifact:** Keep private, omit phone/email, never change sharing.
