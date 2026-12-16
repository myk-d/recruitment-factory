# Contributing

Contributions are welcome — especially new ATS adapters (`adapters/ats/`), candidate CRM adapters (`adapters/crm/`), sourcing channel guides (`adapters/sourcing/`), and token-efficiency improvements.

## Guidelines

1. **Zero runtime dependencies:** Keep `bin/` and `core/scripts/` pure Node.js ≥ 18 ESM with no `node_modules`.
2. **No real personal or company data:** All examples and tests must use strictly fictional names, companies, and `example.com` URLs.
3. **Keep skills lean:** Run `node bin/recruiterf.mjs doctor examples/outsourcing-agency` and keep every `SKILL.md` under ~1,000 estimated tokens.
4. **Run tests before opening a PR:**
   ```bash
   npm test
   ```
