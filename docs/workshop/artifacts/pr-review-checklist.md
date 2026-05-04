# PR Review Checklist

## Objective
Standardize cross-pod review for bounded workshop PRs.

## Inputs
- Jira story link
- PR diff
- Test output or gap note

## Outputs
- Approval decision and revision evidence

## Checklist
- Story link present and scope matches story only
- Acceptance criteria traceability shown
- Mock Stripe-only compliance confirmed
- No real secrets or production integrations
- Idempotency/deduplication behavior validated if relevant
- Error handling and edge paths reviewed
- Feature flag/ramp behavior verified (fake/sandbox)
- Reconciliation/logging expectations met
- Tests run, or explicit test gap documented with rationale

## Decision Gate
PR can merge only after review outcome is substantive (change requested and resolved, or explicit rationale for no changes).

## Stop Condition
Stop merge if scope is broad, constraints are violated, or test confidence is insufficient.
