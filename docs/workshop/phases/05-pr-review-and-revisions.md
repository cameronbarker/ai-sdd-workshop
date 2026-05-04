# Phase 5: PR Review and Revisions

## Objective
Run cross-pod PR review and revisions to ensure each bounded story is validated for scope, quality, and workshop constraints before merge.

## Timebox
55 minutes total.

## Inputs
- Open PRs from Phase 4 (one story per PR)
- Jira story links and acceptance criteria
- `docs/workshop/artifacts/pr-review-checklist.md`

## Outputs
- Cross-pod review evidence for each PR
- One mandatory substantive review outcome per PR (change request addressed, or explicit no-change rationale)
- Revision notes tagged by fix type (`AI fix`, `Human fix`, or `AI+Human`)
- Merge-ready decision against workshop constraints

## Cross-Pod Review Process
1. Assign each PR to a reviewer from a different pod.
2. Reviewer checks scope, AC traceability, tests, idempotency/error paths, feature-flag behavior, and reconciliation/logging signals.
3. Reviewer captures findings as either:
   - concrete change request(s), or
   - explicit rationale for no changes required.
4. Author applies revisions (if requested) and posts response evidence.
5. Reviewer verifies updates and records final decision.

## Reviewer Checklist
- PR maps to one Jira story only.
- Scope stays bounded; no unrelated file edits.
- Acceptance criteria traceability is explicit.
- Mock Stripe-only constraints are preserved.
- No real secrets or production integrations.
- Tests were run, or gap is documented with rationale.
- Idempotency/deduplication behavior is correct when relevant.
- Error handling is appropriate for story scope.
- Feature flag behavior is validated when relevant.
- Reconciliation/logging behavior is validated when relevant.

## Claude-Assisted Review Prompt
```text
Review this PR for Jira story <ID>.

Required review scope:
- One-story scope control
- AC traceability
- Test evidence and coverage gaps
- Idempotency and error handling behavior
- Feature-flag behavior (if applicable)
- Reconciliation/logging behavior (if applicable)
- Mock-only compliance (no real secrets, no production integrations)

Output format:
1) Findings (severity + concrete evidence)
2) Required changes (if any)
3) If no changes required, provide explicit rationale tied to AC and risk level
4) Merge recommendation
```

## Required Review Outcomes (Mandatory)
Each PR must end with one substantive outcome:
- Outcome A: At least one concrete change request is raised and addressed, or
- Outcome B: Reviewer provides explicit rationale for no required changes.

A PR does not pass this phase without one of these outcomes documented.

## Distinguishing AI Fixes vs Human Fixes
- AI fix: change produced by AI-assisted edit/review prompt and accepted by author.
- Human fix: change authored directly by reviewer/author judgment without AI-generated patch.
- Require revision notes to tag each resolved item as `AI fix` or `Human fix`.
- If mixed, tag as `AI+Human` with brief explanation.

## Merge Criteria
- Reviewer is from a different pod.
- Substantive review outcome documented (Outcome A or B).
- Any requested changes are resolved and verified.
- Story scope remains one PR and one Jira story.
- Tests/gaps are documented.
- Workshop constraints remain intact.

## Common Risks to Watch
- Superficial review with no evidence.
- Scope creep introduced during revision.
- Missing AC traceability in PR notes.
- Unverified idempotency/error behavior.
- Feature-flag or reconciliation paths unreviewed.
- Blind acceptance of AI suggestions without validation.

## Decision Gate
Phase passes only when each PR has cross-pod review evidence and one mandatory substantive review outcome documented.

## Stop Condition
Stop and do not merge if reviewer evidence is insufficient, requested changes are unresolved, or constraints are violated.
