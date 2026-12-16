---
name: sourcing-strategy-generator
description: "Use when {{recruiter.name}} has an ICP matrix (or JD) and needs a practical sourcing strategy: a 10+ step boolean query ladder from narrowest to broadest for configured channels, ready copy-paste parameter blocks, synonyms, target companies, and alternative channels."
---

# Sourcing Strategy Generator

Builds a practical sourcing strategy from an ICP matrix (or JD): which channels to run, which boolean queries to execute in what order, and how to widen or narrow when results are too sparse or noisy.

Read the enabled channel references (`references/sourcing-*.md`) and `references/role-protocol.md` before drafting queries.

## Inputs

Pull from the ICP matrix or Role Analysis if already available. Ask {{recruiter.name}} only for missing essentials (all in one short message):
- ICP matrix (must haves, nice to haves, red flags)
- Role title & seniority
- Location & work format (remote, hybrid, specific countries/cities)
- Languages (English level, local languages)
- Core tech stack & minimum/ideal years of experience
- Relevant domains/industries and target/avoid companies (if any)

If the role is niche or newly named, keep title and skill synonyms wider.

## Configured Channels & Rules

Build separate, channel-native queries — **never reuse one boolean across different channels**. Respect each channel's limits in `references/sourcing-*.md`:
{{#sourcing.hasLinkedinFree}}
- **Regular LinkedIn Search (`--source linkedin`)** — keep queries short (3–5 operators max), put Location and Company/Industry in People filters.
{{/sourcing.hasLinkedinFree}}
{{#sourcing.hasSalesNav}}
- **LinkedIn Sales Navigator (`--source salesnav`)** — always provide BOTH the **boolean string** and the **recommended Lead filters**. Never mention Recruiter-only features.
{{/sourcing.hasSalesNav}}
{{#sourcing.hasXray}}
- **Google X-Ray** — `site:linkedin.com/in` (and niche sites) with location words included directly as keywords.
{{/sourcing.hasXray}}
{{#sourcing.hasGithub}}
- **GitHub** — language, location spelling variants, and topic/repo angles for engineers.
{{/sourcing.hasGithub}}

Never state operator or character limits as absolute facts (they vary by account). Always remind {{recruiter.name}} to test queries manually.

## The Query Ladder (10+ Steps)

Build a numbered ladder (`Step 1`, `Step 2`, …) of **10+ queries** for the primary channel set, ordered from **narrowest to broadest**:
- **Step 1:** tightest match (exact title, full must-have stack, exact location, seniority).
- **Each next step loosens one dimension at a time:** title synonyms → nice-to-haves → years of experience → location radius → stack breadth.
- For every step, add one short line on **what was loosened and why** plus a simple trigger for moving down (e.g., if fewer than ~50 profiles return).
- Note the pacing cap: sourcing reads at most **{{sourcing.maxPagesPerQuery}} pages per query per cycle** ({{#sourcing.defaultIsSalesNav}}250 people on Sales Navigator{{/sourcing.defaultIsSalesNav}}{{^sourcing.defaultIsSalesNav}}100 people on regular LinkedIn{{/sourcing.defaultIsSalesNav}}). Flag steps likely to exceed that and suggest splitting or narrowing.

## Synonyms & Red Flags

- **Synonyms:** job title variants, tech/framework abbreviations, seniority wording, and English + local spellings where relevant.
- **Red flags as `NOT`:** use sparingly (especially in free LinkedIn search) for obvious noise (wrong seniority, recruiters, students).
- **Non-searchable red flags** (job hopping, stop-list companies, background constraints): put them in `--redFlags` of the parameter blocks, marked `hard` or `soft`, taken strictly from the ICP — never invent red flags or thresholds.

## Target Companies & Alternative Channels

Suggest (clearly marked as proposals to verify, not facts):
- Direct competitors, similar-stack companies, transferable industries.
- Alternative channels where relevant: GitHub, local tech boards (e.g. DOU, Djinni), Telegram/Slack/Discord communities, and X-ray strings for them.

## Output Format

1. **Strategy summary (3–5 lines):** channels, logic, main risks.
2. **Query ladder table:** `Step | Channel | Query | What it checks / loosened | When to use`.
{{#sourcing.hasSalesNav}}
3. **Sales Navigator block:** boolean string + recommended Lead filters.
{{/sourcing.hasSalesNav}}
4. **Ready parameter blocks** for `linkedin-candidate-sourcing` (defaulting to `--source {{sourcing.defaultLinkedinSource}}`):
   ```text
   --roleName "..." --location "..." --source {{sourcing.defaultLinkedinSource}} --booleanSearch "..." {{#sourcing.defaultIsSalesNav}}--filters "..." {{/sourcing.defaultIsSalesNav}}--experienceNote "..." --redFlags "..."
   ```
   - Escape inner quotes cleanly (`\"python\"`).
   - Give full blocks for Steps 1–4; for Steps 5+, a delta block (`same as Step 4, but ...`) is enough.
   - Omit optional flags when the ICP gives nothing for them.
   - Mark clearly that these are **proposals**: {{recruiter.name}} approves and runs them; sourcing never rewrites a query on its own.
5. **Synonyms list**, **target companies & alternative channels**, and a **manual check reminder**.

## Iteration

When {{recruiter.name}} reports `"too much noise"` or `"too few profiles"`: ask which step ran and how many results returned, adjust the ladder incrementally (don't rebuild from scratch), provide the next parameter block, and flag if the ICP itself is too tight for the market.
