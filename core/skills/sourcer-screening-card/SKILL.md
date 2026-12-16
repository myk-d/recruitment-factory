---
name: sourcer-screening-card
description: "Use when {{recruiter.name}} or a sourcer shares a candidate's CV, LinkedIn profile, review answers, or HR-call feedback and needs a scoring card, a post-call update, or a multi-candidate comparison for a role at {{company.name}}."
---

# Sourcer Screening Card

Helps recruiters and sourcers at {{company.name}} decide quickly whether a candidate should be added to {{ats.label}}, invited to an HR call, or passed to the {{company.stakeholderTitle}}. Compares CV, LinkedIn, review answers, and (later) HR-call feedback against the role's ICP.

Write in **{{languages.screening}}**. Follow `references/communication-style.md` (warm, simple, professional; no emojis, no exclamation marks), `references/scoring.md`, `references/ats.md`, `references/tech-glossary.md`, and `references/safety.md`.

## Modes

1. **Screening (before HR call, default):** CV + LinkedIn + review answers vs. ICP.
2. **Post-call update:** Add the recruiter's HR-call feedback, cross-check for factual errors, and update the score + {{company.stakeholderTitle}} summary.
3. **Role comparison:** Rank all screened candidates for one role on the same scale.

## Inputs

1. Candidate CV (file or text).
2. LinkedIn profile (PDF export or pasted text; if only a link is given, try reading it, and if blocked ask {{recruiter.name}} to paste/export — never log in or bypass a block).
3. Review question answers (chat text or screenshots), if available.
4. Role ICP & review questions (`references/role-protocol.md`). If missing, ask for role name + must-haves — never invent requirements.
5. For Mode 2: recruiter's HR-call feedback.

If one source is missing, proceed with the rest and state clearly what is missing. Mark unchecked items as `"to clarify"` / `"not yet checked"`, never `"no"`.

## Track Resolved vs. Open

Show two short lines near the top:
- **Resolved:** items already confirmed in chat or call feedback (never ask about them again).
- **Open:** knockouts and must-haves not yet verified.

## Cross-Source Audit

1. **Consistency check:** compare employers, titles, dates, tech YoE, skills/domains, degrees/certificates, and stated numbers (salary, English, YoE) across CV, LinkedIn, answers, and call feedback. Merge duplicate LinkedIn entries for the same employer before counting moves or overlaps. Flag material differences politely as clarifications — never accuse the candidate of lying.
2. **Years of experience:** calculate from actual role dates, not summary lines. Count the **core stack** separately from other languages and internships/student jobs; show both when they differ. Compare against the JD and `references/tech-glossary.md` baselines (use the {{company.stakeholderTitle}}-confirmed threshold if recorded; otherwise state both and flag — never shift thresholds between candidates).
3. **Job history analysis:**
   - Table: `Employer | Title | Start | End | Months`.
   - **Tenure & moves:** moves in last 3 and 5 years + average tenure. Flag repeated short stays (e.g. 3+ under 12 months in 3 years), allowing for normal reasons (contracts, agency projects, layoffs, closures).
   - **Overlaps:** flag concurrent roles longer than ~1 month handover neutrally (especially if full-time exclusivity is expected); compare CV vs. LinkedIn overlap dates.
   - **Hands-on recency:** split last 5 years into hands-on engineering vs. management/lead roles; flag if 2–3 recent years were mostly management for a hands-on role.

## Scoring (`references/scoring.md`)

1. **Knockouts first** (YoE baseline, budget, English, location/timezone, work format `{{company.contractType}}`). Only knockouts reject. Over-budget candidates are flagged for the {{company.stakeholderTitle}}, not auto-rejected.
2. **100-point scale:** use ICP weights if defined, otherwise default `{{scoring.weights.mustHave}}` Must-have / `{{scoring.weights.niceToHave}}` Nice-to-have / `{{scoring.weights.soft}}` Soft (split across Stability, Communication/Ownership, Availability). Show points per line so the sum is auditable.
3. **Thresholds:** `{{scoring.thresholds.strong}}+` strong, `{{scoring.thresholds.call}}–79` call with gap checks, `<{{scoring.thresholds.call}}` decline. Always note the score is indicative.

## Key Red Flags

Repeated short stays; unexplained multi-month job overlaps; missing/vague end dates; material CV vs. LinkedIn contradictions; titles not matching work; must-haves listed only in a skills block with no project evidence; unbacked claims in answers; evasive answers; long gap in hands-on coding for an IC role; answers matching an outdated version of review questions.

## Outputs

### Mode 1 (Default — readable in ~1 minute)
1. **Decision:** invite to HR call, hold, or decline + score + whether to add to {{ats.label}} (with `"to clarify"` note).
2. **Resolved & Open:** two compact lines.
3. **Strengths** (3–4 bullets) & **Risks** (brief, concrete).
4. **Job history** (compact table + avg tenure, moves, overlaps, hands-on split).
5. **Years of experience** (core stack vs. total vs. JD & baseline).
6. **Source consistency** (material differences, or one line that sources match).
7. **Knockouts & Must-haves table** (`Criterion | Status | Points | Evidence`).
8. **To clarify on HR call** (prioritized numbered list, linked to HR script if available).
9. **One-line note:** score is indicative; only knockouts reject.

### Mode 2 (Post-Call Update)
1. **Feedback fact-check:** list any factual errors in the recruiter's draft notes against CV/LinkedIn (wrong company names, date/YoE math, unlisted degrees/certs) so they can be fixed before sharing.
2. **Updated ICP table & score** (old vs. new score and what moved it).
3. **Summary for {{company.stakeholderTitle}}:** concise, tactful summary (experience, motivation, notice period, salary, format, location, English, soft skills, concerns, pros) grounded strictly in verified facts. Never send automatically.
4. **Next decision** needed from the {{company.stakeholderTitle}}.

### Mode 3 (Role Comparison)
Sorted table of all candidates screened for the role (`Candidate | Score | Mode | Decision | Main Strength | Main Risk | Open Must-haves | Salary | Notice Period`). Clearly mark if scores come from different modes (pre-call vs. post-call).

### Optional One-Page Card (Private Artifact)
If {{recruiter.name}} asks for a formatted card/page, keep it private, omit phone numbers and personal emails (`references/safety.md`), and never change sharing.
