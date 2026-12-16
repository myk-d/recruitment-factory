# Candidate Storage: Interactive Role Artifact (`index.html` + `candidates.jsonl`)

Every sourcing run **always** produces or updates one private interactive artifact per role (titled `<Role> — <Location>`).

## Structure (2 files)

1. **`candidates.jsonl`** — one JSON object per line (strictly additive):
   ```json
   {"id":"<slug>","name":"...","url":"https://www.linkedin.com/in/<slug>/","headline":"...","loc":"...","stack":["node","typescript","aws"],"cls":"MATCH","notes":"...","status":"","fav":null,"found":"YYYY-MM-DD","rec":null}
   ```
   - `cls`: `"MATCH"` (full match), `"BORDERLINE"`, or `"—"` (unrated).
   - `found`: date the candidate was first added (`YYYY-MM-DD`). **Never overwrite an existing candidate's `found` date** on later runs!
   - `status`, `fav`, `rec`: recruiter-owned fields — leave empty/null on creation and **never overwrite** on updates.
2. **`index.html`** — lightweight light/dark interactive viewer reading `candidates.jsonl` with:
   - Role header, role label, and last updated date.
   - Stats cards (`Total`, `MATCH`, `BORDERLINE`, `Unrated`).
   - Class filter chips, search box (name/headline/location/stack/notes), sort (`Newest first` by `found` date, `By name`, `By class`), and `favorites only`.
   - Clickable rows expanding full screening `notes`, recruiter `rec` notes, and direct canonical profile link.

## Creating or Updating an Artifact

{{#plugin.includeScripts}}
- **When shell is available:** run `node scripts/rf-helper.mjs artifact <artifact-dir> --title "<Role — Location>" --label "<role-slug>" --add <new-candidates.json>`. It automatically reads any existing `candidates.jsonl`, deduplicates by normalized URL/slug (rejecting `/sales/lead/` links), appends ONLY new candidates with today's `found` date, preserves all existing rows/dates/recruiter fields, and refreshes `index.html`.
{{/plugin.includeScripts}}
- **Creating / updating directly as an artifact:** check whether an artifact already exists for this role; if yes, **update it additively** (keep every existing row and its original `found` date untouched, append new candidates with today's `found: YYYY-MM-DD`, update stats cards and updated date).
- **Privacy:** Keep artifacts private; never change sharing; never include phone numbers or personal email addresses.
