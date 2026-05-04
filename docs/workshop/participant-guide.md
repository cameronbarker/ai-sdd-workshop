# Participant Guide

## Objective
Collaborate in pods of 3 to move from problem framing to one bounded implementation PR using a spec-driven workflow.

## Inputs
- Current phase guide in `docs/workshop/phases/*`
- Approved spec/plan artifacts from prior phases
- Assigned Jira story

## Outputs
- Phase-specific deliverables
- Clear handoff evidence (spec -> plan -> tasks -> PR -> release gate)

## Roles
- PM: leads scope and acceptance criteria.
- UX: defines user states, edge cases, and usability signals.
- Eng: defines technical feasibility, tests, and implementation boundaries.

## Working Rules
- Stay inside assigned phase and timebox.
- One bounded story per pod, one story per PR.
- Do not edit unrelated files.
- Mock Stripe only; no real credentials or production integrations.

## Decision Gate
Before phase completion, confirm outputs satisfy the phase checklist and unresolved questions are logged.

## Stop Condition
Pause and escalate to facilitator if ambiguity, blocked tooling, or scope creep prevents safe completion.
