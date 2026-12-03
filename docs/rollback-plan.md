# Version 1.1 release, rollback and data-preservation plan (2026-12-03)

> **Current release status (2026-12-04):** Version 1.1 was released on 2026-12-03 and tagged [`v1.1.0`](https://github.com/Muvriaa/global-ticket-capstone/releases/tag/v1.1.0) at commit `7f489080728bc7e07114f0764b14d4feef9476c5`; Cloudflare Worker version `dec607d6-cdbf-4d35-9485-fcbe66cb91b2` was confirmed serving 100% traffic in the student's Wrangler output. Sections 1–3 below preserve the **historical pre-release recovery checklist**, not current v1.0 deployment state. This document is a plan, **not authority to restore or mutate production**. Do not roll back to the v1.0 Worker after group bookings exist.

## 1. Production and historical data to protect

- Separate Cloudflare account: MIU Ticket Capstone, `6d08306e3427b7eb6fd4af67d66ca937`.
- D1: `ticket-db` (`761a72b9-d972-40e8-a297-6a7064076b4c`). Exactly one migration is pending as observed: `0002_seat_count_v11.sql`.
- Current production Worker version: `daaa3397-ff90-4398-9971-d9be744c7c52`; frozen `v1.0.0` tag `6d31964`, initial uploaded Worker version `a7a8da8f-581c-443a-a345-dd1e65cb8584`.
- Preserved v1.0 event: `evt-4aa2216c-5d03-48a4-b951-d987c42be499`; capacity 5, remaining 4 as of preflight.
- Preserved active v1.0 reservation: `res-29a63ffd-4c51-46c4-9c60-41ab075772cd`. Keep its private cancellation code on the student's machine only; never commit it.
- Student-supplied D1 Time Travel bookmark before this migration: `0000000c-00000000-00005136-ab94d23852541c862d117bc2fbb7af41`. **Recheck the current bookmark immediately before migration** and retain the final observed one.

## 2. Release gate (must be complete before production writes)

1. Confirm the exact repository commit, successful CI, local/browser validation, instructor-process waiver as reported (no fictitious reviewer), and explicit student's release decision.
2. Run `wrangler whoami`, `d1 info`, `d1 migrations list --remote`. Confirm the correct account and database, and **only migration 0002 pending**. Unexpected migration state → STOP.
3. Run read-only SQL verifying the legacy reservation is `active` and its event capacity/remaining seats are 5/4 unless a new legitimate transaction occurred. Unexpected data → STOP and investigate.
4. Record a fresh `npx wrangler d1 time-travel info ticket-db` bookmark. A bookmark is a recovery point, **not a restore command**.
5. Export the remote D1 database to a private file outside the repo (e.g. `$HOME/capstone-backups`), verify the file is nonempty and access restricted, and never attach/export it to PRs, evidence, logs, or Wiki. An export contains customer emails and cancellation hashes.
6. Confirm release rollback responsibilities and maintenance plan. Never run restore or destructive action merely because a command/example shows it.

## 3. Controlled release sequence (requires separate explicit authorization)

1. Apply `0002_seat_count_v11.sql` to the correct remote `ticket-db`, using `npm run db:remote`. Do not reapply `0001` or run tests that mutate production.
2. Immediately verify historical reservation remains `active`, retains original ID/event and `seat_count = 1`; verify event inventory still 4 (absent new legitimate transactions). If incompatible, STOP, investigate, and do not deploy.
3. Build and deploy the Version 1.1 Worker and React assets from the reviewed release commit, retaining the production `ADMIN_TOKEN` Cloudflare secret. Do not print secrets.
4. Run **read-only** full-stack smoke `GET /api/health`, `/api/events`, `/api/config`, `/`, `/styles.css`, `/assets/app.js` with the actual HTTPS BASE_URL. Confirm `/api/health` returns version `1.1.0`.
5. Capture the actual new Worker version via `npx wrangler deployments list`, any failures, and a redacted result summary in `docs/deployment-report.md`. No production reservation/cancellation write tests.

## 4. Failure scenario A: migration succeeds; new Worker deployment fails

The old v1.0 Worker will remain active while D1 has the additive `seat_count INTEGER NOT NULL DEFAULT 1` column. Old code omits `seat_count` from INSERTs, so v1.0 new rows default to 1. Existing one-seat cancellations still restore 1. This is an expected *temporary compatibility* path; verify with read-only checks and address the failed deploy promptly. Do **not** blindly undo the schema migration, since destructive recovery can lose data.

## 5. Failure scenario B: rollback AFTER Version 1.1 group reservations exist — unsafe

A Version 1.1 reservation for 3 seats stores `seat_count=3` and reduces remaining inventory by 3. An old v1.0 Worker, if rolled back later, would restore only 1 seat on cancellation; a cached v1.1 UI could also send a group request to an API that accepts only one seat. **Do not roll back the Worker binary to v1.0 once any group rows may exist.** Prefer a fixed forward v1.1.x deployment with preserved quantity-aware cancellation.

If an emergency truly requires rollback: explicitly block relevant writes first, have the incident owner inspect existing group reservations and cached clients, and use an approved compatibility-aware mitigation or maintenance mode. A simple code rollback is not approved as a safe generic fix.

## 6. Data recovery, reconciliation, and safeguards

- D1 Time Travel restore changes the **whole database** state, not only the schema, and can erase bookings made after the recorded bookmark. Never run `wrangler d1 time-travel restore` automatically. Obtain explicit human approval and a current export before any destructive action.
- Reconciliation diagnostic (read-only; only after `seat_count` exists):

```sql
SELECT e.id, e.capacity, e.remaining_seats AS stored,
       e.capacity - COALESCE(SUM(CASE WHEN r.status='active'
         THEN r.seat_count ELSE 0 END), 0) AS expected
FROM events AS e
LEFT JOIN reservations AS r ON r.event_id = e.id
GROUP BY e.id
HAVING e.remaining_seats <> e.capacity -
  COALESCE(SUM(CASE WHEN r.status='active' THEN r.seat_count ELSE 0 END), 0);
```

- No result rows means this particular capacity-minus-active-reservations check found no mismatch. A mismatch requires investigation and an explicitly reviewed repair rather than an unverified `UPDATE`.
- Preserve newer reservations, cancellation status, and the exact data history before restoring. Verify the corrective Worker and D1 states separately.
- Record who authorized the repair/restore, what was executed, pre/post snapshots, and read-only post-incident smoke. If a constraint cannot be met, **stop**.

## 7. Evidence still needed

The student's full private export file existence, fresh immediately-before-migration bookmark, exact release authorizer/decision, remote migration log, deployed v1.1 Worker version, historical `seat_count=1` check and production smoke are **not yet verified**. Never mark these done before observing them.
