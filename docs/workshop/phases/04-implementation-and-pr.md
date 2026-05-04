# Phase 4: Implementation + PR

## Objective
Implement one bounded Jira story per pod in the sandbox app and open one PR per story with evidence of scope control and validation.

## Timebox
90 minutes total.

## Inputs
- Approved Phase 3 Jira Epic + Stories
- One selected bounded story per pod
- Approved spec/clarifications/plan artifacts

## Outputs
- One bounded story implementation per pod
- One PR per story linked to Jira with AC traceability
- Test evidence per PR (or explicit test gap with rationale)
- Scope and constraint compliance evidence for review

## Story Selection (Required)
1. Choose exactly one Jira story assigned to your pod.
2. Confirm story has AC, DoR, and AI eligibility label.
3. Verify story can be completed in one PR without cross-cutting scope.

## Branch Creation
Use one branch per story:
- `git checkout -b workshop/<jira-id>-<short-slug>`

## PR Handoff (Required)
- PR title format:
  - `<jira-id>: <short story outcome>`
- Required PR body fields:
  - Jira story link
  - Acceptance criteria traceability (AC-by-AC)
  - Scope statement (what is included/excluded)
  - Test command(s) + result
  - Test gap note (if any) + rationale
  - Mock-only compliance confirmation
- Optional GitHub CLI command:
  - `gh pr create --title "<jira-id>: <short story outcome>" --body-file .github/pull_request_template.md`

## Claude Code CLI Prompt Template
```text
Implement only Jira story <ID> in this repo.

Constraints:
- One story per PR.
- Do not edit unrelated files.
- Mock Stripe only.
- No real secrets/API keys.
- No auth/payment/schema/infra changes.

Delivery requirements:
- AC traceability in PR description.
- Tests required; if missing, document exact test gap and rationale.
- Keep implementation bounded to this story only.
```

## Example Implementation Prompt (Idempotency/Dedupe Story)
```text
Implement Jira story <ID>: idempotent deduplication for repeated mock usage submissions.

Scope:
- Ensure repeated submissions with the same event identity do not double count usage.
- Preserve expected user-visible invoice preview totals.
- Emit reconciliation logs showing accepted vs deduplicated events.

Constraints:
- Mock Stripe only, sandbox-only.
- No unrelated file edits.
- No auth/payment/schema/infra changes.

Validation:
- Add tests for first submit accepted, repeat submit deduped, and totals unchanged on duplicates.
- If any tests are not implemented, document the precise gap.
```

## Test Command Expectations
- Run narrow, story-relevant tests locally before PR.
- Record command and result in PR description.
- If test coverage is partial, include explicit gap statement and reason.
- If route-level HTTP tests are blocked in a restricted environment, create a follow-up task to run those tests in a non-restricted local environment and attach results to PR evidence.

## GitHub PR Checklist
- Jira story link included.
- Scope matches one story only.
- AC traceability is explicit.
- Mock-only compliance confirmed.
- No real secrets or production integration changes.
- Test command and result documented (or gap + rationale).
- Route-level HTTP test follow-up evidence attached when applicable.
- Reviewer from different pod assigned.

## Scope Boundaries
- One story per PR.
- No unrelated file edits.
- Mock Stripe only.
- No real secrets.
- No auth/payment/schema/infra changes.

## Stop Conditions
Stop implementation and rescope if:
- Story expands beyond one PR.
- Requested changes require forbidden scope (auth/payment/schema/infra/production).
- Critical ambiguity blocks safe implementation.

## Decision Gate
Phase passes when each pod has one bounded PR linked to one Jira story with validation evidence and scope compliance.
