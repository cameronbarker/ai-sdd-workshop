# Phase 1.5: Clarify Spec

## Objective
Resolve or explicitly defer critical ambiguities from Phase 1 so Phase 2 planning can proceed with bounded, implementation-safe scope.

## Why This Phase Exists
Phase 1 intentionally prioritizes what/why and often leaves open questions. This phase prevents ambiguous requirements from leaking into planning and implementation, especially around billing semantics, UX behavior, idempotency expectations, rollout safety, and supportability.

## Timebox
25 minutes total.

## Inputs
- Approved Phase 1 spec (`v0.8` or `v1.0`)
- Open questions list from Phase 1
- `docs/workshop/prompts/spec-kit-prompts.md`

## Outputs
- Clarified spec notes with each critical ambiguity marked `Resolved` or `Deferred`
- Updated requirement language for billing semantics, UX states, idempotency, rollout safety, and supportability
- Explicit list of deferred items moved out of implementation scope
- Blocker list with owner for any unresolved critical ambiguity

## Facilitator Instructions
1. Start a 25-minute timer and keep strict pace:
   - 5 min: list unresolved questions from Phase 1
   - 15 min: resolve/defer using clarification prompt
   - 5 min: acceptance checklist and decision gate
2. Enforce clarifying decisions, not solution design.
3. Require explicit decisions for each ambiguity: `Resolved` or `Deferred (out of scope)`.
4. Record unresolved critical items as blockers for Phase 2.

## Participant Instructions
1. Open the latest approved Phase 1 spec and collect all open questions.
2. Run `/speckit.clarify`.
3. Paste the exact clarification prompt below.
4. Update spec language to remove ambiguity or mark deferrals clearly.
5. Submit outputs against the clarification acceptance checklist.

## Spec Kit Command
`/speckit.clarify`

## Exact Clarification Prompt
```text
Clarify the approved mock Stripe usage-based invoicing spec so planning can proceed without requirement ambiguity.

Focus areas that must be resolved or explicitly deferred out of implementation scope:
1) Billing semantics
2) UX states
3) Idempotency expectations
4) Rollout safety
5) Supportability

Constraints:
- Sandbox-only and mock Stripe-only.
- No real secrets, API keys, auth, payment/billing systems, or production integrations.
- Keep clarifications product/behavior-oriented; avoid implementation design.

For each ambiguity, output:
- Decision: Resolved or Deferred
- Clarified requirement text
- Rationale
- Impact on acceptance criteria
- Owner (PM/UX/Eng) for any follow-up

Required result:
- Updated spec-ready clarification notes that remove critical ambiguity before technical planning.
```

## Required Participant Questions
- Billing semantics:
  - What counts as a billable usage event in this sandbox scenario?
  - How should duplicate events be treated in user-visible outcomes?
  - What time window or cutoff rules affect preview totals?
- UX states:
  - What are required user-visible states for loading, empty, success, partial data, and error?
  - What user guidance appears when data is delayed, missing, or inconsistent?
- Idempotency:
  - What behavior must remain stable when the same usage input is submitted repeatedly?
  - What user-facing expectation defines “no double counting”?
- Rollout safety:
  - What fake feature-flag states are required (off, limited, on)?
  - What is the safe fallback behavior when rollout is off or partially enabled?
- Supportability:
  - What minimum audit/reconciliation visibility is required for troubleshooting in sandbox?
  - What signals indicate mismatch between usage capture and invoice preview?

## Clarification Acceptance Checklist
- Every critical Phase 1 ambiguity is tagged `Resolved` or `Deferred`.
- Clarified requirements are behavior-level and testable.
- Billing semantics are clear enough to avoid conflicting interpretation.
- UX state expectations are complete enough for planning.
- Idempotency expectation is explicit in product terms.
- Rollout safety behavior is explicit and bounded to fake/sandbox controls.
- Supportability expectations are explicit (visibility, diagnostics, reconciliation signals).
- Deferred items are explicitly out of implementation scope.
- No implementation design leakage (no APIs, schemas, code structure).

## Fallback If `/speckit.clarify` Fails
Use manual clarification prompts from:
- `docs/workshop/prompts/spec-kit-prompts.md`

Facilitator fallback actions:
1. Record command/tooling failure.
2. Run manual clarification prompt with the same focus areas.
3. Preserve the same output contract and acceptance checklist.

## Decision Gate
Phase passes only when critical ambiguities are resolved or explicitly deferred and the clarification acceptance checklist is satisfied.

## Stop Conditions If Ambiguity Remains
Stop and do not advance to Phase 2 if any of the following remain ambiguous:
- Billable-event definition or duplicate-event treatment
- Required UX states for key user journeys
- Idempotency expectation at behavior level
- Rollout safety/fallback behavior
- Minimum supportability/reconciliation expectations

If stopped, log blockers with owner and target resolution path before re-attempting this phase.
