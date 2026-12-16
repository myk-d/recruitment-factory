---
name: role-analysis-hr-script
description: "Turn a JD into a ready-to-send LinkedIn pitch (<=300 chars) first, then a Role Analysis Package (analysis, candidate portrait, <=6 review questions, HR interview script) for {{company.name}}."
---

# Role Analysis, Pitch & HR Script

Produce deliverables in order for {{recruiter.name}} ({{company.name}}). Load references **only when needed**:
- Step 2 (pitch): JD only — do not wait on {{ats.label}} metadata.
- Steps 3–5 (analysis, portrait, review Qs): `references/role-analysis-guide.md`, `references/tech-glossary.md`, `references/ats.md`.
- Step 6 (HR script): `references/company.md` (verbatim opening & benefits), `references/communication-style.md`.
- Privacy & cross-skill reuse: `references/privacy.md`, `references/role-protocol.md`.

## Step 1 — Intake
Read the JD and any {{ats.label}} fields (seniority, salary range, location/format, priority, start date). Mark missing values `"to clarify"` — never invent budget or seniority.

## Step 2 — LinkedIn Pitch (deliver first, directly in chat)
- **Hard 300-char limit** (target **220–250 chars** with `[role link]` placeholder).{{#plugin.includeScripts}} Verify length with `node scripts/rf-helper.mjs pitch-check "<message>"` if shell is available.{{/plugin.includeScripts}}
- **Structure:** `Hi [Candidate Name],` → 1-line hook on standout tech/opportunity from JD → role title + `{{company.name}}` + `[role link]` → short low-pressure CV CTA (rotate natural phrasings).
- **Only two placeholders:** `[Candidate Name]` and `[role link]`. Everything else concrete.
- **Language:** {{languages.pitch}} by default (switch only if explicitly requested). Do not duplicate inside the compiled package.

## Steps 3–6 — Role Analysis Package (follow `references/role-analysis-guide.md`)
- **Step 3 — Role Analysis:** Core vs. unusual stack, cloud/DB depth, AI tool expectation, full-stack weighting, baseline anomalies (`references/tech-glossary.md`), {{ats.label}} metadata.
- **Step 4 — Candidate Portrait:** Compact internal bullet snapshot (seniority, each core tech separately, cloud/DB, AI tools, English, budget, `{{company.contractType}}`, standout checks).
- **Step 5 — Review Questions (cap: 6 max, ideally 4–5):** Warm intro + 1 separate YoE question per core tech + AI tools + salary (both Variant A firm-budget and Variant B open-ended) + spoken English.
- **Step 6 — Three-Layer HR Script:**
  1. Verbatim company description & full benefits/PTO block from `references/company.md` + general questions (motivation, notice period, expectations).
  2. Role-specific questions + 3–5 quick tech-check questions with an **INTERNAL ONLY — Answer Key**.
  3. Standard soft-skills & collaboration bank.

## Step 7 — Export Document (only if requested)
{{#plugin.includeScripts}}Run `scripts/build_document.sh <input.md> "<Title>" <output_basename> [pdf|docx]`. {{/plugin.includeScripts}}Keep the Markdown `# [Role Title] — Role Analysis Package` H1 as the **only** visible title (never pass duplicate title metadata).
