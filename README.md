# recruitment-factory

A plugin & skill factory for IT recruiters and sourcers. Define your recruiter profile, company context, ATS, candidate CRM, and sourcing channels in one `config.json` — and generate ready-to-install plugins for **Claude Cowork / Claude Code**, **Antigravity**, and standalone **`.skill` archives**.

Zero npm dependencies. Node.js ≥ 18. MIT licensed.

## Install Directly as a Plugin (Marketplace / Ready-Made)

You don't need Node.js or a build step to use the default universal plugin:

- **Claude Code / Cowork Marketplace:** Add `myk-d/recruitment-factory` as a plugin marketplace (reads [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json)) and install **`recruitment-factory`**.
- **Antigravity:** Copy [`plugins/antigravity-recruitment-factory/`](plugins/antigravity-recruitment-factory/) into `~/.gemini/config/plugins/recruitment-factory/`.

Want a **company-specific plugin** pre-baked with your own ATS, CRM API, benefits, tone of voice, and regional baselines? Use the factory CLI below.

## Custom Company Builds (`rf build`)

From one profile directory (`config.json` + optional `docs/*.md`), `rf build` produces:

1. **`claude-plugin`** — folder with `.claude-plugin/plugin.json` + all 10 skills + a ready `<plugin-name>.plugin` ZIP bundle for Claude Cowork / Claude Code.
2. **`antigravity-plugin`** — folder with `plugin.json`, `rules/AGENTS.md` (always-on safety, role protocol, and communication style), and `skills/`, ready to install into `~/.gemini/config/plugins/<name>/`.
3. **`skill-zip`** — individual self-contained `.skill` ZIP archives (`dist/<profile>/skills/*.skill`) with embedded `references/`, `scripts/`, and `assets/`.

## Included Skills (End-to-End Recruiting Pipeline)

| Stage | Skill | What it does |
|---|---|---|
| 1. Intake | `role-analysis-hr-script` | JD → LinkedIn pitch (≤300 chars) + role analysis + candidate portrait + ≤6 review questions + 3-layer HR script (optional PDF/DOCX via `pandoc`) |
| 2. ICP | `candidate-icp-builder` | Weighted ICP matrix (must/nice/red flags), knockouts, stakeholder clarifying questions, and web market research for niche roles |
| 3. Strategy | `sourcing-strategy-generator` | 10+ step narrow-to-broad boolean query ladder for configured channels (regular LinkedIn, Sales Navigator, Google X-ray, GitHub) + copy-paste parameter blocks |
| 4a. LinkedIn | `linkedin-candidate-sourcing` | Single-role sourcing & `/in/` profile verification (works with **regular LinkedIn** or **Sales Navigator**), strict no-JS safety & pacing, saves to configured CRM |
| 4b. Multi-role | `linkedin-multisourcing` | Coordinator running one isolated agent per role with shared-account pacing and quality review |
| 4c. GitHub | `github-candidate-sourcing` | GitHub REST API search by stack, location, and recent activity → verified shortlist (public profile data only) |
| 5. Outreach | `candidate-outreach` | Personalized 1-to-1 first outreach (LinkedIn note/InMail/email) + 1–2 respectful follow-ups |
| 6. Screening | `sourcer-screening-card` | 3 modes: pre-call scoring card (CV + LinkedIn + answers vs. ICP), post-call update & fact-check + stakeholder summary, and multi-candidate comparison |
| 7. Follow-up | `interview-followup` | Post-HR/tech follow-ups, feedback-delay updates, stakeholder nudges, and offer-stage summaries |
| 8. Rejections | `candidate-rejection` | Stage-aware, tactful candidate rejection & status-update messages in the recruiter's voice |

## Adapters

- **ATS (`adapters/ats/`):** `peopleforce`, `greenhouse`, `lever`, `ashby`, `workable`, `generic`, `markdown`
- **Candidate CRM (`adapters/crm/`):** `rest-api`, `artifact`, `markdown`
- **Sourcing channels (`adapters/sourcing/`):** `linkedin-free`, `linkedin-salesnav`, `github`, `google-xray`

## Quick Start

```bash
# List available skills, adapters, examples, and targets
node bin/rf.mjs list

# Create your own profile from an example
node bin/rf.mjs init ./my-profile --from outsourcing-agency
# or: --from product-company

# Inspect what will be generated (including per-skill token budgets)
node bin/rf.mjs doctor ./my-profile

# Build all targets (claude-plugin + .plugin, antigravity-plugin, and .skill zips)
node bin/rf.mjs build ./my-profile

# Or build a specific target only
node bin/rf.mjs build ./my-profile --target claude-plugin

# Launch the local roles dashboard (auto-opens Profile & .plugin Builder if .rf/config.json is missing)
node bin/rf.mjs dashboard ./my-roles-folder --open

# Or open the visual Profile & .plugin Builder form directly
node bin/rf.mjs setup

# Rebuild the checked-in universal Marketplace plugins after editing core/
npm run build:marketplace
```

Full configuration reference: [docs/config.md](docs/config.md).

## Testing

```bash
npm test
```
