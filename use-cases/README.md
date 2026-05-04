# Use Cases

## Examples
Easy (high success, low risk)

Clear inputs/outputs, minimal ambiguity, easy to test.

* CRUD admin panels (users, content, configs)
* Internal tools (dashboards, reporting UIs)
* API integrations (Stripe webhooks, Slack bots, CRM sync)
* Form flows (intake, onboarding, surveys)
* Test generation (unit + integration)
* Logging/observability additions
* Basic frontend from defined UX/screens
* Config + environment standardization
* Dependency upgrades / lint fixes

⸻

Medium (works if scoped tightly)

Some logic or edge cases, but still spec-able and testable.

* Multi-step workflows (approvals, routing, triage systems)
* Search/filter features (non-ML, rule-based)
* Role-based access (within existing auth system)
* Data transformations / pipelines (well-defined schemas)
* Background jobs (queues, retries, notifications)
* Feature flags + rollout logic
* Moderate UI components (tables with sorting, pagination)
* Refactors with clear before/after behavior

⸻

Hard (high risk, needs strong humans)

Ambiguity, hidden complexity, or hard-to-spec behavior.

* Complex business logic (pricing engines, eligibility rules)
* ML/AI features (ranking, recommendations, deduplication)
* Performance-critical systems
* Cross-service architecture changes
* Data model redesigns
* Stateful real-time systems (collab editing, websockets at scale)
* Security-sensitive flows (permissions edge cases)
* Large legacy refactors with weak tests
## Implemented Pages

- Stripe Billing API integration (usage-based invoicing, full iterative lifecycle page): `use-cases/stripe-billing-usage-invoicing.html`
