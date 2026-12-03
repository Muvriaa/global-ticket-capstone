# INC-001 — Local CI test-fixture false negative (2026-12-03)

## Summary and environment

**Incident class:** Development/CI validation, **not a production incident**. During the v1.1 group-booking pull request, a negative integration test on GitHub Actions' local Cloudflare Worker + throwaway D1 failed. The expected HTTP 400 for a **missing** `seatCount` was observed as HTTP 201. A test helper incorrectly converted the intentionally omitted input into a valid one-seat request. The test was corrected on the feature branch before merge or production deployment.

## Observed timeline (GitHub Actions evidence)

| Event | Observable result | Evidence |
|---|---|---|
| Initial local CI run | Failed integration step | [Workflow 47136893681](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47136893681) |
| Diagnostic reproduction | Integration test failed at `tests/integration/api.test.ts:55`: **expected 400; received 201**. Other 5 tests in the integration file passed | [Failed workflow 47136934910](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47136934910), CI job `144361476713` |
| Root cause isolated | `reservation(eventId, seatCount = 1)` silently uses 1 when passed `undefined`, so the supposedly missing-field case was **not missing on the wire** | [Current helper](../tests/helpers/http.ts) |
| Correction | Construct the missing-field JSON **without `seatCount`**; keep existing helper for other cases | [Updated negative test](../tests/integration/api.test.ts) |
| Verification | Typecheck, build, unit/UI, local migration, integration, regression, concurrency and security CI steps passed | [Workflow 47137209209](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47137209209) |
| Released baseline | Later release-source CI succeeded; Version 1.1 production deployment was separately confirmed after controlled upgrade | [Release CI](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47141122789), [deployment report](deployment-report.md) |

## Root cause, impact and prevention

- **Root cause:** The TypeScript helper's default argument `seatCount = 1` turned the test's `undefined` argument into a valid request. The expected HTTP status was therefore incorrect **for the request actually sent**.
- **Customer impact:** None identified; the observed failure was in a CI test using local D1 data, not a production customer booking. The HTTP 201 should not be interpreted as evidence the Worker accepts a genuinely missing `seatCount`.
- **Detection:** The GitHub CI integration assertion exposed the mismatch. The actual request construction, not an assumed Worker defect, was investigated.
- **Correction:** Explicit JSON construction for the omitted-field case; the integration suite separately verifies omitted, invalid, noninteger and out-of-range quantities without reducing inventory.
- **Regression prevention:** Keep raw wire-contract assertions separate from convenience helpers that have defaults; use a dedicated omission fixture for absent JSON keys. Do not weaken the Worker validator to satisfy an incorrect test.
- **Review:** The student merged [implementation PR #12](https://github.com/Muvriaa/global-ticket-capstone/pull/12) after green CI. Independent peer approval was not separately evidenced; this report does not invent one.
- **Release:** No fix to a production incident was needed; this correction was included **before** the student's controlled v1.1 release.

## Limitations and follow-up

This report documents an **actually observed pre-release CI incident**, rather than claiming a new deliberate outage or locally captured Worker log entry for Lab 5. A later course demonstration of request-correlation logs and metrics must use separate sanitized **local** evidence. Never inject failures into production or create production reservation test data.
