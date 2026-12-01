# Traceability Matrix — v1 local evidence (approval pending)

## 2026-12-01 exact baseline criteria

Base: 2a70a26592cd8e8e35c4267fdf0876750154e0a8 plus the archived UI-test patch. Spec: [001](../specs/001-v1-baseline/spec.md). Evidence root: [2026-12-01-local](../evidence/baseline/2026-12-01-local/). Human acceptance/review remains pending for every row.

| Criterion | Implemented code | Executed test/assertion | Actual evidence | Status / boundary |
|---|---|---|---|---|
| AC-01 D1-backed events | client/api.ts; src/services/events.ts | integration: reads events, detail, and KV configuration | integration.txt; http-status.json | PASS local HTTP/D1; real browser rerun blocked |
| AC-02 title filtering | client/search.ts; client/App.tsx | UI: case-insensitive search and selection | ui.txt (7/7) | PASS jsdom; real browser rerun blocked |
| AC-03 HTTP 201 booking | src/index.ts; src/services/reservations.ts | integration: reserves/cancels exactly one; regression receipt | integration.txt; regression.txt; api-journey.json | PASS local real Worker/D1 |
| AC-04 decrement one | src/services/reservations.ts | integration inventory 2→1; API journey | integration.txt; api-journey.json | PASS local |
| AC-05 restore one | src/services/reservations.ts | integration inventory 1→2; API journey | integration.txt; api-journey.json | PASS local |
| AC-06 invalid code no restore | src/auth.ts; src/services/reservations.ts | security wrong/reused code; API 404 leaves count unchanged | security.txt; api-journey.json | PASS local |
| AC-07 clear browser errors | client/App.tsx | UI 409, network load rejection, invalid cancellation 404 | ui.txt; tested-changes.patch | PARTIAL: jsdom PASS, real browser network/error journey blocked |
| AC-08 build/types | split TS projects; client/main.tsx; Worker config | isolated generate-types; tsc Worker/client/tests; npm run build; Wrangler local startup and HTTP | generate-types.txt; tsc-restored-*.txt; build.txt; http-status.json | PASS local checks; npm typecheck composite not invoked, equivalent constituent commands used safely |

FR-01–07 map to the criteria above. FR-08 KV is exercised in integration; FR-09 admin authorization in security plus authorized fixture creation. Concurrency: 1/1 two-request oversell case, not a stress/cancel-race proof. All tests use localhost:18879 and isolated state; no production smoke was run.

## Historical starter mapping (retained, not current verification)

| Requirement | Spec | Code | Test | Real evidence | Reviewer |
|---|---|---|---|---|---|
| AC-UI-01 events | specs/001-v1-baseline/spec.md | client/api.ts, src/services/events.ts | tests/ui, tests/integration | pending | pending |
| AC-UI-03 one-seat booking | specs/001-v1-baseline/spec.md | src/services/reservations.ts | tests/integration/api.test.ts | pending | pending |
| AC-UI-07 cancellation | specs/001-v1-baseline/spec.md | src/services/reservations.ts | tests/security/auth.test.ts | pending | pending |
| AC-UI-04 group seats | specs/002-group-reservation/spec.md | pending CHG-001 | pending | not begun | not approved |
