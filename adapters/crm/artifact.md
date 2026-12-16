# Candidate CRM Adapter: Private Role Artifact

Verified candidates are stored in one private artifact per role (titled for the role and location, e.g. `Senior Platform Engineer – Poland`).

## Structure & Rules

1. **Header & stats cards:** Title, subtitle (criteria label + what full match and borderline mean + search history of queries/filters used), and cumulative stats cards (`searches`, `found`, `profilesChecked`, `verified`).
2. **Table columns:** Permanent numeric `ID` (starting at 1), `Date Found` (`DD/MM/YYYY`), `Full Name`, `Title` (clean headline), `LinkedIn Profile` (standard `https://www.linkedin.com/in/<slug>/` only, never `/sales/lead/`), `Match` (`full` or `borderline`), `Evidence / Screening Notes`, `Connected` (leave blank), `Status` (leave blank).
3. **Strictly additive:** Re-read the live artifact right before writing so manual edits by {{recruiter.name}} are preserved. Never delete, edit, reorder, or renumber existing rows, and never reset cumulative stats.
4. **Deduplication:** Normalize existing LinkedIn URLs (lowercase, no query string, no trailing slash, no locale suffix) and skip already-present profiles before opening `/details/` pages, then dedupe once more before publishing.
5. **Privacy:** Keep the artifact private. Never change sharing settings. Do not include candidate phone numbers or personal emails.
6. **Read-back check:** After publishing, confirm stats match, `new rows = old + added`, IDs are contiguous, no duplicate URLs, no `/sales/lead/` links, and existing rows are untouched.
