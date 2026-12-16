# Candidate CRM Adapter: REST API ({{crm.label}})

Verified candidates are stored in the CRM through its REST API, not in tracker artifacts. Do NOT create, update, or publish tracker artifacts for candidates.

## Access & Security

- **Base URL:** `{{crm.baseUrl}}`
- **API key file:** `{{crm.tokenFile}}` (single line, no trailing newline)
- Pass the key in the `x-api-key` header on every call using plain shell `curl` (never from a browser tab, never to LinkedIn):
  ```bash
  curl -s -H "x-api-key: $(tr -d '\n' < {{crm.tokenFile}})" -H "content-type: application/json" {{crm.baseUrl}}/meta
  ```
- Never print the token in replies, logs, `curl -v`, `set -x`, files, or commits. Never invent or rotate it.
- If the token file is missing, unreadable, or the API returns `401`: STOP and tell {{recruiter.name}}.
- Send candidate data only to this API and nowhere else.

## Self-Describing Docs (Source of Truth)

- At the start of a sourcing run, check `GET /docs?format=json` (fields `version` and `hash`). If endpoints or schemas changed from what you expect, read `GET /docs` and follow `/docs` as the source of truth; mention any change briefly in the final summary.
- Call `GET /meta` before saving to read canonical `roles`, `stack`, and `labels` spellings — reuse them exactly rather than inventing new spellings.

## Deduplication, Saving & Verification

1. **Dedupe before verifying:** After collecting search results and before opening `/details/` pages, call `POST /candidates/check` with normalized `linkedin.com/in/<slug>` URLs and skip already-known candidates.
2. **Fields to fill per new candidate:**
   - `linkedinUrl`: standard `https://www.linkedin.com/in/<slug>/` (never `/sales/lead/` or query strings)
   - `fullName`
   - `headline`: clean LinkedIn headline only (never put screening notes here)
   - `location`: profile's own location
   - `role`: canonical spelling from `/meta`
   - `stack`: canonical names from `/meta`
   - `labels`: role/run label (e.g. `senior-backend-poland`; same role + location = same label)
   - `foundAt`: `YYYY-MM-DD`
   - `screeningNotes`: why they fit or nearly fit, YoE per tech (first-use span + sum of roles), evidence location, `full match` or `borderline`, and any gaps
3. **Never touch recruiter-owned fields:** Do not set or overwrite `connection`, `status`, `favorite`, or `recruiterNotes`.
4. **Batch save:** `POST /candidates/bulk` (up to 400 per request). Report any `rejected` entries with reasons.
5. **Run stats:** Optionally `POST /search-runs` with `label`, `searches`, `profilesFound`, `profilesChecked`, `newCandidates`.
6. **Read-back check:** Verify a sample via `GET /candidates/lookup?url=` or `GET /candidates?label=...` and confirm counts add up (`created + updated + rejected + skipped = processed`). Never delete or overwrite existing candidates.
