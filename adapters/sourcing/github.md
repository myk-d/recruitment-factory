# Sourcing Channel: GitHub

- Uses GitHub REST API (`gh api` if `gh` is available, otherwise `curl` to `https://api.github.com`).
- Unauthenticated rate limits are low (~10 search requests/minute): pace requests carefully and report immediately if a rate limit is hit.
- Three search angles:
  1. **Users search** (`GET /search/users`): `language:<lang> location:<city/country> repos:>5` — vary location spellings (e.g. Kyiv / Kiev / Ukraine).
  2. **Repository search** (`GET /search/repositories`): `topic:<topic> language:<lang> pushed:>YYYY-MM-DD` → inspect owners and top contributors.
  3. **Profile deep-check**: `GET /users/{login}` and `GET /users/{login}/repos?sort=pushed&per_page=30`.
- Privacy rule: use ONLY information publicly listed on the user's GitHub profile. Never mine email addresses from git commit history or metadata.
