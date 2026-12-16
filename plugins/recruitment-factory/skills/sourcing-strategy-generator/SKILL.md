---
name: sourcing-strategy-generator
description: "Turn an ICP matrix (or JD) into a 10+ step narrow-to-broad boolean query ladder for configured channels, ready copy-paste parameter blocks, synonyms, and target companies."
---

# Sourcing Strategy Generator

Build a channel-native sourcing strategy for the recruiter. Read `references/role-protocol.md` and ONLY the enabled channel references (`references/sourcing-*.md`).

## Inputs
Pull from the ICP matrix or Role Analysis if available. Ask once for missing essentials: must/nice/red flags, role & seniority, location/format, languages, core stack & YoE, target domains/companies. Widen synonyms for niche/new roles.

## Channel Rules (never reuse one query across channels)

- **Regular LinkedIn (`--source linkedin`):** short queries (3–5 operators max); Location/Company/Industry go into People filters (`references/sourcing-linkedin-free.md`).


- **Sales Navigator (`--source salesnav`):** always give BOTH boolean string + Lead filters; never mention Recruiter-only features (`references/sourcing-linkedin-salesnav.md`).


- **Google X-Ray:** `site:linkedin.com/in` (+ niche sites) with location words as plain keywords (`references/sourcing-google-xray.md`).


- **GitHub:** language, location spelling variants, and topic/repo angles (`references/sourcing-github.md`).


Never state operator/length limits as exact facts; always remind the recruiter to test manually.

## Output Format

1. **Summary (3–5 lines):** channels, logic, main risks.
2. **Query Ladder (10+ numbered steps, narrowest → broadest):**
   Table: `Step | Channel | Query | Loosened & Why | When to move down`.
   - Step 1 = tightest (exact title, full must-have stack, location, seniority). Loosen one dimension per step (title synonyms → nice-to-haves → YoE → location → stack).
   - Respect pacing cap: **10 pages/query/cycle** (100 people on regular LinkedIn). Flag overly broad steps.

3. **Sales Navigator block:** boolean string + recommended Lead filters.

4. **Copy-Paste Parameter Blocks** for `linkedin-candidate-sourcing` (default `--source linkedin`):
   ```text
   --roleName "..." --location "..." --source linkedin --booleanSearch "..." --experienceNote "..." --redFlags "..."
   ```
   - Escape inner quotes (`\"python\"`); omit empty optional flags.
   - Put non-searchable ICP red flags in `--redFlags` marked `hard`/`soft` (never invent flags/thresholds). Use `NOT` sparingly.
   - Full blocks for Steps 1–4; delta blocks (`same as Step 4, but ...`) for Steps 5+. Mark as **proposals** — the recruiter approves and runs them.
5. **Synonyms** (titles, tech abbreviations, seniority, EN/local spellings), **target companies & alternative channels** (marked as proposals), and a **manual-test reminder**.

## Iteration
On `"too much noise"` / `"too few profiles"`: ask which step ran and result count, adjust incrementally (don't rebuild from scratch), give the next parameter block, and flag if the ICP itself is too tight.
