---
name: interview-followup
description: "Draft post-interview follow-ups (after HR screen or technical interview), feedback-delay updates, stakeholder nudges, or offer-stage messages in {{recruiter.name}}'s voice."
---

# Interview Follow-Ups & Process Updates

Draft warm, clear post-interview communications for {{company.name}} in {{recruiter.name}}'s voice (`references/communication-style.md`, `references/privacy.md`). Load `references/company.md` only when drafting offer-stage messages (benefits/PTO/contract terms) and `references/ats.md` when aligning next-stage notes.

Supported candidate languages: **{{languages.candidate}}**.

## Scenarios (infer from input or ask what's missing)
1. **Post-HR screen (moving forward):** Thank candidate for the call, confirm next step (technical/hiring-manager interview), share expected timeline and what to prepare.
2. **Post-technical / client interview:** Acknowledge effort, confirm feedback timeline, outline next stage (or ask for their availability / references if requested).
3. **Feedback delay / check-in:** Proactive, honest update when client or {{company.stakeholderTitle}} feedback is delayed — apologize briefly, give a realistic new check-in date (never ghost).
4. **Stakeholder nudge (internal → {{company.stakeholderTitle}}):** Concise, polite reminder requesting feedback on a candidate, noting candidate timeline / competing offers / risk of losing them.
5. **Offer / pre-offer alignment:** Warm summary of confirmed terms (role, start date, compensation, `{{company.contractType}}`, full benefits/PTO block from `references/company.md`) — never invent or round numbers.

## Required Inputs (ask only for missing facts — never invent timelines, feedback, or numbers)
- Recipient name, role title, scenario, and message language.
- Real next step, confirmed timeline/date, and any concrete detail from the interview (or offer terms for Scenario 5).

## Style & Guardrails
- Keep candidate messages to **60–130 words** (offer drafts may be structured with compact bullet points for clarity).
- Keep internal {{company.stakeholderTitle}} nudges to **3–5 lines** (candidate name, interview date, urgency/competing-offer signal, clear ask).
- Never promise a specific decision or outcome before it is confirmed.
- Never share internal-only recruiter/interviewer notes verbatim with a candidate.
{{#languages.hasUkrainian}}
- **Ukrainian:** mirror the same warm, natural structure (`"Вітаю, [Ім'я]!"` → подяка/апдейт → конкретний наступний крок і дата → `"Гарного дня! З повагою, {{recruiter.signature.uk}}"`).
{{/languages.hasUkrainian}}

## Output
Return ready-to-send message(s) (with a short subject line if email) and zero unfilled placeholders. Never send messages automatically.
