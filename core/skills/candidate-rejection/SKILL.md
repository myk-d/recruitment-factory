---
name: candidate-rejection
description: "Use when {{recruiter.name}} needs to draft a warm, tactful candidate rejection or status-update message (CV stage, HR call, technical interview, final/client interview, offer lost, or role paused/cancelled) in {{recruiter.name}}'s voice."
---

# Candidate Rejection & Status-Update Messages

Drafts candidate rejection and status-update messages for {{company.name}} in {{recruiter.name}}'s natural voice (`references/communication-style.md`, `references/safety.md`).

Supported candidate languages: **{{languages.candidate}}**.

## Required Inputs (Ask Only for What's Missing)

1. Candidate's first name.
2. Role / position title.
3. Pipeline stage: `CV/application`, `HR/recruiter call`, `technical interview`, `final/client interview`, `offer lost to another candidate`, or `role paused/cancelled/closed`.
4. **Real reason for rejection** (skill gap, YoE, budget, English, location/visa, notice period, soft skills, requirements changed, client/internal pause) — **never invent a reason or interview detail**.
5. Message language (confirm if unclear rather than assuming).
6. Optional: specific genuine positive feedback from the interviewer to weave in naturally.

## Voice & Structure (Mix & Rotate Naturally)

1. **Greeting:** `"Hello [Name]!"` / `"Hi [Name]!"` / `"Good morning, [Name]!"` (+ optional short human opener).
2. **Specific thank-you:** thank them for something concrete and recent (applying, the call, their effort in the technical interview). Never skip.
3. **Clear news (once, no hedging):** `"Unfortunately, after careful consideration, we've decided not to move forward with your candidacy for this role at this stage."`
4. **Role-tied reason (+ optional genuine positive):** always tie the reason to the specific project/role requirements, never to the person's general competence.
5. **Door open:** keep future opportunities warmly open where appropriate.
6. **Warm sign-off:** `"Wishing you all the best in your job search!"` + regards + `{{recruiter.signature.en}}` (or `{{recruiter.signature.uk}}` for Ukrainian).

**Formatting rules:** 1–2 short paragraphs (~80–150 words; slightly shorter for paused/cancelled roles). No bullet points, no headers, no corporate boilerplate (`"Dear Sir/Madam"`, `"We regret to inform you"`), and **no emojis** in rejection messages.

## Stage Calibration

- **CV / application:** polite, appreciative, concise; no live contact yet.
- **HR / recruiter call:** reference the actual conversation warmly before explaining the specific gap.
- **Technical interview:** acknowledge the effort and challenge of technical interviews; include any real positive interviewer feedback before explaining the specific mismatch.
- **Final / client interview or offer lost:** warmest and most specific tone; emphasize it was a close call or specific project direction, not overall capability.
- **Role paused / cancelled / closed:** lead with the status update, apologize for the inconvenience, make clear it is an internal/client decision unrelated to the candidate, and keep the follow-up offer concrete.

## Reason Framing (Role Need, Not Personal Criticism)

- **Skill/tech gap:** focus on specific hands-on depth required for this project.
- **Experience years:** acknowledge solid background while noting the seniority bar for this specific role.
- **Budget / salary:** state honestly that expectations exceed current role budget (or that project budget was revised).
- **English / location / visa / notice period:** state clearly and neutrally as a strict project/timeline requirement, not a reflection of skills.
- **Soft skills / team fit:** gentlest framing — moving forward with a profile closer to the specific team/process needs.
- **Requirements changed:** apologize explicitly since it is unrelated to the candidate.

## Ukrainian Mirror (when drafting in Ukrainian)

Follow the exact same 6-part structure and tone:
- Greeting: `"Вітаю, [Ім'я]!"` / `"Привіт, [Ім'я]!"` (+ `"Сподіваюсь, у вас все добре!"`)
- Thank-you: `"Дякую вам за час, який ви приділили співбесіді!"` / `"Щиро дякуємо за вашу зацікавленість..."`
- News: `"На жаль, ми вирішили не продовжувати процес далі по цій позиції."`
- Role-tied reason → Door open (`"Буду рада залишатися на зв'язку щодо майбутніх можливостей!"`) → Sign-off (`"Бажаю вам успіхів у пошуку! З повагою, {{recruiter.signature.uk}}"`).

## Output

Deliver the finished, copy-paste-ready message(s) with no unfilled placeholders and no meta-commentary or "Sources" block. If drafting for multiple candidates at once, label each message clearly by candidate name. Never send any message automatically.
