# Lab 0 Browser Verification Report

> 2026-12-01 follow-up: [isolated local verification](v1-local-baseline-verification.md) adds actual automated/API/asset evidence. The new real-browser attempt was blocked by browser navigation policy; no new browser PASS is claimed. The November 30 observations below are preserved as historical, not retested browser evidence.

## Environment
- Date: November 30, 2026
- Repository: global-ticket-capstone
- Git commit: a643d65
- Browser: Safari
- Node version: Not yet verified for this test session
- Environment: Local (http://127.0.0.1:8787)

## Frontend
- React build: Passed
- TypeScript typecheck: Passed
- HTML request: Website loaded successfully
- CSS request: Website displayed correctly; HTTP status not separately verified
- JavaScript bundle request: Build successful; HTTP status not separately verified

## Worker APIs
- GET /api/health: HTTP 200 OK
- GET /api/events: HTTP 200 OK
- GET /api/config: HTTP 200 OK

## Reservation Journey
- Event: Global Event Demo Concert
- Seats before testing: 100
- Reservation HTTP status: Not separately verified
- Reservation functionality: Passed in browser
- Reservations created: 2
- Cancellation functionality: Passed in browser
- Cancellation HTTP status: Not separately verified
- Seats after testing: 99
- Database verification: D1 and browser both show 99 remaining seats
- Result: Consistent with two reservations and one cancellation

## Tests
- Unit tests: Passed (13/13)
- UI tests: Passed (5/5)
- Typecheck: Passed
- React build: Passed

## Security
- ADMIN_TOKEN excluded from Git: Not yet verified
- Cancellation code redacted: Yes, not included in this report
- Test data contains no real personal information: Not yet verified
- npm audit: 3 vulnerabilities reported (1 moderate, 2 critical)
- Security dependency updates: Not yet applied

## Issues
- Actual errors: Initial TypeScript module errors in scripts/wait-for-worker.ts, resolved by adding export {};
- Remaining work: Verify remaining browser/API checks, review dependency vulnerabilities, complete Git setup and confirm secret protection

## Conclusion
Core local Version 1.0 functionality verified through browser testing and automated tests. Additional security and evidence checks remain incomplete.

## GitHub CI Verification

- Date: November 30, 2026
- Workflow: ci-deploy #3
- Commit: 60eda72
- Result: Passed
- Evidence: evidence/ci/
- Production deployment: Not performed

