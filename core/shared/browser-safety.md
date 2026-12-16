# Browser Safety & Account Protection (LinkedIn)

## ⛔ RULE #1 — NO JS, NO JS SCRIPTS, NO JSON PAYLOADS, NO BROWSER INJECTIONS. EVER.

You are strictly forbidden from running JavaScript or JS scripts, and from inserting or injecting JS, JSON payloads, or any other code/data into LinkedIn, Sales Navigator, or any browser tab — across this skill and every other skill, for any reason.

- **Forbidden:** `javascript_tool` / `javascript_exec`, dynamic code execution, JS or JSON injections, DOM/CSS/bookmarklet/console injections, writing to `localStorage`/`sessionStorage`/cookies, calling LinkedIn internal APIs (`/voyager/api/`, `/sales-api/`), or automated profile loops.
- **Allowed only:** `navigate` to normal URLs; `get_page_text` / `read_page` / `find` / screenshots; real clicks, scrolls, and typing like a human. Compute YoE locally in the workspace from already-read text.
- If anything seems to need JS or JSON injection, **STOP and ask {{recruiter.name}}**. This rule overrides everything else.

## Pacing & Login Boundaries

- Let {{recruiter.name}} log in directly. Never bypass a login wall, paywall, CAPTCHA, or monthly search limit.
- Wait at least **{{sourcing.pacingSeconds}}s** between search pages and profile loads; cap at **{{sourcing.dailyProfileCap}} profile loads/day** unless approved.
- On any pause, CAPTCHA, "unusual activity", or restriction warning: **stop immediately**, save scratch progress, and report.
- Never send InMails/messages, connection requests, save leads/searches, or change account settings unless explicitly asked.
