# Configuration Reference (`config.json`)

Every field is optional and merged on top of [`core/defaults.json`](../core/defaults.json).

## Top-Level Sections

| Key | Description |
|---|---|
| `profileName` | Short slug used for default output directory (`dist/<profileName>`). |
| `recruiter` | `name`, `role`, `signature` (`{ en, uk }`), `markets` (array of target regions). |
| `company` | `name`, `type` (`"outsourcing"` or `"product"`), `stakeholderTitle` (defaults to `"Resource Manager"` for outsourcing, `"Hiring Manager"` for product), `contractType`, `hq`. |
| `ats` | `type` (`peopleforce`, `greenhouse`, `lever`, `ashby`, `workable`, `generic`, `markdown`), optional custom `label`. |
| `crm` | `type` (`rest-api`, `artifact`, `markdown`), optional `label`, plus `baseUrl` and `tokenFile` when `type` is `"rest-api"`. |
| `sourcing` | `channels` (array of `linkedin-free`, `linkedin-salesnav`, `github`, `google-xray`), `defaultLinkedinSource` (`"linkedin"` or `"salesnav"`), `maxPagesPerQuery` (default `10`), `dailyProfileCap` (`"80-100"`), `pacingSeconds` (`"8-10"`), `allowBrowserJs` (always `false`). |
| `languages` | `analysis`, `stakeholder`, `pitch`, `screening`, `candidate` (array of supported candidate languages). |
| `scoring` | `weights` (`{ mustHave, niceToHave, soft }`), `thresholds` (`{ strong, call }`), `knockoutsOnlyReject` (boolean). |
| `docs` | Optional relative paths to profile-specific markdown overrides: `company`, `recruiter`, `communicationStyle`, `techGlossary`. Any omitted key falls back to `core/shared/`. |
| `skills` | `enabled`: optional array of skill names to include (empty array = all skills in `core/manifest.json`). |
| `plugin` | `name` (lowercase kebab-case), `displayName`, `version`, `description`, `suggestedPrompts` (up to 3 starter prompts). |
| `output` | `dir` (output path), `targets` (array of `"claude-plugin"`, `"antigravity-plugin"`, `"skill-zip"`). |
