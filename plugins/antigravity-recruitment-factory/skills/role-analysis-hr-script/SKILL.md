---
name: role-analysis-hr-script
description: "Turn a JD into a ready-to-send LinkedIn pitch (<=300 chars) first, then a Role Analysis Package (analysis, candidate portrait, <=6 review questions, HR interview script) for the hiring company."
---

# Role Analysis, Pitch & HR Script

Produce deliverables in order for the recruiter (the hiring company). Load references **only when needed**:
- Step 2 (pitch): JD only — do not wait on ATS metadata.
- Steps 3–5 (analysis, portrait, review Qs): `references/role-analysis-guide.md`, `references/tech-glossary.md`, `references/ats.md`.
- Step 6 (HR script): `references/company.md` (verbatim opening & benefits), `references/communication-style.md`.
- Privacy & cross-skill reuse: `references/privacy.md`, `references/role-protocol.md`.

## Step 1 — Intake
Read the JD and any ATS fields (seniority, salary range, location/format, priority, start date). Mark missing values `"to clarify"` — never invent budget or seniority.

## Step 2 — LinkedIn Pitch (deliver first, directly in chat)
- **Hard 300-char limit** (target **220–250 chars** with `[role link]` placeholder). Verify length with `node scripts/rf-helper.mjs pitch-check "<message>"` if shell is available.
- **Structure:** `Hi [Candidate Name],` → 1-line hook on standout tech/opportunity from JD → role title + `the hiring company` + `[role link]` → short low-pressure CV CTA (rotate natural phrasings).
- **Only two placeholders:** `[Candidate Name]` and `[role link]`. Everything else concrete.
- **Language:** English by default (switch only if explicitly requested). Do not duplicate inside the compiled package.

## Steps 3–6 — Role Analysis Package (follow `references/role-analysis-guide.md`)
- **Step 3 — Role Analysis:** Core vs. unusual stack, cloud/DB depth, AI tool expectation, full-stack weighting, baseline anomalies (`references/tech-glossary.md`), ATS metadata.
- **Step 4 — Candidate Portrait:** Compact internal bullet snapshot (seniority, each core tech separately, cloud/DB, AI tools, English, budget, `Full-time employment or B2B contract`, standout checks).
- **Step 5 — Review Questions (cap: 6 max, ideally 4–5):** Warm intro + 1 separate YoE question per core tech + AI tools + salary (both Variant A firm-budget and Variant B open-ended) + spoken English.
- **Step 6 — Three-Layer HR Script:**
  1. Verbatim company description & full benefits/PTO block from `references/company.md` + general questions (motivation, notice period, expectations).
  2. Role-specific questions + 3–5 quick tech-check questions with an **INTERNAL ONLY — Answer Key**.
  3. Standard soft-skills & collaboration bank.

## Step 7 — Render PDF/DOCX (only if requested)
Run `scripts/build_document.sh <input.md> "<Title>" <output_basename> [pdf|docx]`. Keep the Markdown `# [Role Title] — Role Analysis Package` H1 as the **only** visible title (never pass `--metadata title`).
