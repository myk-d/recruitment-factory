# Sourcing Channel: Regular LinkedIn People Search

## Search Capabilities & Limits

- Free / regular LinkedIn search handles only a few boolean operators reliably (typically **3–5 operators**). Keep queries short and clean.
- Use quotes for exact titles, `OR` for tight synonyms, and at most one `NOT`.
- Put **Location**, Current Company, Past Company, Industry, Profile Language, and Connections into LinkedIn's built-in **People filters** rather than inside the search string.
- Results are **10 per page**. Sourcing reads at most **{{sourcing.maxPagesPerQuery}} pages per query per cycle** (100 people on regular LinkedIn).
- Commercial search limits may apply on free accounts — if LinkedIn shows a monthly search limit or blur wall, stop immediately and tell {{recruiter.name}} (do not try to bypass it).

## Running & Verifying

- Run the query in LinkedIn People search (`https://www.linkedin.com/search/results/people/`) with the exact `--booleanSearch` string and `--location` filter(s) applied (plus any explicitly requested standard filters).
- **Localized UI:** LinkedIn UI labels follow the account's language (e.g. `Люди`, `Регіони`, `Досвід` in Ukrainian). Match filters by visible label/structure (or URL `geoUrn` / `keywords` params) rather than assuming English-only text; on filter pills, click the visible text label rather than hidden checkbox inputs.
- **Missing total count:** LinkedIn's current People search UI may omit the `"About X results"` header and show only pagination (`1–10` + `Next`). Record the pagination range (e.g. `100+ (10+ pages)`) when total count is absent.
- **URL normalization:** Result cards link directly to `/in/<slug>/`, but non-English accounts often append a 2-letter locale suffix (e.g. `/in/<slug>/uk/`). Always strip query strings and trailing `/[a-z]{2}/` locale segments to canonical `https://www.linkedin.com/in/<slug>/`.
- **Lazy-loaded Experience (no JS):** On profile pages, `Experience` often stays unloaded until you scroll through the middle of the page (around `Activity`); jumping straight to the footer can skip the trigger zone. Scroll incrementally with real scroll/hover actions — never JS.
- Collect name, headline, location, and normalized `/in/<slug>/` URL across result pages, waiting at least {{sourcing.pacingSeconds}} seconds between pages.
- Verify every candidate on their full `/in/<slug>/` profile (Experience, Skills, Certifications) — never trust headline or search snippets alone.
