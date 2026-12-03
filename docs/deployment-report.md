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

## Outstanding release evidence / controls

- **Historical v1.0 reservation:** Created and verified via the production API on 2026-12-03. The dedicated event started with capacity 5, and the one-seat reservation left 4 seats. IDs and observation appear below; the private cancellation code is not included. Post-migration compatibility has **not** yet been tested.
- **Current deployed version ID:** Recheck after the production secret update; the initial version ID above may no longer be the active version.
- **Time Travel:** Immediately before the future v1.1 migration, record a fresh read-only D1 bookmark and evaluate rollback/data compatibility. Never imply a database restore is risk-free.
- **Review/approval:** The student reports the professor said no additional approvals are needed. No independent human reviewer has been recorded; requirements/spec documents that say approval pending have not been silently marked approved.
- **Dependency advisories:** `npm audit --omit=dev` reported zero production dependency vulnerabilities. Full `npm ci` audit reported six advisories (1 moderate, 3 high, 2 critical), which still require a documented risk decision. Avoid `npm audit fix --force` without review.
- **Production mutation discipline:** Apart from the authorized initial schema and seed setup already performed, subsequent routine production checks are read-only. The dedicated baseline test reservation is the specific historical-data exception described in Lab 2 Step 0. All regular reservation and cancellation testing remains local.
- **Failure history:** Initial smoke attempts failed before collecting tests because Vitest received a malformed/overridden `BASE_URL`; PR #10 fixed the environment mapping and the rerun passed. No D1 or Worker rollback was performed.

## Next steps

1. Preserve the historical v1.0 reservation and capture a sanitized read-only D1 reservation-row SELECT plus the current Worker deployment version ID.
2. Finalize CHG-001 and the v1.1 specification before implementing the 1–5 seat upgrade.
3. Apply the backward-compatible `0002` migration **only** after capturing the pre-migration D1 bookmark and reviewing the migration/release plan.
4. After migration, verify the historical reservation still has `seat_count = 1` and the dedicated event's expected remaining inventory.
