# Workshop Build Plan

## Summary
Build the full workshop kit in controlled phases for PM/UX/Eng pods of 3 using a Node sandbox app and mock Stripe usage-based invoicing. The workshop target is real PRs merged in sandbox and a completed Release Decision Gate.

This plan orchestrates execution of prompts in `workshop/docs/proposed_steps.md`. It remains sandbox-only and avoids production integrations.

## Hard Constraints
- Mock Stripe only.
- No real secrets, API keys, billing systems, auth systems, payment systems, or production integrations.
- No unrelated file edits.
- Keep artifacts rough and usable; optimize flow over polish.
- Where a phase is planning-oriented, do not implement app code in that phase.

## Inputs and Dependencies
- Source prompt set: `workshop/docs/proposed_steps.md`
- Existing workshop directory: `workshop/docs/`
- Optional dependency discovered during execution: minimal Node sandbox app (create only in designated implementation phase if missing)

## Execution Protocol
- Run prompts in order and keep mode as specified (`Edit` or `Review`).
- Use inspect-only first when goal clarity is low or risky scope appears.
- One bounded Jira story per pod during implementation.
- One story per PR.
- Merge is not release; exposure is controlled by fake feature flag/ramp in sandbox.
- If Spec Kit or CLI tooling fails, use documented manual fallback prompts and continue.

## Single-Session Timebox (Recommended)
- Total: 5.0 to 6.5 hours including breaks.
- Phase 0 (Baseline kit + readiness): 35 minutes
- Phase 1 (Problem -> Spec): 40 minutes
- Phase 1.5 (Clarify spec): 25 minutes
- Phase 2 (Technical plan): 35 minutes
- Phase 3 (Tasks -> Jira): 35 minutes
- Phase 4 (Implementation + PR): 90 minutes
- Phase 5 (PR review + revisions): 55 minutes
- Phase 6 (Release decision gate): 25 minutes
- Phase 7 (Retro + use-case update prep): 25 minutes
- Final kit review/checklist pass: 20 minutes

## Phase Sequence

### Phase 0: Baseline Workshop Kit Docs/Artifacts/Prompts
Run the base kit creation prompt from `proposed_steps.md` that creates:
- `docs/workshop/facilitator-guide.md`
- `docs/workshop/participant-guide.md`
- `docs/workshop/workshop-agenda.md`
- `docs/workshop/artifacts/spec-template.md`
- `docs/workshop/artifacts/jira-epic-template.md`
- `docs/workshop/artifacts/jira-story-template.md`
- `docs/workshop/artifacts/ux-handoff-template.md`
- `docs/workshop/artifacts/pr-review-checklist.md`
- `docs/workshop/prompts/spec-kit-prompts.md`
- `docs/workshop/prompts/claude-code-prompts.md`

Exit criteria:
- All files above exist with workshop-usable first drafts.
- Repo inspection output states whether a sandbox Node app already exists.
- If missing, a minimal proposed app structure is documented (not built yet in this phase).
- Each draft includes objective, inputs, outputs, and stop condition.

### Phase 1: Problem -> Spec
Create phase material:
- `docs/workshop/phases/01-problem-to-spec.md`

Requirements:
- Use `/speckit.specify`.
- Keep focus on what/why; avoid implementation details.
- Include facilitator steps, participant steps, timebox, and approval checklist.

Exit criteria:
- Spec v0.8 or v1.0 produced.
- Problem statement, outcomes, non-goals, user journeys, AC, edge cases, open questions captured.
- Open questions are explicit and scoped for clarification phase.

### Phase 1.5: Clarify Spec
Create phase material:
- `docs/workshop/phases/015-clarify-spec.md`

Requirements:
- Use `/speckit.clarify`.
- Resolve ambiguity on billing semantics, UX states, idempotency, rollout safety, supportability.

Exit criteria:
- Updated spec with ambiguities either resolved or explicitly deferred out of implementation scope.
- Stop condition defined if critical ambiguity remains.

### Phase 2: Technical Plan (Plan Only)
Create phase material:
- `docs/workshop/phases/02-technical-plan.md`

Requirements:
- Use `/speckit.plan`.
- Enforce plan-only behavior.
- Include API contracts, mock data model, test strategy, observability expectations, and risks.

Exit criteria:
- Technical plan approved for implementation.
- Boundaries and non-goals are explicit.
- No app code edits performed in this phase.

### Phase 3: Tasks -> Jira
Create phase material:
- `docs/workshop/phases/03-tasks-to-jira.md`

Requirements:
- Use `/speckit.tasks` and optional `/speckit.analyze`.
- Map tasks into one Jira Epic and 6-8 stories.
- Include DoR and AI-eligibility labels.

Exit criteria:
- Each story has AC, DoR, and clear owner pod.
- Each pod selects exactly one bounded story.

### Phase 4: Minimal Node Sandbox App + Story Implementation + PR
Create/update materials and app implementation artifacts:
- `docs/workshop/phases/04-implementation-and-pr.md`
- Minimal Node app (only if missing) and one bounded story implementation per pod

Required app capabilities:
- Accept mock usage events.
- Deduplicate usage events.
- Generate invoice preview from mock usage totals.
- Simulate mock Stripe invoice write.
- Expose fake feature flag behavior.
- Emit simple reconciliation logs.
- Include extendable tests.

Suggested routes:
- `POST /usage-events`
- `GET /invoice-preview/:accountId`
- `POST /mock-stripe/invoice-items`
- `GET /reconciliation/:accountId`

PR operating model:
- One story per PR.
- Reviewer is from a different pod.
- Required before merge: story link, AC traceability, tests run (or documented gap), scope check, mock-only compliance.

Exit criteria:
- App runs locally.
- Narrow test command succeeds or test gap explicitly documented.
- PR opened and linked to Jira story.
- README includes run/test instructions and workshop limitations.

### Phase 5: PR Review and Revisions
Create phase material:
- `docs/workshop/phases/05-pr-review-and-revisions.md`

Requirements:
- Cross-pod review with checklist and scoped Claude-assisted review prompt.
- Require one substantive review outcome per PR:
  - either at least one concrete change request addressed, or
  - explicit reviewer rationale that no changes are required.

Exit criteria:
- PR reviewed against scope, AC, tests, idempotency, error handling, feature flag behavior, logging/reconciliation, UX states.
- Revision evidence captured.
- PR approved and merged in sandbox repo.

### Phase 6: Fake Release Decision Gate
Create phase material:
- `docs/workshop/phases/06-release-decision-gate.md`

Requirements:
- Go/no-go checklist and decision record.
- Fake feature flag validation and mock rollout/rollback exercise.

Exit criteria:
- Release Decision Gate reached.
- Go/no-go decision recorded with rationale.
- Follow-up issues captured.

### Phase 7: Retro and Use-Case Update Prep
Create phase material:
- `docs/workshop/phases/07-retro-and-use-case-update.md`

Requirements:
- Collect real workshop evidence from each pod.
- Draft targeted update instructions for `use-cases/stripe-billing-usage-invoicing.html` (only relevant section markers).

Exit criteria:
- Retro findings documented.
- Real examples captured.
- Follow-up improvement list produced.

### Final Phase: Full Kit Review
Run the review prompt against `docs/workshop/*`, sandbox app files, and Stripe use-case page if referenced.

Review checks:
- Pods of 3 can run end-to-end.
- Spec Kit usage appears in correct phases.
- Claude Code prompts are scoped and safe.
- Jira/GitHub handoffs are clear.
- Mock Stripe-only and no production integration leakage.
- Path to merged PR + release decision gate is realistic.

Exit criteria:
- Output includes:
  - Gaps
  - High-risk workshop failure points
  - Recommended fixes
  - Final facilitator checklist

## Tooling Fallback Rule
If `/speckit.*` or Claude CLI commands are unavailable/failing:
- Use manual prompt templates in `docs/workshop/prompts/*` for that phase.
- Preserve the same phase output contract and stop conditions.
- Record the tooling failure and workaround in facilitator notes.

## Quality Gates
- Story and PR scope remain bounded to one story at a time.
- Acceptance criteria and Definition of Ready are present in Jira materials.
- Idempotency/deduplication expectations are explicit in implementation and review artifacts.
- Test expectations are explicit in implementation/review/release materials.
- Feature flag and reconciliation/log validation are explicit before release decision.
- Each phase artifact includes: objective, inputs, outputs, decision gate, stop condition.

## Definition of Done
- Full workshop document set from `proposed_steps.md` exists and is usable.
- Minimal Node sandbox app exists with tests and run instructions (or clearly documented pre-existing equivalent).
- Phase docs 01 through 07 are complete and internally consistent.
- Review pass completed with actionable gap/fix list.
- Final facilitator checklist is ready for workshop day.
