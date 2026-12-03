# Deployment report — Version 1.0 production baseline (verified, 2026-12-03)

> Evidence-based status. This report replaces the original "NOT YET DEPLOYED" placeholder. It records actual terminal output supplied by the student and GitHub verification. It does **not** claim unperformed tests, independent code review, or later migration success.

## Release identity

| Field | Observed value |
|---|---|
| Application | Global Event Ticket Reservation System (React + TypeScript / Cloudflare Worker / D1 / KV) |
| Frozen baseline tag | `v1.0.0` → `6d31964eb5f0303a60d85fba1e368afd1dacf84f` |
| Live initial deployment | 2026-12-03 14:16:03.369 UTC |
| Cloudflare account | MIU Ticket Capstone (`6d08306e3427b7eb6fd4af67d66ca937`) |
| Worker | `global-ticket-capstone` |
| Production URL | https://global-ticket-capstone.miu-ticket-capstone-2024059.workers.dev |
| Initial Worker deployment version | `a7a8da8f-581c-443a-a345-dd1e65cb8584` |
| D1 | `ticket-db` (`761a72b9-d972-40e8-a297-6a7064076b4c`) |
| KV binding | `APP_KV` (`c27fa95febe44a25a18651fce6dbf167`) |
| Release actor | Student deploying through dedicated Wrangler profile `ticket-capstone` |

The original `v1.0.0` tag remains unchanged after the smoke-test fix was merged into `main` in PR #10 (merge commit `e01a50faac03a3130e645580b7dd4659d526f19c`). That fix changes Vitest configuration only, not the deployed application.

## D1, KV, and secret initialization

- The student listed exactly one pending migration, `0001_initial_v1.sql`, before the release. They explicitly confirmed application of that migration to the **new** remote `ticket-db` database. No `0002` schema migration has been applied as part of this report.
- The first Worker deployment uploaded React JS, HTML, CSS, and the asset directory, and published the D1 and KV bindings successfully.
- After deploying, the student ran `npx wrangler secret put ADMIN_TOKEN`; Wrangler reported success. **No secret values are stored here or in Git.** Creating/updating the secret can create a newer Worker version, so the currently active version ID still needs verification before the later upgrade.
- The student ran `npm run kv:seed:remote` successfully and `npm run db:seed:remote` with confirmation against the D1 UUID above. The D1 command reported 2 queries, 4 rows written, 0 rows read.
- Bookmark reported **after the D1 demo-event seed**: `00000007-00000006-00005136-982ffc6dc6eaf5f6c2bf1bf8250547e0`. This is **not** the required bookmark immediately before the future v1.1 `0002` migration.

## Verified read-only production results

The student demonstrated live HTTP 200 responses for six paths: `/`, `/styles.css`, `/assets/app.js`, `/api/health`, `/api/events`, and `/api/config`.

Live `GET /api/events` returned:
- `evt-demo-001` — Global Event Demo Concert — 100 remaining seats
- `evt-demo-002` — Global Science Workshop — 35 remaining seats

Live `GET /api/config` returned site name `Global Event Tickets`, supported locales `en`, `ko`, `mn`, and the welcome announcement. The `/api/health` endpoint returned `{"status":"ok","version":"1.0.0"}`.

At 23:00 local time (Asia/Ulaanbaatar) on 2026-12-03, the student ran `npm run smoke` after correcting Vitest's handling of the special `BASE_URL` variable. Actual reported result:

```text
✓ smoke tests/smoke/smoke.test.ts (6 tests)
Test Files 1 passed (1)
Tests      6 passed (6)
```

This smoke suite performs only GET requests; it does **not** prove production reservation writes. The change was committed as `bc532ed` and merged in [PR #10](https://github.com/Muvriaa/global-ticket-capstone/pull/10). [CI on merge commit](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47134101320) completed successfully. Actual local smoke output was supplied in the chat; a sanitized, committed terminal evidence file is still to be added.

## Historical v1.0 one-seat compatibility baseline (2026-12-03)

This is the **single authorized production test reservation** created for future verification of v1.1's historical-data migration. The student reported these actual production API results after executing the baseline script:

| Observation | Value |
|---|---|
| Dedicated test event ID | `evt-4aa2216c-5d03-48a4-b951-d987c42be499` |
| Historical reservation ID | `res-29a63ffd-4c51-46c4-9c60-41ab075772cd` |
| Reservation quantity | 1 seat (v1.0) |
| Initial dedicated event capacity | 5 seats |
| `GET /api/events/:id` remaining inventory after booking | **4 seats** |
| Cancellation code | **Private, saved locally outside Git — not printed in evidence** |
| Status | Booked; intentionally **not cancelled** before the v1.1 migration |

The script used a dedicated synthetic testing address and stored the private reservation record under the student's local `~/.config/global-ticket-capstone/` directory; neither the address nor the cancellation code is included in this report. The ID and inventory observations above come from student-supplied terminal output. A separate remote D1 SELECT proving reservation-row persistence and the later `seat_count = 1` historical compatibility assertion remain to be captured. **Do not cancel, reseed, or recreate this baseline record.**

## Version 1.1 production preflight — read-only checks (2026-12-03)

The student executed read-only Wrangler commands **before** any v1.1 remote migration or deployment. These observations do not claim that the v1.1 release has gone live.

| Control | Observed result |
|---|---|
| Local `main` merge commit | `65dabf22c573d7c51a5b272b7cb6aa0ee4199717` (PR #12) |
| CI on merge commit | [Success](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47138772179) |
| Cloudflare Wrangler profile | `ticket-capstone`, account `6d08306e3427b7eb6fd4af67d66ca937` |
| D1 remote identity | `ticket-db`, UUID `761a72b9-d972-40e8-a297-6a7064076b4c` |
| Migrations pending | Exactly `0002_seat_count_v11.sql` |
| Legacy reservation row | `res-29a63ffd-4c51-46c4-9c60-41ab075772cd` is `active`, event `evt-4aa2216c-5d03-48a4-b951-d987c42be499` |
| Legacy event inventory | `capacity = 5`, `remaining_seats = 4` |
| Latest observed D1 Time Travel bookmark | `0000000c-00000000-00005136-ab94d23852541c862d117bc2fbb7af41` |
| Current deployed Worker version | `daaa3397-ff90-4398-9971-d9be744c7c52` (100%, secret change 2026-12-03 14:52:39Z) |
| First uploaded v1.0 Worker version | `a7a8da8f-581c-443a-a345-dd1e65cb8584` |

**Private backup result (2026-12-03 23:33 Asia/Ulaanbaatar):** Student ran `npx wrangler d1 export ticket-db --remote` against the expected D1 UUID and supplied terminal confirmation of successful download. The shell's `test -s` and permissions steps succeeded; the private local file is approximately 1.8 KB and has `-rw-------` permissions. The backup is stored under the student's private `$HOME/capstone-backups/` directory **outside Git**, and its SQL contents and temporary signed download URL are intentionally not recorded. No restoration rehearsal or cryptographic integrity verification has been claimed.

**Safeguards:** `0002` remains pending. No v1.1 production migration/deploy has been executed or verified as of this preflight. The saved bookmark is a restore reference **not a command to execute**; recheck and record a fresh bookmark immediately before the actual migration. A full pre-migration export, if created, contains reservation/customer data and must be stored privately outside Git. The student's `worker-configuration.d.ts` was locally marked modified during verification; it was not intentionally added to this documentation PR.

**Required after release:** Perform only read-only production checks: `SELECT id,event_id,status,seat_count` for the legacy reservation (expect `seat_count=1`), event inventory (expect 4 absent intervening transactions), Worker health/version 1.1.0, deployed assets/API smoke, deployment ID, and reconciliation of inventory. Production reservation and cancellation write tests remain prohibited by the coursework rules.

## Outstanding release evidence / controls

- **Historical v1.0 reservation:** Created and verified via the production API on 2026-12-03. The dedicated event started with capacity 5, and the one-seat reservation left 4 seats. IDs and observation appear below; the private cancellation code is not included. Post-migration compatibility has **not** yet been tested.
- **Current deployed version ID:** Confirmed pre-v1.1 as `daaa3397-ff90-4398-9971-d9be744c7c52` (2026-12-03 secret-change version). Record the new version after the approved v1.1 release.
- **Time Travel:** Read-only preflight bookmark captured above; recheck immediately before the future v1.1 migration and evaluate rollback/data compatibility. Never imply a database restore is risk-free.
- **Review/approval:** The student reports the professor said no additional approvals are needed. No independent human reviewer has been recorded; requirements/spec documents that say approval pending have not been silently marked approved.
- **Dependency advisories:** `npm audit --omit=dev` reported zero production dependency vulnerabilities. Full `npm ci` audit reported six advisories (1 moderate, 3 high, 2 critical), which still require a documented risk decision. Avoid `npm audit fix --force` without review.
- **Production mutation discipline:** Apart from the authorized initial schema and seed setup already performed, subsequent routine production checks are read-only. The dedicated baseline test reservation is the specific historical-data exception described in Lab 2 Step 0. All regular reservation and cancellation testing remains local.
- **Failure history:** Initial smoke attempts failed before collecting tests because Vitest received a malformed/overridden `BASE_URL`; PR #10 fixed the environment mapping and the rerun passed. No D1 or Worker rollback was performed.

## Next steps

1. Preserve the historical v1.0 reservation; keep its private cancellation code outside Git. The read-only D1 baseline and current deployed Worker version are now recorded above.
2. Capture a fresh D1 Time Travel bookmark immediately before migration, make a private data backup, and review the recovery/roll-forward plan.
3. Obtain explicit release authorization for the proposed production migration/deploy even if instructor signoff requirements were waived.
4. Apply only the backward-compatible `0002` migration and deploy the exact tested v1.1 release with controlled steps. Stop immediately on failure rather than running a naive v1.0 Worker rollback.
5. Run production **read-only** checks: legacy `seat_count = 1`, event inventory, API health and assets, smoke tests, and current Worker deployment version.
