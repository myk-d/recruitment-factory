# recruitment-factory

A plugin & skill factory for IT recruiters and sourcers. Define your recruiter profile, company context, ATS, candidate CRM, and sourcing channels in one `config.json` — and generate ready-to-install plugins for **Claude Cowork / Claude Code**, **Antigravity**, and standalone **`.skill` archives**.

Zero npm dependencies. Node.js ≥ 18. MIT licensed.

## Install in 1 Minute (No Terminal Needed)

See [INSTALL.md](INSTALL.md) for full step-by-step & agent-guided instructions. In short:

1. **Browser Plugin Builder (recommended for recruiters):** Open **https://myk-d.github.io/recruitment-factory/**, fill in your name, company, ATS, and LinkedIn/Sales Navigator preferences once, and click **Download `.plugin`**. Drop the file into Claude Cowork / Desktop.
   - **100% private:** all rendering and ZIP packaging runs locally in your browser; nothing is sent to any server.
   - **1-click updates:** your form stays saved in your browser (`localStorage`); when a new version ships, reopen the page and click **Download Updated `.plugin`** in the top banner.
2. **Claude Code / Cowork Marketplace (universal plugin):** Add `myk-d/recruitment-factory` as a plugin marketplace (reads [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json)) and install **`recruitment-factory`**.
3. **Antigravity:** Copy [`plugins/antigravity-recruitment-factory/`](plugins/antigravity-recruitment-factory/) into `~/.gemini/config/plugins/recruitment-factory/` (or download the Antigravity `.zip` from the Browser Plugin Builder).

Want a **company-specific plugin** pre-baked with your own ATS, CRM API, benefits, tone of voice, and regional baselines? Use the `recruiterf` CLI below.

## Custom Company Builds (`recruiterf update`)

From one profile directory (`config.json` + optional `docs/*.md`), `recruiterf update` (or `recruiterf build`) produces:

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
# Install the `recruiterf` command globally (once per machine)
npm link

# List available skills, adapters, examples, and targets
recruiterf list

# Open the visual Profile & .plugin Builder in your browser (writes .rf/config.json)
recruiterf setup

# Or initialize a profile from an example
recruiterf init ./my-profile --from outsourcing-agency
# or: --from product-company

# Inspect what will be generated (including per-skill token budgets)
recruiterf doctor ./my-profile

# Update / regenerate all targets (and auto-sync installed Antigravity plugin)
recruiterf update ./my-profile
# First time installing into ~/.gemini/config/plugins/<name>/:
recruiterf update ./my-profile --install

# Launch the local roles dashboard (auto-opens Profile & .plugin Builder if .rf/config.json is missing)
recruiterf dashboard ./my-roles-folder --open

# Rebuild the checked-in universal Marketplace plugins after editing core/
npm run build:marketplace
```

Full configuration reference: [docs/config.md](docs/config.md).

## Testing

```bash
npm test
```
