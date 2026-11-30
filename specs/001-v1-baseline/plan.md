# Implementation Plan — v1.0

## Architecture

React + TypeScript
→ Cloudflare Worker API
→ Cloudflare D1 / KV

## Implementation Steps

1. Inspect the existing Worker API contract.
2. Verify the v1.0 D1 schema and local seed data.
3. Configure the React/TypeScript build.
4. Implement the event search interface.
5. Implement one-seat reservation.
6. Implement confirmation and cancellation.
7. Add React UI tests.
8. Run local API and browser acceptance tests.
9. Record verified evidence.
10. Tag the verified v1.0 baseline.

## Constraints

- No v1.1 migration in Lab 1.
- No production mutation during Lab 1.
- No client-side database credentials.
- No secrets committed to Git.s
