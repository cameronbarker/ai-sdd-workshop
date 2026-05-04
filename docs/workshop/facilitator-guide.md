# Facilitator Guide

## Objective
Run a single-session, spec-driven sandbox workshop where pods of 3 (PM, UX, Eng) deliver one bounded story per pod and reach a release decision gate.

## Inputs
- `workshop/docs/WORKSHOP_BUILD_PLAN.md`
- `workshop/docs/proposed_steps.md`
- Templates in `docs/workshop/artifacts/*`
- Prompts in `docs/workshop/prompts/*`

## Outputs
- Completed phase artifacts in `docs/workshop/phases/*`
- One Jira epic and 6-8 stories
- One bounded implementation story per pod with PR evidence
- Release decision record and retro notes

## Session Flow
- Enforce phase order from the build plan.
- Enforce mock-only boundaries (no real Stripe, secrets, auth, or production systems).
- Keep teams on timeboxes; optimize for end-to-end flow over polish.
- Require explicit phase exit checks before moving on.
- When referencing `use-cases/stripe-billing-usage-invoicing.html`, treat it as a pattern reference only; workshop execution must remain sandbox-only and mock-only.

## Decision Gate
Move to next phase only when all current phase exit criteria are marked pass, or blocker + owner + workaround are explicitly recorded.

## Tooling Fallback
If `/speckit.*` or CLI commands fail, switch to manual prompts in `docs/workshop/prompts/` and continue with the same output contract.

## Stop Condition
Stop the workshop if constraints are violated, scope drifts beyond one-story PRs, or critical ambiguity blocks safe implementation.
