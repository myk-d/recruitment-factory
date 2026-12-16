# Candidate CRM Adapter: Local Markdown Shortlist

Verified candidates are saved to a local per-role shortlist file (e.g. `roles/<role-slug>/shortlist.md`).

## Rules

1. **Deduplication:** Read the existing shortlist file first; normalize LinkedIn/GitHub URLs (lowercase, no query string, no trailing slash) and skip candidates already listed.
2. **Strictly additive:** Append newly verified candidates with permanent numeric IDs (`highest + 1`), `Date Found` (`YYYY-MM-DD`), `Full Name`, `Headline / Stack`, `Profile URL` (standard `/in/<slug>/` or GitHub URL), `Match` (`full` / `borderline`), `Evidence`, and empty `Connected` / `Status` columns. Never overwrite existing rows or recruiter notes.
3. **Run log:** Append a short one-line run summary (`date | channel | query/filters | found | checked | added`) at the bottom of the file.
4. **Privacy:** Never store personal phone numbers or private emails extracted outside public profiles.
