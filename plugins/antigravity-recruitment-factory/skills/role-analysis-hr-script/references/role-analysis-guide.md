# Role Analysis, Review Questions & HR Interview Script Guide

Pipeline covered: **Role analysis → Candidate portrait → Review questions → HR interview script**.

## Part 1: Analyzing a New Role

1. **Tech stack** — break the JD into:
   - **Core languages & frameworks** (actual must-haves).
   - **Unusual or specialized technologies** — anything outside standard combos in `references/tech-glossary.md`. Flag these for extra screening depth.
   - **Cloud/infra depth** — "familiarity/advantage" (nice-to-have) vs. "hands-on production experience" (must-have).
   - **Database depth** — specific engines and whether basic usage or optimization/modeling is expected.
   - **AI tool requirement** — check if listed as must-have or nice-to-have.
   - **Full-stack weighting** — note whether the role leans backend-heavy, frontend-heavy, or balanced.
2. **Seniority** — check your ATS and cross-reference against regional baselines in `references/tech-glossary.md`.
3. **Salary range** — pull from your ATS. If missing, flag to confirm before sourcing; never estimate to candidates.
4. **Location & format** — fully remote, hybrid, country/region restrictions, timezone overlap, `Full-time employment or B2B contract`.
5. **Status / priority** — Urgent / High / Normal / Low from your ATS.

## Part 2: Building the Candidate Portrait

Condense the analysis into a compact internal snapshot:
- Expected seniority level
- Each core technology listed individually (drives per-tech review questions)
- Cloud / DB depth (must-have vs. nice-to-have)
- AI tool expectation
- Required English level
- Internal salary range
- Location / remote / contract constraints
- Any standout requirement worth screening for (production scale, on-call, travel, part-time, etc.)

## Part 3: Crafting Review Questions (Pre-Qualification by Correspondence)

Standard framing:
> Before we proceed further, I'd like to ask a few quick questions to better align on the role:

Required items (**cap: max 6 questions total, ideally 4–5**):
1. **One question per core technology (asked separately):**
   > How many years of commercial experience do you have with [Technology]?
   *(If there are more core technologies than the 6-question cap allows, prioritize the 2–3 most critical ones here and move the rest to the HR or tech interview.)*
2. **AI tools question (when relevant to engineering roles):**
   > Do you currently use any AI tools (such as Cursor, Claude, or GitHub Copilot) to support architecture design, development, or work planning?
3. **Salary question (provide both variants):**
   - *Variant A (firm budget):* "Our budget for this role is $[X] - $[Y] gross per month. Does that align with your salary expectations?"
   - *Variant B (open-ended):* "Could you share your salary expectations for this role, in USD gross?"
4. **English level question:**
   > How would you rate your spoken English level?

## Part 4: Three-Layer HR Interview Script

### A. Standard Opening (reuse verbatim from `references/company.md`)
- Warm greeting + self-introduction as the recruiter, IT Recruiter / Sourcer at your company.
- Official company description from `references/company.md`.
- Full benefits and cooperation format (`Full-time employment or B2B contract`) from `references/company.md` — present all time-off benefits together as one package.

### B. Standard General Questions
- Current employment status, reasons for exploring new opportunities, what they value in a next role/team.
- Notice period or earliest start date after offer acceptance.
- Salary expectations and preferred cooperation format.

### C. Role-Specific & Quick Technical Check
- 4–6 conversational questions probing real ownership, architecture, production challenges, and unusual stack items from the analysis.
- Quick technical sanity check (3–5 short conceptual questions) accompanied by an **INTERNAL ONLY — Answer Key** block (red/green signals so a non-engineer recruiter can evaluate answers accurately).

### D. Standard Soft-Skills & Collaboration Bank
- Working with distributed teams and stakeholders (Hiring Manager / Resource Manager / client communication).
- Handling ambiguous requirements, disagreements, or tight deadlines.
- Autonomy, code review culture, and AI-assisted workflow habits.
