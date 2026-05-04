# Claude Code Prompts

## Objective
Provide safe, bounded CLI prompt templates for implementation and review phases.

## Inputs
- Approved Jira story
- Current codebase context
- Workshop constraints

## Outputs
- Scoped implementation prompt
- Scoped review/revision prompt

## Implementation Prompt Template
"Implement only Jira story <ID> in this repo. Keep scope bounded to the story AC. Use mock Stripe only. No real secrets. No auth/payment/schema/infra changes. Do not edit unrelated files. Add or update tests relevant to this story, or document the test gap."

## Review Prompt Template
"Review this PR against story <ID> for scope control, AC traceability, idempotency/error handling, feature-flag behavior, reconciliation/logging, and tests. Provide concrete requested changes or explicit rationale for no changes."

## Decision Gate
Prompt is valid only if it names one story, bounded scope, and mock-only constraints.

## Stop Condition
Stop execution if prompt intent broadens beyond one story or violates workshop constraints.
