---
name: role-analysis-hr-script
description: "Turn a job description into a ready-to-send LinkedIn pitch message plus a single Role Analysis Package (role analysis, candidate portrait, up to 6 pre-qualifying review questions, and a full HR interview script) for {{company.name}}."
---

# Role Analysis, Pitch Message, Candidate Portrait, Review Questions & HR Interview Script

This skill turns a job description into everything {{recruiter.name}} needs to start sourcing and hiring for {{company.name}}: a ready-to-send LinkedIn pitch message first, then a compiled Role Analysis Package (role analysis, candidate portrait, up to 6 review questions, and a full three-layer HR interview script).

Load and follow `references/company.md`, `references/recruiter.md`, `references/communication-style.md`, `references/tech-glossary.md`, `references/ats.md`, and `references/role-analysis-guide.md`.

## Step 1 — Intake & Role Header

Collect the JD and check whether {{ats.label}} metadata is provided (seniority, salary range, location/remote policy, priority/status, target start date). Never invent missing budget or seniority — mark them as `"to clarify"` and carry them forward per `references/role-protocol.md`.

## Step 2 — LinkedIn Pitch Message (deliver first, directly in chat)

Produce immediately from the JD — do not wait for {{ats.label}}-only data (seniority/salary/status) since the pitch does not depend on it:

- **Hard 300-character limit** (LinkedIn connection-note cap). Use `[role link]` as the URL placeholder and keep drafted text to **~220–250 characters** so there is room once the real link is inserted.
- **Structure:** greeting (`Hi [Candidate Name],`) → one-line hook naming the role's standout core technology or opportunity (fully derivable from the JD) → role title + `{{company.name}}` + `[role link]` → short, low-pressure CTA asking for the CV (rotate natural phrasings like `"Feel free to share your CV if you're interested!"` / `"Interested? Send me your CV!"`).
- **Only two placeholders:** `[Candidate Name]` and `[role link]`. Everything else must be concrete and ready to paste.
- **Language:** {{languages.pitch}} by default, regardless of the JD's language. Switch language only if {{recruiter.name}} explicitly asks for it for that role.
- **Deliver immediately in chat** separate from the compiled Role Analysis Package (do not hold it back and do not duplicate it inside the document).

## Steps 3–7 — Compiled Role Analysis Package

Follow `references/role-analysis-guide.md` in full:

- **Step 3 — Role Analysis:** Tech-stack breakdown (core, unusual/specialized, cloud/infra depth, DB depth, AI tool requirement), anomaly flagging against `references/tech-glossary.md`, full-stack backend/frontend weighting, and {{ats.label}} metadata check.
- **Step 4 — Candidate Portrait:** Concise internal reference snapshot covering expected seniority, each core technology individually, cloud/DB depth, AI tool expectation, English level, internal salary range, location/format (`{{company.contractType}}`), and standout requirements.
- **Step 5 — Review Questions (6-question cap, ideally 4–5):** Standard warm intro + one separate years-of-experience question per core technology + AI tools question + salary question (both Variant A budget-stated and Variant B open-ended) + spoken English question.
- **Step 6 — Three-Layer HR Interview Script:**
  1. Standard opening using `references/company.md` verbatim (official company description + full benefits/PTO package) and standard general questions (reason for leaving, notice period, expectations).
  2. Role-specific / technical conversation questions + quick technical check with an **internal-only answer key** clearly marked for recruiter use only.
  3. Standard soft-skills & collaboration bank.
- **Step 7 — Compile & Render (optional PDF/DOCX):**
  If {{recruiter.name}} asks for a PDF or DOCX file, render the Markdown via `scripts/build_document.sh <input.md> "<Title>" <output_basename> [pdf|docx]`. The Markdown's own `# [Role Title] — Role Analysis Package` H1 must be the **only** visible title on page 1 (never pass a duplicate visible title metadata field).
