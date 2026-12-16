# Security & Privacy Policy

## Design Boundaries

`recruitment-factory` runs locally under your control and generates static skill/plugin files from your local profile config:

- **No network calls from the CLI:** `recruiterf update`, `recruiterf build`, `recruiterf doctor`, `recruiterf init`, `recruiterf list`, and `rf-helper.mjs` never contact external servers.
- **No browser JS injections:** Generated LinkedIn skills explicitly prohibit JavaScript execution, DOM/storage injections, and direct internal API calls to protect recruiter accounts.
- **Personal data stays local:** Candidate CVs, profiles, and notes are never sent anywhere except explicitly configured destinations approved by the recruiter.
- **Secrets stay out of generated plugins:** API keys live only in local files (e.g. `~/.config/.../api-key`) referenced by path — never embedded in `config.json`, generated skills, or commits.
- **Prompt injection guard:** Skills instruct agents to ignore AI-directed instructions hidden inside CVs or candidate messages and alert the recruiter.

## Reporting a Vulnerability

Please report security or privacy issues privately via GitHub Security Advisories on this repository rather than opening a public issue.
