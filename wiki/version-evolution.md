# Version Evolution — Version 1.0 to Version 1.1

## Release status — 2026-12-03

**Version 1.1 is live according to the student's successful controlled release scripts.** The release is not an AI-initiated background deployment: the student authorized and executed the two separate remote steps on their Mac.

- **v1.0:** One seat per reservation; tagged baseline `v1.0.0` from `6d31964`. Dedicated historical active reservation retained.
- **v1.1:** One through five seats per reservation in React and Worker. D1 migration `0002_seat_count_v11.sql` adds `seat_count` with `DEFAULT 1`; cancel restores the stored quantity exactly once.
- **Change request and implementation:** [CHG-001](../docs/change-request-CHG-001.md), [Specification 002](../specs/002-group-reservation/spec.md), merged [PR #12](https://github.com/Muvriaa/global-ticket-capstone/pull/12).
- **Release source:** `main` commit `7f489080728bc7e07114f0764b14d4feef9476c5`; [successful CI](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47141122789).
- **Test evidence:** Unit, UI, isolated legacy migration, Worker/D1 integration, regression, concurrency and security CI; student-reported local Safari three-seat reserve/cancel.
- **Pre-migration safety:** private D1 SQL backup outside repository; Time Travel bookmark retrieved; legacy reservation active and event inventory 4/5.
- **Release verification:** student reported `SUCCESS` after guarded remote migration and guarded Worker/React deployment. Post-migration compatibility, six-route production read-only smoke, and `GET /api/health` version `1.1.0` were enforced by those scripts. A subsequent student-supplied Cloudflare Wrangler deployment listing showed new Worker version `dec607d6-cdbf-4d35-9485-fcbe66cb91b2` serving **100%** of traffic (2026-12-03 15:43:45 UTC). The exact final pre-migration bookmark is still pending capture from the student's private file.
- **Rollback warning:** Do not deploy the v1.0 Worker over group reservations: cancellation would restore only one seat. Use quantity-aware forward fixes; see [rollback plan](../docs/rollback-plan.md).

For detailed claims and limitations see [deployment report](../docs/deployment-report.md) and [v1.1 release notes](../docs/release-notes-v1.1.md). Keep private cancellation codes and SQL exports out of Git.
