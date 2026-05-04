Mode: Edit

Goal:
Create the workshop preparation kit for a sandbox spec-driven development workshop.

Audience:
PM, UX, and engineers in pods of 3 using real roles.

Tools:
GitHub Spec Kit, Jira, GitHub, Claude Code CLI, Google.

Stack:
Node sandbox app with mock Stripe usage-based invoicing.

Create:
1. docs/workshop/facilitator-guide.md
2. docs/workshop/participant-guide.md
3. docs/workshop/workshop-agenda.md
4. docs/workshop/artifacts/spec-template.md
5. docs/workshop/artifacts/jira-epic-template.md
6. docs/workshop/artifacts/jira-story-template.md
7. docs/workshop/artifacts/ux-handoff-template.md
8. docs/workshop/artifacts/pr-review-checklist.md
9. docs/workshop/prompts/spec-kit-prompts.md
10. docs/workshop/prompts/claude-code-prompts.md

Also inspect the repo and report whether a sandbox Node app already exists. If not, propose the smallest repo structure but do not build it yet unless already obvious and safe.

Workshop goal:
Pods run the full process end-to-end and reach the Release Decision Gate with real PRs merged in a sandbox.

Constraints:
- Use mock Stripe only.
- No real secrets, API keys, billing systems, auth systems, payment systems, or production integrations.
- Rough artifacts are fine.
- Optimize for flow over polish.

Output:
- Files created
- Assumptions
- Missing prep items
- Recommended next prompt


Mode: Edit

Goal:
Create a minimal Node sandbox app for the workshop.

App purpose:
Mock Stripe Billing usage-based invoicing workflow.

Minimum app capabilities:
1. Accept mock usage events.
2. Deduplicate usage events.
3. Generate invoice preview from mock usage totals.
4. Simulate mock Stripe invoice write.
5. Expose fake feature flag behavior.
6. Emit simple reconciliation logs.
7. Include tests that participants can extend.

Suggested endpoints:
- POST /usage-events
- GET /invoice-preview/:accountId
- POST /mock-stripe/invoice-items
- GET /reconciliation/:accountId

Constraints:
- Mock Stripe only.
- No real Stripe SDK unless explicitly mocked and harmless.
- No real credentials.
- No database required unless repo already has one; in-memory or JSON store is acceptable.
- Keep code intentionally small and workshop-friendly.
- Include README instructions.

Validation:
Run npm install only if package setup requires it and is safe.
Run the narrowest test command.

Output:
- Files changed
- How to run app
- How to run tests
- Workshop limitations


Mode: Edit

Goal:
Prepare the Phase 1 workshop materials for Problem → Spec using GitHub Spec Kit.

Create or update:
docs/workshop/phases/01-problem-to-spec.md

Include:
- Facilitator instructions
- Participant instructions
- Timebox
- Pod roles: PM leads, UX and Eng contribute
- Starting product brief
- Spec Kit command to run:
  /speckit.specify
- Prompt text participants should paste
- Expected output
- Spec approval checklist
- Common failure modes

Feature:
Mock Stripe Billing usage-based invoicing.

The prompt should focus on what and why, not implementation details.

Success output:
- Spec v0.8 or v1.0
- Problem statement
- Outcomes
- Non-goals
- User journeys
- Acceptance criteria
- Edge cases
- Open questions

Constraints:
- Keep this workshop artifact rough and usable.
- Do not modify app code.

Mode: Edit

Goal:
Prepare Phase 1.5 materials for Spec Clarification using GitHub Spec Kit.

Create or update:
docs/workshop/phases/015-clarify-spec.md

Include:
- Why this phase exists
- Spec Kit command:
  /speckit.clarify
- Exact prompt focused on billing ambiguity, UX states, idempotency, rollout safety, and supportability
- Required questions participants must answer
- Clarification acceptance checklist
- Stop conditions if the spec remains ambiguous

Success output:
- Ambiguities resolved before planning
- Updated spec
- Explicit open questions moved out of implementation scope

Constraints:
- Do not modify app code.
- Keep workshop flow practical.

Mode: Edit

Goal:
Prepare Phase 2 workshop materials for Technical Plan using GitHub Spec Kit.

Create or update:
docs/workshop/phases/02-technical-plan.md

Include:
- Facilitator instructions
- Participant instructions
- Spec Kit command:
  /speckit.plan
- Exact plan prompt for a Node sandbox app
- Required engineering constraints
- Mock Stripe boundaries
- Feature flag expectations
- Test expectations
- Observability expectations
- AI stop conditions

Important:
Tell participants and Claude Code:
- Plan only.
- Do not implement during planning.
- Do not edit app code in this phase.

Success output:
- Technical plan
- Data model or mock model
- API contracts
- Test strategy
- Risk list
- Implementation boundaries

Mode: Edit

Goal:
Prepare Phase 3 workshop materials for turning Spec Kit tasks into Jira stories.

Create or update:
docs/workshop/phases/03-tasks-to-jira.md

Include:
- Spec Kit command:
  /speckit.tasks
- Optional command:
  /speckit.analyze
- How to map tasks.md into Jira
- Jira Epic template
- Jira Story template
- Definition of Ready checklist
- AI eligibility labels:
  - AI OK
  - Inspect-only first
  - Human-gated
- Example story breakdown for mock usage invoicing
- Rule: each pod implements exactly one bounded story

Success output:
- 1 Jira Epic
- 6-8 Jira Stories
- Each story has acceptance criteria and DoR
- Each pod selects one story

Mode: Edit

Goal:
Prepare Phase 4 workshop materials for Claude Code CLI implementation and GitHub PR creation.

Create or update:
docs/workshop/phases/04-implementation-and-pr.md

Include:
- How to select one Jira story
- How to create a branch
- Claude Code CLI prompt template
- GitHub PR checklist
- Test command expectations
- Scope boundaries
- Stop conditions
- Example implementation prompt for idempotency/dedupe story

Do not rely on fully automated /speckit.implement for the whole feature.
Instead instruct pods to implement one bounded task/story from tasks.md.

Include these constraints:
- One story per PR.
- Do not touch unrelated files.
- Mock Stripe only.
- No real secrets.
- No auth/payment/schema/infra changes.
- Tests required or explain why not.

Success output:
- Working local code
- Tests run
- GitHub PR opened
- PR linked to Jira story

Mode: Edit

Goal:
Prepare Phase 5 workshop materials for GitHub PR review and revision.

Create or update:
docs/workshop/phases/05-pr-review-and-revisions.md

Include:
- Cross-pod review process
- Reviewer checklist
- Claude-assisted review prompt
- Required review outcomes
- At least one requested change per PR
- How to distinguish AI fixes vs human fixes
- Merge criteria
- Common risks to look for

Review focus:
- Story scope
- Acceptance criteria
- Tests
- Mock Stripe correctness
- Idempotency
- Error handling
- Feature flag behavior
- Logging/reconciliation
- UX state correctness

Success output:
- PR reviewed
- At least one concrete revision made
- PR approved
- PR merged

Mode: Edit

Goal:
Prepare Phase 6 workshop materials for the fake release decision gate.

Create or update:
docs/workshop/phases/06-release-decision-gate.md

Include:
- Release decision checklist
- Fake feature flag validation
- Mock rollout checklist
- Smoke test steps
- Support-readiness checklist
- Rollback decision exercise
- Metrics to inspect from sandbox logs/tests
- Go / no-go decision record template

Make clear:
- Merge is not release.
- Deploy is not exposure.
- Exposure is controlled by flag/ramp.
- This is sandbox only.

Success output:
- Release Decision Gate reached
- Go/no-go decision recorded
- Follow-up issues captured

Mode: Edit

Goal:
Prepare Phase 7 workshop materials for retro and updating the Stripe use-case page with real workshop findings.

Create or update:
docs/workshop/phases/07-retro-and-use-case-update.md

Include:
- Retro prompts
- Evidence collection checklist
- What to capture from each pod:
  - Spec changes
  - Jira changes
  - Claude prompt changes
  - PR review findings
  - Tests added
  - Failure/rework examples
  - Release gate decision
- Template for updating use-cases/stripe-billing-usage-invoicing.html
- Codex prompt for editing only the relevant section markers with real results

Success output:
- Retro findings
- Real examples from workshop
- Proposed updates to use-case page
- Follow-up improvement list

Mode: Review

Goal:
Review the full workshop kit for completeness and flow.

Review:
- docs/workshop/*
- sandbox Node app files
- use-cases/stripe-billing-usage-invoicing.html only if referenced

Check:
- Workshop can run with PM/UX/Eng pods of 3
- GitHub Spec Kit is used in the right phases
- Claude Code CLI prompts are scoped
- Jira/GitHub handoffs are clear
- Mock Stripe only
- No real secrets or production integration
- Participants can realistically reach merged PR + release decision gate
- Artifacts are rough but usable

Output:
- Gaps
- High-risk workshop failure points
- Recommended fixes
- Final facilitator checklist