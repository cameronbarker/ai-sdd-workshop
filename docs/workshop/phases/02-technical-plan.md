# Phase 2: Technical Plan (Plan Only)

## Objective
Produce an approved technical plan for the sandbox mock Stripe usage-invoicing feature without implementing application code.

## Plan-Only Guardrails
- Do not implement.
- Do not edit app code.
- Do not create routes, services, migrations, infra, or production integrations in this phase.

## Timebox
35 minutes total.

## Inputs
- Approved spec from Phase 1 and clarified decisions from Phase 1.5
- `workshop/docs/WORKSHOP_BUILD_PLAN.md`
- `workshop/docs/proposed_steps.md`
- `docs/workshop/prompts/spec-kit-prompts.md`

## Facilitator Instructions
1. Enforce plan-only mode before starting.
2. Run a 35-minute cadence:
   - 10 min: constraints and boundaries review
   - 15 min: contracts/model/tests/observability planning
   - 10 min: risks, non-goals, and approval check
3. Ensure participants define behavior-level boundaries before discussing components.
4. Reject implementation drift immediately.
5. Approve plan only if outputs meet checklist and no critical ambiguity remains.

## Participant Instructions
1. Review approved spec + clarification outcomes.
2. Run `/speckit.plan`.
3. Paste the exact plan prompt below.
4. Produce planning artifacts only.
5. Validate against acceptance checklist.

## Spec Kit Command
`/speckit.plan`

## Exact Plan Prompt (Node Sandbox App)
```text
Create a technical plan (plan-only, no implementation) for a Node sandbox app feature: mock Stripe usage-based invoicing.

Hard constraints:
- Mock Stripe only.
- No real secrets, API keys, auth, payment/billing systems, or production integrations.
- Keep scope bounded for one-story-per-pod execution in implementation phase.
- Do not produce code or file edits.

Required outputs:
1) Technical plan summary
2) Mock data model (entities, required fields, state assumptions)
3) API contracts (request/response behavior-level contracts only)
4) Test strategy (unit/integration scope, idempotency and edge-case coverage expectations)
5) Observability expectations (logs, reconciliation signals, failure visibility)
6) Feature-flag expectations (fake rollout states and fallback behavior)
7) Risk list and mitigations
8) Implementation boundaries and explicit non-goals

Quality bar:
- Planning detail is sufficient for bounded story implementation.
- No implementation details beyond contracts/models/strategy.
- Risks and test expectations are explicit and actionable.
```

## Required Engineering Constraints
- Maintain workshop hard constraints and sandbox-only scope.
- One bounded story per pod in later implementation phase.
- Preserve idempotency/deduplication expectations from clarified spec.
- No auth/payment/schema/infra expansion outside workshop scope.
- Keep planning artifacts specific enough for testable execution.

## Mock Stripe Boundaries
- Stripe behavior is simulated only.
- No external API calls, keys, or live billing data.
- Invoice writes are modeled as mock operations for workshop verification.
- Any Stripe-related assumptions must be marked as sandbox-only.

## Feature Flag Expectations
- Define fake states: `off`, `limited`, `on`.
- Define expected behavior per state at product level.
- Define safe fallback when feature is not enabled.

## Test Expectations
- Specify minimum test layers (unit and narrow integration).
- Include idempotency/deduplication behavior coverage.
- Include error/edge-case coverage expectations.
- Define criteria for documenting temporary test gaps.

## Observability Expectations
- Define required logging signals for usage ingestion, dedupe decisions, and invoice preview outcomes.
- Define reconciliation visibility requirements per account.
- Define failure/exception signals needed for workshop supportability checks.

## AI Stop Conditions
Stop and escalate if AI outputs include any of the following:
- Implementation code or file-edit instructions that exceed planning scope.
- Production integration suggestions or real-secret requirements.
- Ambiguous contracts that cannot support bounded story decomposition.
- Missing test or observability expectations.

## Success Outputs
- Technical plan
- Mock data model
- API contracts
- Test strategy
- Risk list
- Implementation boundaries and non-goals

## Plan Approval Checklist
- Plan-only guardrails were followed (no app code edits).
- Contracts are clear and consistent with spec + clarifications.
- Mock model is sufficient for scoped implementation.
- Test strategy explicitly covers idempotency and edge cases.
- Observability/reconciliation expectations are explicit.
- Feature-flag behavior and fallback are explicit.
- Risks are prioritized with mitigation notes.
- Boundaries and non-goals prevent scope creep.

## Fallback If `/speckit.plan` Fails
Use manual planning prompt from:
- `docs/workshop/prompts/spec-kit-prompts.md`

Facilitator fallback actions:
1. Record tooling failure and workaround.
2. Run manual planning prompt with the same output contract.
3. Preserve plan-only guardrails and acceptance criteria.

## Decision Gate
Phase passes only when the plan approval checklist is satisfied and plan outputs are sufficient for task decomposition in Phase 3.

## Stop Condition
Stop Phase 2 if critical ambiguity remains, if plan-only guardrails are violated, or if outputs are too vague to derive bounded Jira stories.
