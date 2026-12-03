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

## Session 1 — Reservation Inventory Verification

- Date: November 30, 2026
- Environment: Local Cloudflare Worker + D1
- Event: Global Science Workshop
- Event ID: evt-demo-002
- Seats before reservation: 35
- Seats after reservation: 34
- Seats after cancellation: 35
- Result: PASS
- Private cancellation code: Not recorded

## Session 1 — Negative Testing

**Date:** November 30, 2026
**Environment:** Local React application and Cloudflare Worker

| Test | Scenario | Actual Result | Status |
|---|---|---|---|
| T01 | Search for a nonexistent event | Displayed "No matching events." | PASS |
| T02 | Attempt reservation without selecting an event | Reserve button was disabled | PASS |
| T03 | Submit an empty email | Browser prevented form submission | PASS |
| T04 | Submit an invalid email address | Browser rejected the invalid email format | PASS |

**Summary:** All four negative tests passed. No reservation was created during these tests.

**Inventory verification:** Global Science Workshop (`evt-demo-002`) returned to 35 available seats after successful reservation and cancellation.

**Limitations:** Additional negative scenarios, including incorrect cancellation codes, repeated cancellation, and simulated network failures, have not been verified in this Session 1 test round.
## December 3, 2026 — Safari Browser Acceptance Verification

- Environment: Local Cloudflare Worker, Safari
- URL: http://127.0.0.1:18999/
- Tested branch: docs/session1-wiki
- Tested commit: 60e17a1
- Final merged baseline: 4f65d19
- Application source differences between these commits: None in the checked application paths

### Student-observed results

- Event search: PASS — Global Science Workshop appeared.
- One-seat reservation: PASS.
- Available seats before reservation: 35.
- Available seats after reservation: 34.
- Cancellation: PASS.
- Available seats after cancellation: 35.

### Screenshots

- evidence/browser/2026-12-03/event-search.png
- evidence/browser/2026-12-03/inventory-restored.png

### Limitations

Browser observations were reported by the student.
HTTP status codes were not independently captured in this session.
The two listed screenshots do not by themselves establish the complete reservation sequence.
No production deployment was tested.

## December 3, 2026 — Version 1.1 local Safari group-booking journey

- **Environment:** Local Cloudflare Worker `wrangler dev --port 8787`, Safari, dedicated local D1 and KV; **not production**.
- **Source:** Student-reported interactive browser outcome and Terminal startup output, on the `feature/v1.1-group-reservation` code stream. Exact local HEAD SHA at the browser test was not captured.
- **Build/runtime:** `npm run dev` built `public/assets/app.js`; the local Worker logged successful GET requests for `/`, `/assets/app.js`, `/api/events`, and `/api/config`.
- **Observed user journey:** Student confirmed the three-seat reservation **worked**, and the cancellation **restored all three seats** in Safari.
- **Quantity selected:** 3 seats. Expected stock delta: `-3` on booking and `+3` on cancellation. The user confirmed the behavior, but exact numerical before/after inventory values were not independently captured in the chat; do not substitute an inferred absolute count.
- **Security:** Do not commit/browser-capture the one-time cancellation secret, test email, or raw private token.
- **Automated checks:** [GitHub Actions CI run 47137209209](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47137209209) on commit `30144769db42a3cefc764f1e6d5f8b00fd2f1064` passed TypeScript/build/unit/UI/isolated D1 migration/local Worker+D1 integration/regression/concurrency/security steps.
- **Limitations:** No sanitized screenshots, exact browser-reported API POST status, independent D1 pre/post row export, keyboard-only accessibility walk-through, or production v1.1 release are evidenced by this report. Automated CI does not replace a human code review.
