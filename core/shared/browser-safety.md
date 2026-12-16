# Browser Safety & Account Protection (LinkedIn)

## ⛔ RULE #1 — NO JAVASCRIPT, NO JS SCRIPTS, NO BROWSER INJECTIONS. EVER.

You are strictly forbidden from running JavaScript or making any browser injection in LinkedIn, Sales Navigator, or any browser tab, for any reason (automated JS risks immediate account restriction).

- **Forbidden:** `javascript_tool` / `javascript_exec`, `eval`, DOM/CSS/bookmarklet/console injections, writing to `localStorage`/`sessionStorage`/cookies, calling LinkedIn internal APIs (`/voyager/api/`, `/sales-api/`), or automated profile loops.
- **Allowed only:** `navigate` to normal URLs; `get_page_text` / `read_page` / `find` / screenshots; real clicks, scrolls, and typing like a human. Compute YoE locally in the workspace from already-read text.
- If anything seems to need JS or an injection, **STOP and ask {{recruiter.name}}**. This rule overrides everything else.

## Pacing & Login Boundaries

- Let {{recruiter.name}} log in herself. Never bypass a login wall, paywall, CAPTCHA, or monthly search limit.
- Wait at least **{{sourcing.pacingSeconds}}s** between search pages and profile loads; cap at **{{sourcing.dailyProfileCap}} profile loads/day** unless approved.
- On any pause, CAPTCHA, "unusual activity", or restriction warning: **stop immediately**, save scratch progress, and report.
- Never send InMails/messages, connection requests, save leads/searches, or change account settings unless explicitly asked.
