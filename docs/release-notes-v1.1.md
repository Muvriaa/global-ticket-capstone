# Version 1.1 — Production Release Notes

**Release date:** 2026-12-03 (Asia/Ulaanbaatar)
**Status:** **LIVE — student-confirmed guarded deployment success**. Raw remote Wrangler output was not pasted in full; exact new Worker deployment UUID is not yet captured.
**Repository release source:** `7f489080728bc7e07114f0764b14d4feef9476c5` (`main`, after PR #13)
**Production URL:** https://global-ticket-capstone.miu-ticket-capstone-2024059.workers.dev
**CI evidence:** https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47141122789

## What changed from v1.0

- React quantity input accepts **1–5 whole-number seats** per reservation, with confirmation reflecting the quantity.
- Worker independently requires a JSON numeric integer `seatCount` from 1 to 5; invalid types/ranges are rejected without inventory mutation.
- D1 uses quantity-aware conditional inventory decrement and reservation insert in one atomic `batch()`.
- Cancellation restores the exact stored `seat_count` once, rather than always restoring one seat.
- Additive `0002_seat_count_v11.sql` migration adds non-null `seat_count INTEGER NOT NULL DEFAULT 1 CHECK (seat_count BETWEEN 1 AND 5)`; legacy v1.0 rows retain one-seat meaning.
- Event search, KV announcements, same-origin API, and protected administration remain part of the application.

## Tests and release verification

- GitHub CI passed typecheck, build, unit, UI, isolated local legacy-row migration, Worker+D1 integration, regression, concurrency and security tests for the released source.
- Student reported Safari local test: reserve 3 seats, then cancel and see all 3 restored; see `docs/browser-test-report.md`.
- Student granted explicit permission for the live database migration and deployment.
- Private pre-migration D1 SQL backup completed successfully, approximately 1.8 KB with local filesystem mode `600` and no Git inclusion.
- Student ran two guarded release scripts and reported `SUCCESS` after each. First script applied the D1 migration and asserted the preserved historical reservation was `active`, `seat_count=1`, and the corresponding event had 4 remaining seats. Second script deployed the Worker/React bundle, ran the six-route read-only production smoke, and required `GET /api/health` to return `1.1.0`.
- No production reservation or cancellation writes were used to test v1.1.

## Compatibility and release safeguards

Historical v1.0 reservation `res-29a63ffd-4c51-46c4-9c60-41ab075772cd` remains the backward-compatibility reference. Keep the private cancellation code outside Git. Do **not** roll back to the original v1.0 Worker after v1.1 group bookings exist: v1.0 cancellation would restore only one seat and could corrupt inventory. Follow `docs/rollback-plan.md` for forward-fix and recovery requirements.

## Evidence still to capture

- Actual newly deployed Worker version UUID from `npx wrangler deployments list`.
- Exact fresh pre-migration D1 Time Travel bookmark stored locally (do not disclose the private SQL export or cancellation code).
- Optional redacted raw smoke output and read-only inventory reconciliation result.
- Dependency advisories and reviewer/approval process are separately tracked in `docs/deployment-report.md`. Do not claim independent review that did not occur.
