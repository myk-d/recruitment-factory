---
name: candidate-icp-builder
description: "Build a weighted ICP matrix (must/nice/red flags), knockouts, {{company.stakeholderTitle}} clarifying questions, and niche market research from a JD or Role Analysis."
---

# Candidate ICP Builder

Build a structured **ICP matrix** for {{company.name}} ({{#company.isOutsourcing}}outsourcing — clarify via {{company.stakeholderTitle}}{{/company.isOutsourcing}}{{^company.isOutsourcing}}product — clarify via {{company.stakeholderTitle}}{{/company.isOutsourcing}}).

Load `references/role-protocol.md` and `references/scoring.md`; read `references/tech-glossary.md` and `references/ats.md` when validating baselines or missing metadata.

## Inputs & Reuse
- Required: JD text. Optional: location, `{{company.contractType}}`, budget, {{company.stakeholderTitle}}/{{ats.label}} notes. Mark anything missing `"unknown / to clarify"` — never invent.
- **Reuse existing work:** If a Role Analysis / Portrait already exists, inherit its requirements, baselines, and budget; focus only on what's new (weighted matrix, market research, questions, arguments). Flag JD vs. analysis discrepancies under Risks.

## Output Structure

1. **Role Summary:** title, inferred seniority (`junior`/`middle`/`senior`/`lead`), domain, location/timezones, `{{company.contractType}}`, languages.
2. **Knockout Criteria (deal-breakers):** location/work auth, `{{company.contractType}}`, English, timezone overlap, stop-list/NDA constraints.
3. **ICP Matrix:** table `Criterion | Category (Must/Nice/Red flag) | Weight | What to verify | Screening question`. Probe stack depth (ownership/scale, not keywords), background type (product/outsourcing/startup), domain, client communication, and notice period.
4. **Weight Model (`references/scoring.md`):** default `{{scoring.weights.mustHave}}` Must / `{{scoring.weights.niceToHave}}` Nice / `{{scoring.weights.soft}}` Soft (justify any shift); thresholds `{{scoring.thresholds.strong}}+` strong, `{{scoring.thresholds.call}}–79` call, `<{{scoring.thresholds.call}}` decline (note: starting proposals to calibrate after 10–15 profiles).
5. **Questions for {{company.stakeholderTitle}}:** 5–10 concrete questions max, warm colleague tone, split into **Before sourcing** vs. **In parallel**, each with a 1-line "why it matters" targeting JD vs. real-expectation gaps.
6. **Market Research (conditional):** Run web search **only** if the role has rare/new tech, non-standard title, niche process, or unusual combo — otherwise state `"Market research not needed"` in 1 line. When triggered: tech adoption & adjacent stacks, market titles, talent pool & difficulty (`{{recruiter.markets}}`), salary benchmarks (**must specify net/gross, B2B/employment, currency, date; separate job-board ranges from actual offers; flag weak aggregators; compare like-for-like**), candidate hangouts, and source links. Never fabricate numbers.
7. **Arguments for {{company.stakeholderTitle}}:** short copy-paste points backed by research or JD contradictions.
8. **Risks & Difficulty:** `low`/`medium`/`high`, top 2–3 risks, and requirement trade-offs that ease hiring.

## Language, Tone & Mandatory Reminder
- **Analysis, matrix & risks:** {{languages.analysis}} (keep IT terms like `must have`, `nice to have`, `red flags`, `B2B`, `notice period` in English).
- **Questions & arguments:** {{languages.stakeholder}} (ready to copy-paste; follow single language if requested).
- Concise, warm, professional; no emojis, no exclamation marks.
- **Always end with a reminder** to verify the matrix manually and align with {{company.stakeholderTitle}} answers before scoring.
