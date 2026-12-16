# Changelog

## 0.2.0 — 2026-12-16

- **Token optimization across all 8 skills:** Split `safety.md` into `privacy.md` (all skills) and `browser-safety.md` (LinkedIn skills only); tightened every `SKILL.md` to <1,000 tokens with progressive disclosure; compact always-on `rules/AGENTS.md` for Antigravity plugins.
- **Conditional adapter & language bundling:** `sourcing:linkedin` only bundles `sourcing-linkedin-salesnav.md` when Sales Navigator is enabled; `candidate-rejection` omits the Ukrainian mirror when Ukrainian is not in `languages.candidate`.
- **Deterministic helper (`core/scripts/rf-helper.mjs`):** `pitch-check` (LinkedIn 300-char cap), `dedupe` (URL normalization & `/sales/lead/` guard), and `tenure` (exact months, avg tenure, 3y/5y moves, and multi-month overlaps).
- **Token budget auditing in `rf doctor`:** Reports per-skill `SKILL.md` + `references/` token estimates and warns when any `SKILL.md` exceeds 1,000 tokens.
- **Open-source essentials:** Added `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, and GitHub Actions CI (`Node 18 / 20 / 22`).

## 0.1.0 — 2026-12-16

- Initial MVP: zero-dependency `rf` CLI and PKZIP builder (`bin/zip.mjs`); 8 recruiting & sourcing skills; 7 ATS adapters, 3 CRM adapters, 4 sourcing channels; multi-target generation (`claude-plugin` + `.plugin`, `antigravity-plugin`, `skill-zip`); fictional examples and smoke tests.
