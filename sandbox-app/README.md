# Sandbox App

Minimal Node sandbox app for workshop Phase 4 implementation practice.

## Run
- `npm start`

## Test
- `npm test`

## Routes
- `POST /usage-events`
- `GET /invoice-preview/:accountId`
- `POST /mock-stripe/invoice-items`
- `GET /reconciliation/:accountId`
- `POST /feature-flags` (helper route for fake rollout state)

## Workshop Limitations
- Mock Stripe behavior only; no external Stripe calls.
- No real secrets/API keys.
- No production integrations.
- Uses in-memory storage for workshop simulation.
- Current tests are service-level due sandbox port restrictions in this environment; route-level HTTP tests should run in a non-restricted local environment.
