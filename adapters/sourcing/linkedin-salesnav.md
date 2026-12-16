# Sourcing Channel: LinkedIn Sales Navigator

## Search Capabilities & Limits

- Supports boolean operators (`AND`, `OR`, `NOT`, quotes, parentheses) in the Lead search **Keywords** box and in Current/Past Job Title filters, though Keywords has a length limit.
- Better to put structured criteria in **Lead filters** rather than stuffing them into the boolean string: Geography, Current/Past job title, Years of experience (`<1`, `1-2`, `3-5`, `6-10`, `>10`), Seniority level, Function, Current/Past company (Include/Exclude), Company headcount, Industry, Connection (`1st`, `2nd`, `Group`, `3rd+`), Years in company/position, Posted on LinkedIn, Changed jobs.
- Do NOT suggest LinkedIn Recruiter-only features (Spotlights, Open to Work filter, Recruiter projects).
- Results are **25 per page** (up to 100 pages / 2,500 results). Sourcing reads at most **{{sourcing.maxPagesPerQuery}} pages per query per cycle** (250 leads on Sales Navigator).

## Shorthand for `--filters`

`title` (Current job title), `past title` (Past job title), `yoe` (Years of experience), `seniority`, `function`, `company` / `past company` (prefix `exclude` to exclude), `headcount`, `industry`, `connection`, `years in company`, `years in position`, `posted`, `changed jobs`. Geography comes from `--location`, not `--filters`.

## URL Filter Encoding & Lazy-Load Handling

- Direct search URL format:
  `https://www.linkedin.com/sales/search/people?query=(keywords%3A<encoded>%2Cfilters%3AList((type%3AREGION%2Cvalues%3AList((id%3A<geoId>%2Ctext%3A<Place>%2CselectionType%3AINCLUDED)))))`
- Inside filter values and keywords with parentheses, spaces, quotes, and parentheses must be **double-encoded** (`%2520`, `%2522`, `%2528`, `%2529`); single-encoded parentheses break the page.
- Common `YEARS_OF_EXPERIENCE` IDs: `1` (<1), `2` (1-2), `3` (3-5), `4` (6-10), `5` (>10). Use `selectionType:EXCLUDED` for exclusions. For unknown geo/filter IDs, apply once in the UI and copy from the URL — never guess IDs.
- After loading, open the filters panel and verify every requested filter and exact boolean took effect.
- **Lazy loading:** Result cards stay grey until scrolled into view in a visible window. Scroll using real mouse/scroll actions (never JS!). If cards stay grey, ask {{recruiter.name}} to bring the browser window to the front.
- **Lead-to-profile redirect:** Collect `/sales/lead/<memberId>,...` from cards, then open `https://www.linkedin.com/in/<memberId>/` so LinkedIn redirects to the standard `/in/<slug>/` profile for full Skills/Experience/Certifications verification. Never store `/sales/lead/` URLs.
- **Account hygiene:** Never click "Save" to lead/account lists, "Save search", "Share search", "Pin filters", InMail, or connection requests unless explicitly asked.
