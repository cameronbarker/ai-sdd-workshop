# Jira Story Template

## Objective
Define one bounded, implementation-ready story for a single pod.

## Inputs
- Epic context
- Spec acceptance criteria
- Technical plan contracts

## Outputs
- One story with AC, DoR, and clear ownership

## Fields
- Story title
- User value statement
- Scope boundaries
- Acceptance criteria
- Definition of Ready checklist
- Test notes
- AI eligibility label (`AI OK`, `Inspect-only first`, `Human-gated`)
- Owner pod

## Decision Gate
Story is implementation-ready only when AC are concrete, boundaries are narrow, and dependencies are resolved.

## Stop Condition
Stop if story is too large for one PR or requires forbidden auth/payment/schema/infra changes.
