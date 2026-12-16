---
name: candidate-rejection
description: "Draft warm, tactful candidate rejection or status-update messages (CV, HR, Tech, Final, offer lost, or role paused/cancelled) in {{recruiter.name}}'s voice."
---

# Candidate Rejection & Status-Update Messages

Draft candidate rejections and status updates for {{company.name}} in {{recruiter.name}}'s voice (`references/communication-style.md`, `references/privacy.md`). Supported languages: **{{languages.candidate}}**.

## Required Inputs (ask only for what's missing)
1. Candidate's first name & role title.
2. Stage: `CV/application`, `HR call`, `technical interview`, `final/client interview`, `offer lost`, or `role paused/cancelled/closed`.
3. **Real rejection reason** (skill gap, YoE, budget, English, location/visa, notice period, soft skills, changed requirements, internal/client pause) — **never invent reasons or interview details**.
4. Language (confirm if unclear) + optional genuine positive feedback to weave in.

## 6-Part Structure (mix & rotate; 1–2 short paragraphs, ~80–150 words)
1. **Greeting:** `"Hi [Name]!"` / `"Hello [Name]!"` (+ optional short human opener).
2. **Specific thank-you:** thank them for something concrete and recent (never skip).
3. **Clear news (once, no hedging):** `"Unfortunately, after careful consideration, we've decided not to move forward with your candidacy for this role at this stage."`
4. **Role-tied reason (+ optional positive):** tie strictly to this role's current requirements, never to general competence.
5. **Door open:** warmly keep future opportunities open where appropriate.
6. **Warm sign-off:** `"Wishing you all the best in your job search!"` + regards + `{{recruiter.signature.en}}`{{#languages.hasUkrainian}} (or `{{recruiter.signature.uk}}` for Ukrainian){{/languages.hasUkrainian}}.

**Formatting:** No bullets, no headers, no corporate boilerplate (`"Dear Sir/Madam"`, `"We regret to inform you"`), and **no emojis**.

## Stage & Reason Calibration
- **CV:** warm, concise; no live contact yet. **HR call:** reference the conversation. **Tech:** acknowledge effort + weave in any real positive detail. **Final / offer lost:** warmest, emphasize close call / specific project fit. **Paused/cancelled:** lead with update, apologize, state it's internal/client-driven, keep follow-up concrete.
- **Soft skills:** gentlest phrasing (closer match for specific team/process). **Changed requirements:** apologize explicitly. **Budget/location/notice:** neutral project constraint, not a reflection of skills.
{{#languages.hasUkrainian}}

## Ukrainian Mirror
Same 6 parts: `"Вітаю, [Ім'я]!"` / `"Привіт, [Ім'я]!"` → concrete thank-you → `"На жаль, ми вирішили не продовжувати процес далі по цій позиції."` → role-tied reason → `"Буду рада залишатися на зв'язку щодо майбутніх можливостей!"` → `"Бажаю вам успіхів у пошуку! З повагою, {{recruiter.signature.uk}}"`.
{{/languages.hasUkrainian}}

## Output
Return ready-to-send message(s) with zero unfilled placeholders and no meta-commentary. Label each candidate separately when drafting multiple. Never send automatically.
