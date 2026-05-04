# Phase 1: Problem -> Spec

## Objective
Produce a spec v0.8-v1.0 for mock Stripe Billing usage-based invoicing that defines what and why, without implementation details.

## Timebox
40 minutes total.

## Inputs
- `workshop/docs/WORKSHOP_BUILD_PLAN.md`
- `workshop/docs/proposed_steps.md`
- `docs/workshop/artifacts/spec-template.md`
- `docs/workshop/prompts/spec-kit-prompts.md`

## Facilitator Instructions
1. Confirm workshop constraints before starting:
   - Mock Stripe only.
   - No real secrets, API keys, billing systems, auth systems, payment systems, or production integrations.
2. Confirm pod roles:
   - PM leads discussion and scope boundaries.
   - UX contributes user journeys, UX states, and edge cases.
   - Eng contributes feasibility constraints at a requirements level only.
3. Start timer for 40 minutes and enforce cadence:
   - 10 min: problem framing
   - 15 min: outcomes, non-goals, journeys
   - 10 min: AC, edge cases, open questions
   - 5 min: approval check
4. Have pods run `/speckit.specify` with the participant prompt below.
5. Enforce what/why-only behavior; stop implementation discussion.
6. Run the approval checklist. If checklist fails, capture blockers and route unresolved items to Phase 1.5.

## Participant Instructions
1. Read the starting product brief below.
2. Run `/speckit.specify`.
3. Paste the exact participant prompt below.
4. Produce spec v0.8-v1.0 with required outputs.
5. Keep focus on user/problem/value and boundaries; do not write technical plan or code tasks.
6. Submit spec for facilitator approval using the checklist.

## Pod Roles
- PM: owns problem statement, outcomes, non-goals, and AC clarity.
- UX: owns journeys, user states, and edge-case user impact.
- Eng: challenges ambiguity and validates testable requirement language (no solution design).

## Starting Product Brief
Our sandbox product tracks account usage events and prepares draft invoice outcomes for internal review. Teams currently cannot reliably preview usage-based invoices before simulated billing runs, and duplicate usage events can distort expected totals. We need a clear product spec for a mock Stripe usage-based invoicing workflow so pods can implement one bounded story each in a later phase. This is a workshop simulation only: mock data, mock Stripe writes, fake rollout controls, and no production dependencies.

## Spec Kit Command
`/speckit.specify`

## Exact Participant Paste Prompt
```text
Create a product spec (v0.8-v1.0) for a sandbox-only feature: mock Stripe Billing usage-based invoicing.

Focus strictly on WHAT and WHY. Do not include implementation details, architecture, API design, database schemas, or coding tasks.

Context:
- Users need confidence in usage-to-invoice outcomes before simulated billing operations.
- Duplicate usage events can cause incorrect totals and trust issues.
- This workshop uses mock Stripe behavior only.

Hard constraints:
- No real secrets, API keys, auth systems, billing/payment systems, or production integrations.
- Keep scope bounded for one-story-per-pod execution later.

Output sections required:
1) Problem statement
2) Desired outcomes
3) Non-goals
4) Primary user journeys
5) Acceptance criteria (testable, product-level)
6) Edge cases
7) Open questions
8) Assumptions

Quality bar:
- Requirements are clear enough to evaluate in planning.
- Ambiguities are explicit (not hidden) and scoped for clarification.
- Language is product-oriented and implementation-agnostic.
```

## Expected Outputs
- Spec version `v0.8` or `v1.0`
- Problem statement
- Outcomes
- Non-goals
- User journeys
- Acceptance criteria
- Edge cases
- Open questions
- Assumptions

## Spec Approval Checklist
- Problem statement is specific and user-impact oriented.
- Outcomes are measurable or observable.
- Non-goals prevent scope creep.
- User journeys include happy path and meaningful failure/exception paths.
- Acceptance criteria are testable at behavior level.
- Edge cases are explicit (including duplicate events and missing data scenarios).
- Open questions are documented and suitable for Phase 1.5 clarification.
- No implementation detail leakage (APIs, schemas, code structure, tools, vendors beyond mock Stripe context).
- Constraints (mock-only, no real secrets/integrations) are preserved.

## Common Failure Modes
- Jumping into technical design or route/database discussion.
- Writing vague outcomes that cannot be validated.
- Missing non-goals, causing broad downstream scope.
- Hiding uncertainty instead of listing open questions.
- Conflating UX behavior requirements with engineering implementation choices.

## Fallback If `/speckit.specify` Fails
Use the manual specify fallback prompt in:
- `docs/workshop/prompts/spec-kit-prompts.md`

Facilitator action:
1. Record tooling failure in notes.
2. Run manual prompt flow with same output contract.
3. Continue phase without changing success criteria.

## Decision Gate
Phase passes only if a spec v0.8-v1.0 exists and the approval checklist is satisfied, with unresolved ambiguity explicitly queued for Phase 1.5.

## Stop Condition
Stop Phase 1 when either:
- Approved spec v0.8-v1.0 is produced with scoped open questions, or
- Critical ambiguity prevents approval; log blockers and move to Phase 1.5 with explicit unresolved items.
