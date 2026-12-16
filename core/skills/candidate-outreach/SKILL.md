---
name: candidate-outreach
description: "Draft a personalized 1-to-1 first outreach message (LinkedIn connection note, InMail, email, or GitHub-sourced intro) plus 1–2 respectful follow-ups in {{recruiter.name}}'s voice."
---

# Candidate Outreach & Follow-Up Sequence

Draft personalized 1-to-1 outreach for {{company.name}} in {{recruiter.name}}'s natural voice (`references/communication-style.md`, `references/privacy.md`). Never write spammy bulk templates or fabricated compliments.

## Inputs (ask only for what's missing; reuse Role Analysis / ICP per `references/role-protocol.md`)
- Candidate profile snippet (LinkedIn, GitHub, or CV) — at least name + 1 real concrete detail (project, stack, OSS repo, domain).
- Role title, standout hook (tech/product/impact), and `[role link]` (if sharing a link).
- Channel: `linkedin-note` (hard 300-char limit), `linkedin-message` / `inmail`, or `email`.
- Language (from `{{languages.candidate}}`; default {{languages.pitch}} if international).
- Optional: confirmed salary range / remote policy (mention compensation **only** if confirmed).

## Rules
- **Personalization must be real:** Reference 1–2 genuine specifics from the candidate's actual work (a project, migration, OSS repo, domain) — never generic flattery (`"I was blown away by your impressive profile"`).
- **Length limits:**
  - `linkedin-note`: hard **300-char cap** (~220–250 chars with `[role link]`).{{#plugin.includeScripts}} Verify with `node scripts/rf-helper.mjs pitch-check "<text>"` when shell is available.{{/plugin.includeScripts}}
  - `linkedin-message` / `inmail`: **60–110 words**, 2 short paragraphs max.
  - `email`: concise subject line (5–8 words, no clickbait) + **80–130 words** body.
- **Structure:** Warm greeting → 1 specific personal hook → 1-line role + `{{company.name}}` value prop → low-pressure CTA (e.g. `"Open to a quick chat or happy to share details?"`).
- **No bulk/fake urgency:** Never say `"urgent"`, `"limited spots"`, or promise interviews prematurely. No emojis in cold outreach unless {{recruiter.name}} explicitly asks.

## Follow-Up Sequence (only when requested or for email/InMail)
Provide **at most 2 short follow-ups** (spaced ~4–5 business days apart):
1. **Follow-up 1 (30–50 words):** Gentle bump adding one new helpful detail (e.g., team setup, tech challenge, or format `{{company.contractType}}`).
2. **Follow-up 2 (25–40 words, final):** Respectful close-the-loop note leaving the door open (`"Totally understand if the timing isn't right — happy to stay connected for the future."`).

## Output
Return ready-to-send message(s) labeled by channel/step, with zero meta-commentary and zero unconfirmed claims. Never send messages automatically.
