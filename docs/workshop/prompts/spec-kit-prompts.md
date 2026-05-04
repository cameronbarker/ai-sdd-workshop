# Spec Kit Prompts

## Objective
Provide command-first and fallback prompts for spec phases when Spec Kit tooling is available or unavailable.

## Inputs
- Current phase objective
- Problem brief and constraints

## Outputs
- Equivalent phase artifacts even when `/speckit.*` commands fail

## Prompt: Problem -> Spec (`/speckit.specify` fallback)
"Create a workshop spec for mock Stripe usage-based invoicing. Focus on what and why only. Include problem statement, outcomes, non-goals, user journeys, acceptance criteria, edge cases, and open questions. Exclude implementation details and production integrations."

## Prompt: Clarify Spec (`/speckit.clarify` fallback)
"Clarify unresolved ambiguity in billing semantics, UX states, idempotency, rollout safety, and supportability. Resolve or explicitly defer out-of-scope items before planning."

## Prompt: Technical Plan (`/speckit.plan` fallback)
"Produce a plan-only technical blueprint for a Node sandbox app using mock Stripe boundaries. Include API contracts, mock data model, test strategy, observability expectations, risk list, and explicit non-goals. Do not implement app code."

## Prompt: Tasks (`/speckit.tasks` fallback)
"Convert approved spec and plan into one Jira epic and 6-8 bounded stories with acceptance criteria, Definition of Ready, AI eligibility labels, and owner pod assignments."

## Decision Gate
Fallback output must preserve the same phase success criteria as command-driven output.

## Stop Condition
Stop and log blocker if neither command nor manual prompts can produce phase-required artifacts.
