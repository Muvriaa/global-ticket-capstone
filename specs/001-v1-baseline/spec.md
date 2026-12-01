# Specification 001 — Full-Stack v1.0 Baseline

**Status:** DRAFT — Pending human review and approval.

## 1. Goal

Build a working Global Event Ticket Reservation System.

Users must be able to search events, reserve one seat, and cancel a reservation using a private cancellation code.

## 2. Functional Requirements

- **FR-01:** The browser retrieves events from the Worker API.
- **FR-02:** Users can search events by title.
- **FR-03:** Users can select an available event.
- **FR-04:** Users can reserve exactly one seat.
- **FR-05:** A successful reservation returns an ID and a private cancellation code.
- **FR-06:** Users can cancel a reservation using the ID and code.
- **FR-07:** Availability is refreshed from D1 after a reservation or cancellation.
- **FR-08:** The application retrieves configuration from KV.
- **FR-09:** Administrative endpoints require authorization.

## 3. Acceptance Criteria

- **AC-01:** `GET /api/events` returns real D1-backed events.
- **AC-02:** Typing a keyword filters events by title.
- **AC-03:** A valid one-seat booking returns HTTP 201.
- **AC-04:** Reservation decreases remaining inventory by one.
- **AC-05:** A valid cancellation restores one seat.
- **AC-06:** Invalid cancellation credentials do not restore inventory.
- **AC-07:** Browser API errors are displayed clearly.
- **AC-08:** React UI and Worker build/typecheck checks pass.

## 4. Out of Scope

- Group reservations of 2–5 seats
- Online payments
- User account registration
- Browser admin dashboard
- Full-text or vector search

## 5. Evidence

All acceptance claims require actual test results.

Record failures and unverified requirements explicitly.

This specification is an initial proposal for verification. Human approval is pending.

## 6. Observed v1 API contract — 2026-12-01 verification, not approval

Provenance: base commit `2a70a26592cd8e8e35c4267fdf0876750154e0a8`; unchanged application source. See [local report](../../docs/v1-local-baseline-verification.md) and [traceability](../../docs/traceability-matrix.md). This records existing behavior, introduces no new requirement, and does not approve this draft.

All API responses are JSON. Errors use `{error:string}`. Browser calls same-origin `/api/*`; D1 is authoritative and KV supplies public configuration.

| Method/path | Request | Existing successful response | Existing rejection behavior |
|---|---|---|---|
| GET /api/health | none | 200 `{status:"ok",version:"1.0.0"}` | other method 405 |
| GET /api/events | none | 200 `{events:EventView[]}` | other method 405 |
| GET /api/events/:id | none | 200 EventView | unknown 404, other method 405 |
| GET /api/config | none | 200 `{siteName:string,supportedLocales:string[],announcement:string|null}` | other method 405 |
| POST /api/reservations | JSON `{eventId:string,email:string,seatCount:1}` | 201 `{reservationId:string,cancelToken:string,seatCount:1}` | invalid input 400, unknown event 404, sold out 409 |
| POST /api/reservations/:id/cancel | JSON `{cancelToken:string}` | 200 `{status:"cancelled"}` | unknown/bad/reused code 404 |
| POST /api/admin/events | Bearer ADMIN_TOKEN; JSON `{title:string,startsAt:string,capacity:number}` | 201 EventView | missing/wrong token 401, invalid input 400 |

EventView: `{id:string,title:string,startsAt:string,remainingSeats:number}`. Cancellation code is 128 random bits represented by 32 lowercase hexadecimal characters; only its SHA-256 hash is stored. Exact code values must never enter evidence. Reservation consumes one seat; valid cancellation restores it once. Mutation bodies require JSON; Worker input validation is authoritative. Unexpected internal errors produce 500 without raw exception detail.

Source: `src/index.ts`, `src/validation.ts`, `src/auth.ts`, `src/services/*` and `client/api.ts`. Not every statically documented rejection branch was exercised; evidence distinguishes runtime tests from inspection. Group seats remain out of scope. No approval is inferred from tests or merged PR #2.
