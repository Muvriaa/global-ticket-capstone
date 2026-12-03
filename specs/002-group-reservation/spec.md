# Specification 002 — Version 1.1 Group Reservations

**Status: DRAFT — FOR STUDENT REVIEW. No independent reviewer is claimed.**

**Change request:** CHG-001 — proposed; student signoff on v1.1 criteria pending.

**Course milestone:** Session 2, Step 2.

**Proposed application release:** v1.1.0.

Permission to save this draft was given in Telegram message 298, 2026-11-30 at 23:28 Asia/Ulaanbaatar. That permission was not then ratification of CHG-001 or this specification. **Update 2026-12-03:** the `v1.0.0` baseline is now deployed at commit `6d31964`; a one-seat historical reservation was created in production for migration compatibility and read-only smoke passed 6/6. See `docs/deployment-report.md`. The student reports the professor waived separate approval; no independent review is claimed. Student acceptance of v1.1 requirements and production migration/release controls remain separate gates.

All requirements and acceptance criteria below describe proposed future outcomes, not measured test results.

## 1. Purpose, scope, and non-goals

Allow a customer to reserve **1–5 seats in one reservation**, with all-or-nothing inventory allocation and cancellation restoring the full stored quantity exactly once.

Affected scope: React quantity selection/validation/confirmation/errors/accessibility; Worker validation and reservation/cancellation behavior; D1 quantity storage and legacy compatibility; unit/UI/integration/regression/concurrency/security/browser verification; traceability, CI, independent human review, controlled release, and data-preserving recovery.

Non-goals: payments, accounts, assigned seating, partial cancellation, quantity editing, waitlists, browser administration, new search behavior, new KV responsibilities, server-side rendering, and new reservation idempotency APIs.

Cancellation cancels the whole reservation. A failed reservation must not allocate a smaller quantity.

## 2. Authority, dependencies, and proposed decisions

### Sources and current state

- Project instructions: `AGENTS.md` and `skills/ticket-sdd/SKILL.md`; baseline context: `README.md`.
- Requirements: `docs/change-request-CHG-001.md` and `specs/001-v1-baseline/spec.md`; both remain drafts pending formal approval.
- Governance: ratified constitution 1.0.0 at commit `83e71bf` on `docs/constitution-v1`. The draft-save branch still contains the starter constitution. Ratification does not approve this feature.
- Course workflow: `references/20261123_SE_Capstone_Full_Stack_React_TypeScript_v5.md`, Session 2 Steps 0–5, and `docs/labs/Lab2-v11-change.md`.
- Implemented contract: `src/index.ts`, `src/validation.ts`, `src/services/reservations.ts`, `client/App.tsx`, `client/api.ts`, and `migrations/0001_initial_v1.sql`.
- Inactive guidance: `instructor/v1.1-reference/UPGRADE.md` and its migration reference. These are not executable authorization or evidence.
- Existing tests, CI workflow, browser/deployment reports, and rollback plan inform verification needs; historical v1.0 results are not v1.1 results.

Professor Lab 2 Step 0's baseline release was completed on 2026-12-03 and documented in `docs/deployment-report.md`; earlier paragraphs that described it as pending are superseded by that evidence. The reported waiver of additional approval does not create a fictitious code reviewer or imply approval of unsafe production operations. Reconcile the draft's requirements with a feature branch and real local-only v1.1 tests before proposing merge.

### Decisions proposed for formal approval

- **DEC-01 — Mandatory API quantity:** `seatCount` must be present as a JSON number. Missing or invalid quantity returns HTTP 400, with no API default. Existing v1.0 clients send `seatCount: 1`. React defaults to one and legacy D1 rows default to one; neither changes API omission semantics.
- **DEC-02 — No coercion:** accept only numeric integers 1 through 5. Reject numeric strings, booleans, null, arrays, objects, fractions, and out-of-range values. JSON numbers such as `1.0` that parse to integer 1 are accepted.
- **DEC-03 — Compatible responses:** preserve routes, status codes, and success/error envelope shapes. Proposed quantity-validation message: `seatCount must be an integer between 1 and 5`. Other existing errors remain unchanged unless separately approved.
- **DEC-04 — Safe recovery:** recovery must preserve group quantities and exactly-once cancellation. An unchanged v1.0 Worker is not a safe rollback once group data exists.

All four decisions remain proposed, not formally approved.

## 3. Functional, integrity, UI, and security requirements

### FR-01 — Quantity validation

The Worker shall independently validate required numeric integer `seatCount` in [1,5]. Existing event ID, email, JSON-object, and content-type validation shall remain effective. Invalid input shall produce no reservation or inventory change.

### FR-02 — Atomic reservation

For requested quantity q and remaining inventory R:

- Existing event and R >= q: return 201, create exactly one active reservation storing q, and set remaining inventory to R - q.
- Existing event and R < q: return 409 with inventory and reservation rows unchanged.
- Unknown event with otherwise valid input: return 404 and create nothing.

Conditional decrement and insertion shall execute in one atomic D1 `batch()` using prepared SQL and conditional mutations. Worker SQL BEGIN/COMMIT is prohibited. Database failure within the batch shall not commit only one side of the operation.

### FR-03 — Authoritative stored quantity

D1 shall durably store each reservation's integer `seat_count` in [1,5]. Cancellation shall use this stored value, never browser-supplied quantity or a hard-coded one.

For an isolated event: remaining seats + sum of active reservation seat counts = capacity. Remaining seats shall never be negative or exceed capacity.

### FR-04 — Full, exactly-once cancellation

Valid cancellation shall atomically transition one active reservation to cancelled and restore its complete stored quantity. Wrong, malformed, missing, or reused codes and unknown IDs shall not change inventory. Concurrent cancellation of the same active reservation shall restore inventory exactly once. Failure within the cancellation batch shall leave both status and inventory unchanged.

### FR-05 — Legacy compatibility and schema requirement

Proposed additive schema evolution shall include `seat_count` with **DEFAULT 1**, preserving effective quantity 1 for existing v1.0 rows, including already-cancelled rows. Quantities shall be non-null integers in [1,5]. This is a schema requirement only: this draft neither creates nor activates a migration.

Preserve legacy IDs, event links, token hashes, statuses, timestamps, and inventory. Migration shall not restore seats or reactivate cancelled reservations. Existing clients sending `seatCount: 1` retain compatible receipts and cancellation behavior; existing codes remain usable for active reservations. Never rewrite an already-applied migration.

### FR-06 — Concurrency

Concurrent reservations shall not oversell; each request either reserves its complete quantity or fails without partial writes. Reservation/cancellation races shall preserve inventory conservation. Tests shall allow legitimate ordering differences rather than assume which request wins.

### FR-07 — React quantity and confirmation

The form shall default to one and provide a labelled, keyboard-operable control for integer quantities 1–5. Send quantity as a JSON number; reject empty, fractional, or out-of-range input before submission. Preserve event selection and search behavior. Disable conflicting reservation/cancellation actions while pending.

Show success only after a successful 201 receipt; display confirmed quantity, reservation ID, and private cancellation code. Refresh D1-backed availability after successful reservation/cancellation. A refresh failure after booking shall retain the receipt and distinguish booking success from refresh failure. Network uncertainty shall not trigger automatic replay of a reservation request.

### FR-08 — Errors and accessibility

Distinguish invalid input, unknown event, insufficient seats, invalid/reused cancellation credentials, server failure, and network failure. Controls shall have accessible names, visible focus, logical tab order, and no keyboard trap. Search, selection, quantity, submission, confirmation access, and cancellation shall work without a mouse.

Feedback shall be programmatically announced and not rely on color alone. Private codes shall not enter browser persistent storage and shall be cleared from the current receipt after successful cancellation.

### FR-09 — Unchanged features and boundaries

Preserve D1-backed event listing/detail shapes; trimmed case-insensitive title-substring search and empty states; admin authorization/event validation; KV configuration, announcements, and fallback behavior; same-origin `/api/*`; safe React text rendering; and browser/Worker/D1/KV separation. KV shall not store authoritative inventory. Keep separate strict TypeScript projects and build generated assets rather than editing them manually.

### FR-10 — Security and privacy

Preserve unpredictable cancellation codes, server-side hash-only storage, constant-time admin credential checks, prepared SQL, and non-sensitive errors. Secrets, raw codes, customer email, and other private data shall not enter Git, logs, screenshots, PRs, Wiki, or test evidence.

## 4. API contract

Existing error envelope: `{ error: string }`.

### POST /api/reservations

Request fields remain `eventId`, `email`, and required `seatCount`.

- **201:** `{ reservationId, cancelToken, seatCount }`; quantity equals accepted and stored quantity.
- **400:** invalid quantity/type/omitted quantity, invalid event ID/email, malformed/non-object JSON, or unsupported content type. No silent default or coercion.
- **404:** otherwise valid request naming unknown event; `Event not found`.
- **409:** insufficient seats, including zero; `Not enough seats available`.
- **500:** unexpected failure; `Internal server error` without sensitive detail.
- **405:** unsupported method on the existing route.

Validation precedes event lookup, so invalid input naming an unknown event returns 400.

### POST /api/reservations/:id/cancel

Request remains `{ cancelToken }`.

- **200:** `{ status: 'cancelled' }`.
- **404:** unknown reservation or missing/malformed/wrong/reused code; `Reservation not found`.
- **400:** malformed/non-object JSON or unsupported content type.
- **500:** unexpected server failure.
- **405:** unsupported method.

Client-supplied cancellation quantity shall not control restoration.

### Unchanged routes

- GET /api/events: 200 `{ events: [...] }`.
- GET /api/events/:id: 200 event or 404.
- GET /api/config: 200 public configuration and announcement.
- POST /api/admin/events: 201 for authorized valid input; 401 unauthorized; 400 for authorized invalid input.
- GET /api/health: preserve status/version shape; an approved v1.1 release reports its actual application version.

No new endpoint is required.

## 5. Measurable acceptance criteria

All criteria below are **proposed; NOT RUN for v1.1**. Use fresh isolated local Worker/D1 fixtures and synthetic identities. Capture database pre/post state. Never run mutation suites against production.

### AC-01 — Accepted quantities

For each q in {1,2,3,4,5}, create a fresh capacity-10 event. Expect one 201, one active row storing q, receipt quantity q, and inventory 10 - q. Valid cancellation returns 200 and restores 10. Covers FR-01–04.

### AC-02 — Invalid quantity matrix

Individually test omitted quantity, null, true, false, "1", "3", empty string, empty array, empty object, 0, -1, 6, 2.5, and 1000000. Each API request returns 400 with unchanged inventory and reservation-row count.

Unit tests additionally reject undefined, NaN, and positive/negative infinity; these are not ordinary JSON numeric values. Malformed wire representations return 400. Covers FR-01.

### AC-03 — Exact inventory boundaries

- Remaining 3, request 3: 201; remaining 0; one three-seat reservation.
- Fresh remaining 2, request 3: 409; remaining 2; zero reservations.
- Fresh remaining 0, request 1: 409; remaining 0; zero reservations.
- Valid request for unknown event: 404; no rows created.

Covers FR-02–03.

### AC-04 — Batch failure atomicity

In isolated local D1, induce a deterministic insertion failure after the reservation decrement statement would execute. Expect failure, unchanged inventory, and no newly committed reservation.

Separately induce failure in cancellation's restoration statement. Expect failure, reservation still active, and unchanged inventory. Record the controlled failure method and database evidence; mocked responses alone do not prove D1 rollback. Covers FR-02–04.

### AC-05 — Cancellation security and reuse

Capacity 10; reserve 4; inventory becomes 6. Wrong code returns 404 and leaves inventory 6/status active. Correct code returns 200, restores 10, and marks cancelled. Reuse returns 404 with inventory 10. Unknown ID and missing/malformed codes return 404 without changes. Covers FR-04, FR-10.

### AC-06 — Legacy rows and client

Before the proposed local migration, create actual v1.0 fixtures: capacity 10, one active one-seat reservation, one cancelled legacy reservation, and remaining inventory 9.

After migration, both legacy rows have seat_count 1 through DEFAULT 1; IDs, hashes, statuses, timestamps, and inventory remain unchanged. Cancel the active legacy reservation: 200 and inventory 10. Cancel either already-cancelled reservation: 404, no change.

An unchanged v1.0 client request with seatCount 1 returns 201, original receipt fields, quantity 1, and one-seat decrement/restoration. Covers FR-05.

### AC-07 — Simultaneous group reservations

Run each case for **20 fresh-event rounds**, dispatching requests concurrently without awaiting earlier responses:

1. Capacity 5; two requests of 3: exactly one 201 and one 409; inventory 2; one active quantity-3 row.
2. Capacity 10; ten requests of 2: exactly five 201 and five 409; inventory 0; five active rows totalling 10.
3. Capacity 1; two requests of 1: exactly one 201 and one 409; inventory 0; one active row.

No unexpected 500 or negative inventory is acceptable. Winner identity is unspecified. Record quantities and outcomes. Covers FR-02–03, FR-06.

### AC-08 — Concurrent duplicate cancellation

Capacity 10; reserve 4; inventory 6. Dispatch ten simultaneous cancellations of the same reservation with its valid private code. Exactly one 200 and nine 404 responses; inventory 10; one cancelled row. Repeat 20 fresh-event rounds. Covers FR-04, FR-06.

### AC-09 — Reservation racing cancellation

Capacity 5; existing active reservation of 3; inventory 2. Concurrently cancel it and request a new reservation of 3.

- Cancellation first: both succeed; inventory 2; only new quantity-3 reservation active.
- Reservation first: new reservation returns 409; cancellation returns 200; inventory 5; no active reservations.

Only these final outcomes are permitted. Repeat 20 fresh-event rounds and verify conservation. Covers FR-03–04, FR-06.

### AC-10 — React interactions and errors

Verify default 1; submission of 3 and 5 as numbers; rejection of empty/0/6/2.5 without an API call; no submission without selected event; no confirmation before 201; received quantity in confirmation; pending actions prevent duplicate submission; 400/404/409/500/network/malformed-receipt failures are not shown as successful new reservations; receipt retained if post-success refresh fails; successful cancellation clears private receipt and refreshes inventory. Covers FR-07–08.

### AC-11 — Real browser and keyboard journey

Against real local Worker/D1 with capacity 10: search, select, reserve 3, observe 7, cancel, observe 10. Complete the functional journey by keyboard. Verify accessible labels, visible focus, announcements, confirmation access, no trap, and readable errors. Record browser/version, commit, observed HTTP statuses, inventories, and redacted evidence. Covers FR-07–09.

### AC-12 — Unchanged features

Search " concert " matches a mixed-case concert title; nonexistent term yields no matches. Event list/detail shapes remain compatible. Missing/wrong admin authorization returns 401; valid authorization and valid local event data returns 201. Valid KV configuration/announcement displays correctly; missing/malformed optional configuration retains defined fallbacks. Injection-like titles render as inert text. Covers FR-09–10.

### AC-13 — Schema and privacy checks

Demonstrate valid stored integer quantities, legacy DEFAULT 1, and rejection of out-of-range/null/non-integral stored quantities through chosen schema constraints and validation boundaries. Verify hash-only code storage, reuse protection, prepared statements, no privileged browser credentials, no private-code persistence, and redacted diagnostics. Covers FR-03, FR-05, FR-10.

### AC-14 — Recovery compatibility

Rehearse recovery locally with an active four-seat reservation and a cancelled legacy reservation. Preserve all rows and quantities. Group cancellation restores four exactly once; legacy cancelled row remains cancelled. No reservation is lost, duplicated, or reactivated. Unchanged v1.0 cancellation restoring one fails this criterion. Covers FR-04–05 and recovery gates.

## 6. Verification and evidence requirements

Required future verification:

- Unit: quantity/type validation and isolated logic.
- UI: inputs, confirmation, pending/errors, safe rendering, accessible interactions.
- Integration: real local HTTP contract and atomic D1 behavior.
- Regression: legacy migration, one-seat clients, search/admin/KV.
- Concurrency: AC-07–09 and exact numerical assertions.
- Security: authorization, code secrecy/reuse, injection resistance, evidence hygiene.
- Browser: actual local end-to-end and keyboard journey.
- Engineering: separate Worker/client/test TypeScript checks and React build.

Use project npm scripts. Additional fault-injection/migration harnesses belong in subsequently approved plan/tasks, not this draft-save action.

For each criterion record requirement IDs, tested commit, environment/tool versions, fixture setup, command/procedure, expected versus actual result, passed/failed/blocked/not-run status, redacted evidence path, and reviewer. Link requirements, tasks, tests, and evidence through docs/traceability-matrix.md. Synchronize relevant test/browser/security/evolution/release/rollback documents in later authorized work; Wiki summaries must retain provenance.

**Current v1.1 verification: NOT RUN.** Historical v1.0 local browser/CI results do not establish v1.1 correctness or production approval.

## 7. Approval, review, CI, and release gates

### GATE-01 — Baseline and requirements

Before implementation:

- Complete instructor-supervised v1.0 baseline review/production release requirements, or obtain a recorded instructor decision about sequencing.
- Record verified baseline commit/tag, deployed version, read-only smoke evidence, and approved legacy test-data provenance.
- Resolve outstanding baseline/security findings.
- Obtain formal CHG-001 and specification approval, including DEC-01–04.
- Complete reviewed impact analysis.
- Create the authorized feature branch before source/migration changes.
- Generate and approve plan/tasks on that branch.

### GATE-02 — PR and CI

Before merge, required typecheck/build/unit/UI/integration/regression/concurrency/security checks must pass for the exact candidate revision. Mutation CI uses ephemeral local D1/KV without production credentials.

A designated human reviewer other than the author must approve, following course requirements with an instructor or assigned reviewer where applicable. AI review is supplementary. Resolve failures/material findings and renew review for material revisions.

Configure and verify branch protection or equivalent repository rules when available; otherwise document the limitation and enforce a human-reviewed process. A workflow file alone proves neither passing CI nor protection. Complete traceability and redacted evidence.

### GATE-03 — Production release

Merge and green CI do not authorize deployment. Require recorded approval naming release commit, scope, owner, migration order, compatible Worker/assets, protected production environment, and recovery plan.

Verify committed dependency lockfile, build artifacts, D1 Time Travel bookmark, backup policy, legacy compatibility, and safe schema/application transition before separately authorized remote actions. Production deployment must use a protected environment with human approval.

After deployment, run only approved read-only smoke for page/assets, health, events, and configuration against the identified HTTPS URL. Production mutation test suites remain prohibited. Failed smoke or integrity/security concerns block release acceptance and require a human recovery decision.

## 8. Rollback and group-data preservation

Before release, document and locally rehearse:

1. **Expanded schema without group data:** rollback only after compatibility review verifies actual data and behavior.
2. **Existing group reservations:** never blindly deploy unchanged v1.0 code. Prefer an approved quantity-aware corrective release, or compatible rollback build preserving quantities and full cancellation restoration.
3. **Write containment:** define an approved pause/containment procedure preserving data; do not improvise deletion or schema reversal.
4. **Database restore:** preserve and reconcile reservations and cancellations after the bookmark before restoring. Time Travel can lose legitimate newer transactions or revive cancelled reservations.
5. **Authorization:** remote rollback, restore, and data-changing reconciliation require explicit human permission.
6. **Acceptance:** prove preservation and quantity-aware cancellation locally, then perform read-only production smoke after approved recovery.

Never drop group quantities, overwrite applied migrations, or assume code rollback is safe for evolved data.

## 9. Approval record and current limitations

- Draft-save permission: Telegram message 298, 2026-11-30 23:28 Asia/Ulaanbaatar; **save only, not formal approval**.
- CHG-001 formal approval: **PENDING**.
- Specification formal approval and DEC-01–04: **PENDING**.
- Verified/reviewed v1.0 production baseline and supervised release: **PENDING**.
- Plan/tasks approval: **PENDING**.
- Independent human PR review and candidate CI: **PENDING**.
- Release/recovery authorization: **PENDING**.
- v1.1 implementation, migration, tests, and deployment: **not authorized by this document**.

Record actual approver, date, decision reference, and approved revision when each formal gate is granted. This draft is not an approval or a claim of executed testing.
