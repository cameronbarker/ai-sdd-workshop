# Phase 3: Tasks -> Jira

## Objective
Convert approved spec and technical plan outputs into one Jira Epic and 6-8 bounded Jira Stories ready for pod assignment.

## Timebox
35 minutes total.

## Inputs
- Approved spec (Phase 1 + 1.5 clarifications)
- Approved technical plan (Phase 2)
- Generated `tasks.md` from Spec Kit (or manual equivalent)
- `docs/workshop/artifacts/jira-epic-template.md`
- `docs/workshop/artifacts/jira-story-template.md`

## Commands
- Primary: `/speckit.tasks`
- Optional analysis support: `/speckit.analyze`

## Facilitator Instructions
1. Start 35-minute timer:
   - 10 min: generate/review tasks
   - 15 min: map to Jira epic + stories
   - 10 min: quality checks and pod assignment
2. Enforce bounded scope and workshop constraints (mock-only, no production integration).
3. Reject stories that are too broad for one PR or that cross forbidden areas.
4. Ensure each story has owner pod, AC, and DoR before phase completion.

## Participant Instructions
1. Run `/speckit.tasks` using approved spec + plan inputs.
2. If needed, run `/speckit.analyze` to identify dependency or ambiguity risks.
3. Use the exact mapping workflow below to transform `tasks.md` into Jira artifacts.
4. Create one Jira Epic and 6-8 Jira Stories using repository templates.
5. Assign each pod exactly one bounded story for implementation phase.

## Exact Workflow: Map `tasks.md` Into Jira
1. Parse `tasks.md` into candidate work items grouped by user-value outcome.
2. Open and populate the epic using:
   - `docs/workshop/artifacts/jira-epic-template.md`
3. For each candidate item, create a draft story using:
   - `docs/workshop/artifacts/jira-story-template.md`
4. Apply story quality filters:
   - single user-visible value
   - implementable in one PR
   - no prohibited scope (real Stripe, auth, production integration, schema/infra expansion)
5. Add acceptance criteria for each story, mapped back to spec requirements.
6. Complete Definition of Ready for each story.
7. Assign AI eligibility label for each story:
   - `AI OK`
   - `Inspect-only first`
   - `Human-gated`
8. Assign clear owner pod for each story.
9. Select exactly one bounded story per pod for Phase 4 implementation.
10. Validate counts and completeness (1 epic, 6-8 stories, each with AC + DoR + owner pod).

## Definition of Ready (DoR) Checklist
- Story scope is bounded to one PR.
- User value statement is explicit.
- Acceptance criteria are behavior-level and testable.
- Dependencies are identified and resolvable within workshop constraints.
- Out-of-scope items are explicitly listed.
- Test intent is defined (what must be validated).
- Owner pod is assigned.
- AI eligibility label is assigned.

## AI Eligibility Labels
- `AI OK`: bounded, low-risk, well-specified work suitable for direct AI-assisted implementation.
- `Inspect-only first`: requires repo/context verification before AI edits.
- `Human-gated`: sensitive/risky decisions require explicit human approval before implementation.

## Example Story Breakdown (Mock Usage Invoicing)
1. Story A: Ingest mock usage events with required validation rules.
2. Story B: Enforce idempotent deduplication for repeated usage submissions.
3. Story C: Generate account-level invoice preview totals from mock usage.
4. Story D: Simulate mock Stripe invoice-item write flow (no external calls).
5. Story E: Add fake feature-flag behavior (`off`/`limited`/`on`) for preview exposure.
6. Story F: Emit reconciliation/logging signals for usage-to-invoice traceability.
7. Story G: Add error/edge-case handling for missing or malformed usage inputs.
8. Story H (optional if capacity allows): Add focused integration test coverage for end-to-end mock flow.

## Pod Assignment Rule
Each pod implements exactly one bounded story in Phase 4.

## Success Outputs
- 1 Jira Epic
- 6-8 Jira Stories
- Each story includes:
  - Acceptance criteria
  - Definition of Ready
  - AI eligibility label
  - Clear owner pod
- Each pod has exactly one selected bounded story

## Quality/Approval Checklist
- Story count is between 6 and 8.
- No story exceeds one-PR scope.
- AC and DoR are complete for every story.
- Owner pod is set for every story.
- AI label is set for every story.
- Scope stays within mock Stripe and sandbox-only constraints.
- Story set is sufficient to support Phase 4 execution.

## Fallback If `/speckit.tasks` Fails
Use approved spec + plan to derive stories manually.

Fallback actions:
1. Record tooling failure and workaround.
2. Derive candidate stories directly from approved requirements and planning outputs.
3. Apply the same mapping workflow, DoR checklist, AI labels, and success criteria.

## Decision Gate
Phase passes only when one Jira epic and 6-8 ready stories exist with AC, DoR, AI labels, owner pods, and one bounded story selected per pod.

## Stop Condition
Stop this phase if stories cannot be bounded to one PR, if required AC/DoR fields are missing, or if constraints are violated.
