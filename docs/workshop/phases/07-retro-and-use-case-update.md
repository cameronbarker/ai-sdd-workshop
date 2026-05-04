# Phase 7: Retro and Use-Case Update Prep

## Objective
Capture actionable workshop learnings from each pod and prepare targeted, evidence-backed update instructions for the Stripe usage invoicing use-case page.

## Timebox
25 minutes total.

## Inputs
- Artifacts and decisions from Phases 1-6
- PR/review/gate evidence
- Pod notes and unresolved issues
- `use-cases/stripe-billing-usage-invoicing.html`

## Evidence Collection Instructions (Per Pod)
Each pod must submit concrete evidence from its story execution:
- Jira story ID and final status
- PR link and review outcome summary
- Acceptance criteria met/not met
- Test evidence (or documented gap)
- Idempotency/edge-case behavior observations
- Feature-flag/reconciliation observations (if applicable)
- Biggest blocker and how it was handled

## Retro Structure
1. What worked (process, prompts, collaboration)
2. What did not work (ambiguity, tooling, scope friction)
3. Evidence-backed surprises (unexpected outcomes)
4. Priority improvements for next run

## Retro Facilitation Flow
- 5 min: silent evidence review
- 10 min: pod share-outs (facts first)
- 5 min: cluster themes and vote top issues
- 5 min: define follow-up improvements with owners

## Concrete Example Capture (Required)
For each top finding, capture:
- Example title
- Source evidence (story/PR/test/review/gate note)
- What happened
- Why it matters
- Recommended change

## Targeted Use-Case Update Prep Instructions
Prepare update notes only for relevant section markers in:
- `use-cases/stripe-billing-usage-invoicing.html`

Rules:
- Do not rewrite the full page in this phase.
- Propose edits only for sections supported by real workshop evidence.
- Reference section markers/headers explicitly.
- Keep updates scoped to workshop-proven improvements.
- Treat production-oriented Stripe examples on the page as reference context only; do not relax workshop mock-only constraints.

Suggested target sections (only if evidence supports them):
- Workshop flow or phase guidance
- Story sizing and one-PR boundary guidance
- Idempotency/deduplication expectations
- Feature-flag rollout/rollback simulation guidance
- Review and release decision gate criteria

## Use-Case Update Prep Output Format
- Section marker/header:
- Current issue observed:
- Evidence reference(s):
- Proposed update instruction (not full rewrite):
- Priority: High/Medium/Low

## Required Outputs
- Retro findings documented
- Real examples captured from each pod
- Follow-up improvement list with owners
- Section-scoped update prep notes for `use-cases/stripe-billing-usage-invoicing.html`

## Decision Gate
Phase passes only when findings are evidence-backed, concrete examples are captured, and follow-up improvements are assigned.

## Stop Condition
Stop and rescope if findings are opinion-only (no evidence), or if proposed use-case updates are not tied to specific section markers.
