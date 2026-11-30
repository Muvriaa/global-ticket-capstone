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
