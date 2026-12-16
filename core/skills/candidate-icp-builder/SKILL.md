---
name: candidate-icp-builder
description: "Use when {{recruiter.name}} receives a job description from a {{company.stakeholderTitle}} and needs a weighted Ideal Candidate Profile (ICP) matrix (must haves, nice to haves, red flags, scoring weights), clarifying questions, and market research for new or niche roles."
---

# Candidate ICP Builder

## Purpose

Analyzes a job description for {{company.name}} and builds a structured **Ideal Candidate Profile (ICP) matrix** used for sourcing and candidate scoring.

{{#company.isOutsourcing}}
**Context:** IT outsourcing model. There is usually no direct contact with the end client's hiring manager; the request comes from a {{company.stakeholderTitle}}, and all clarifications go through them.
{{/company.isOutsourcing}}
{{^company.isOutsourcing}}
**Context:** Product company model ({{company.name}}). Clarifications and requirement trade-offs go directly to the {{company.stakeholderTitle}}.
{{/company.isOutsourcing}}

This skill only sees the written JD, not unspoken expectations — always remind {{recruiter.name}} to review the matrix manually before scoring.

## Inputs

- Job description text (required).
- Location, cooperation format (`{{company.contractType}}`), and budget, if known.
- Extra notes from the {{company.stakeholderTitle}} or {{ats.label}}, if any.

Never invent missing facts — mark them as `"unknown / to clarify"` and add them to the clarifying questions section.

**Reuse existing analysis (`references/role-protocol.md`):** If a Role Analysis, Candidate Portrait, or review questions already exist for this role, take them as the baseline. Carry over confirmed requirements, seniority baselines (`references/tech-glossary.md`), and budget; focus your effort on what is missing (weighted ICP matrix, market research, questions, and arguments for the {{company.stakeholderTitle}}). Flag any mismatch between the JD and prior analysis under Risks.

## Workflow

1. Extract explicit requirements from the JD.
2. Spot gaps and ambiguities → draft clarifying questions.
3. Check whether the role involves new/niche tech, unusual titles, or rare combos → run Market Research if so.
4. Build the weighted ICP matrix (`references/scoring.md`).
5. Add targeted screening questions per must-have.
6. Summarize hiring difficulty, risks, and ready-to-use arguments for the {{company.stakeholderTitle}}.

## Output Structure

### 1. Role Summary
- Role title and real inferred seniority (`junior` / `middle` / `senior` / `lead`).
- Domain and project type, if stated.
- Format (`{{company.contractType}}`), location, time zones, language requirements.

### 2. Knockout Criteria
Deal-breakers that disqualify immediately:
- Location & work authorization.
- Cooperation format (`{{company.contractType}}`).
- English level.
- Time-zone overlap hours.
- Client/company restrictions (stop-list companies, conflict of interest, NDA).

### 3. ICP Matrix
Table: `Criterion | Category | Weight | What to verify | Screening question`.

Categories:
- **Must have** — required for the role.
- **Nice to have** — bonus, not required.
- **Red flags** — unexplained frequent job moves, gaps, title/scope mismatch, lack of ownership.

Consider: **stack depth** (architecture, ownership, scale — not bare keywords), **background type** (outsourcing vs. product vs. startup), **domain experience**, **communication/stakeholder soft skills**, and **availability** (notice period, competing offers).

### 4. Weight Model (`references/scoring.md`)
Default split (adjustable per role; explain any deviation):
- Must have: {{scoring.weights.mustHave}}%
- Nice to have: {{scoring.weights.niceToHave}}%
- Soft skills / culture / stability: {{scoring.weights.soft}}%

Include starting thresholds ({{scoring.thresholds.strong}}+ strong profile, {{scoring.thresholds.call}}–79 call with gap checks, below {{scoring.thresholds.call}} decline) and mark them as initial proposals to calibrate after the first 10–15 profiles.

### 5. Clarifying Questions for the {{company.stakeholderTitle}}
- 5–10 short, concrete questions max, in a warm colleague-to-colleague tone.
- Split into **Needed before sourcing starts** and **Can clarify in parallel**.
- Add one short line per question explaining why it matters, especially where the written JD may differ from real expectations.

### 6. Market Research (only when triggered)
Trigger if the role includes: a new/rare technology, non-standard title, niche process/methodology, or unusual requirement combo. Otherwise state `"Market research not needed"` in one sentence.

When triggered (use web search and verify freshness):
- **Technologies:** adoption, realistic adjacent stacks for fast ramp-up.
- **Role title:** real market equivalents and alternative search titles.
- **Talent pool & difficulty:** estimated pool in target markets (`{{recruiter.markets}}`), closing difficulty (`low` / `medium` / `high`).
- **Salary benchmarks:** always specify net vs. gross, B2B vs. employment, currency, and date; distinguish job-board ranges from actual offers; flag weaker aggregator sources; only compare like-for-like against client budget.
- **Where candidates are:** company types, countries, communities, open source.
- **Sources:** include links for verification. Never fabricate numbers.

### 7. Arguments for the {{company.stakeholderTitle}}
Short, ready-to-paste talking points grounded in market data or JD contradictions (e.g. tightening vs. widening a rare skill, market salary gap, alternative titles).

### 8. Risks & Closing Difficulty
- Overall rating (`low` / `medium` / `high`), top 2–3 risks, and concrete requirement trade-offs that would ease hiring.

## Language & Tone

- **Analysis, matrix & risks:** {{languages.analysis}} (keep standard IT terms like `must have`, `nice to have`, `red flags`, `B2B`, `notice period` in English).
- **Questions & arguments for the {{company.stakeholderTitle}}:** {{languages.stakeholder}} (ready to copy-paste). If {{recruiter.name}} asks for a single language throughout, follow that.
- Warm, concise, professional tone; no emojis, no exclamation marks, no corporate fluff.

## Mandatory Manual Review Reminder

Always end with a reminder to review the matrix manually and align it with the {{company.stakeholderTitle}}'s answers before scoring candidates.
