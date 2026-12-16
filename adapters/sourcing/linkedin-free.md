# Sourcing Channel: Regular LinkedIn People Search

## Search Capabilities & Limits

- Free / regular LinkedIn search handles only a few boolean operators reliably (typically **3–5 operators**). Keep queries short and clean.
- Use quotes for exact titles, `OR` for tight synonyms, and at most one `NOT`.
- Put **Location**, Current Company, Past Company, Industry, Profile Language, and Connections into LinkedIn's built-in **People filters** rather than inside the search string.
- Results are **10 per page**. Sourcing reads at most **{{sourcing.maxPagesPerQuery}} pages per query per cycle** (100 people on regular LinkedIn).
- Commercial search limits may apply on free accounts — if LinkedIn shows a monthly search limit or blur wall, stop immediately and tell {{recruiter.name}} (do not try to bypass it).

## Running & Verifying

- Run the query in LinkedIn People search (`https://www.linkedin.com/search/results/people/`) with the exact `--booleanSearch` string and `--location` filter(s) applied (plus any explicitly requested standard filters).
- Result cards already link directly to standard `https://www.linkedin.com/in/<slug>/` URLs (no Sales Navigator redirect needed).
- Collect name, headline, location, and normalized `/in/<slug>/` URL across result pages, waiting at least {{sourcing.pacingSeconds}} seconds between pages.
- Verify every candidate on their full `/in/<slug>/` profile (Experience, Skills, Certifications) — never trust headline or search snippets alone.
