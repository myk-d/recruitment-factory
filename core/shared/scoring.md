# Scoring & Evaluation Model

## Core Principle

{{#scoring.knockoutsOnlyReject}}
- **Only knockouts reject.** A missing or unconfirmed must-have is a signal to clarify on the HR call or technical interview, not an automatic rejection.
{{/scoring.knockoutsOnlyReject}}
- A candidate over budget is flagged and escalated to the {{company.stakeholderTitle}}, not silently rejected.
- Never invent requirements or change thresholds between candidates for the same role.

## Default 100-Point Scale

If the role's ICP matrix defines custom weights, use those and note the deviation. Otherwise use:

| Category | Default Weight | Scoring Rule |
|---|---|---|
| Must haves | {{scoring.weights.mustHave}}% | Equal share per must-have (`confirmed` = full, `partly` = half, `weak`/`not confirmed` = 0, `not yet checked` = 0 and marked open) |
| Nice to haves | {{scoring.weights.niceToHave}}% | Equal share per nice-to-have |
| Soft skills / stability / availability | {{scoring.weights.soft}}% | Split across stability & consistency, communication & ownership, and availability / notice period |

## Starting Thresholds

- **{{scoring.thresholds.strong}}+** — Strong profile (priority invite).
- **{{scoring.thresholds.call}}–79** — Call with targeted gap checks.
- **Below {{scoring.thresholds.call}}** — Decline or hold (verify knockouts first).

Always state that these thresholds are a starting guide to calibrate after the first 10–15 profiles, not an automated verdict.
