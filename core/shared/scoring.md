# Scoring Model

{{#scoring.knockoutsOnlyReject}}
- **Only knockouts reject.** Missing/unconfirmed must-haves are clarification signals, not auto-rejections.
{{/scoring.knockoutsOnlyReject}}
- Over-budget candidates are flagged for the {{company.stakeholderTitle}}, not silently rejected. Never shift thresholds between candidates.

## Default 100-Point Scale (override if ICP sets custom weights)

| Category | Weight | Rule |
|---|---|---|
| Must haves | {{scoring.weights.mustHave}}% | Equal share (`confirmed`=100%, `partly`=50%, `weak`/unconfirmed=0%, `not yet checked`=0% + marked open) |
| Nice to haves | {{scoring.weights.niceToHave}}% | Equal share |
| Soft / stability / availability | {{scoring.weights.soft}}% | Split across stability/consistency, communication/ownership, notice period |

**Starting thresholds (indicative; calibrate after 10–15 profiles):** `{{scoring.thresholds.strong}}+` strong invite · `{{scoring.thresholds.call}}–79` call with gap checks · `<{{scoring.thresholds.call}}` decline/hold.
