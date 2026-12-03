# Change Request CHG-001

## Project
Global Event Ticket Reservation System

## Requested Change
Upgrade the reservation system from Version 1.0 to Version 1.1.

## Current Behavior — Version 1.0
Users can reserve exactly one seat per reservation.

## Requested Behavior — Version 1.1
Users can reserve between 1 and 5 seats in a single reservation.

The selected quantity must be a whole number.

## Reason for Change
Allow customers to reserve tickets for small groups without creating multiple separate reservations.

## Affected Components

- React and TypeScript frontend
- Cloudflare Worker API
- Input validation
- Reservation and cancellation logic
- Cloudflare D1 database schema
- Unit, UI, integration, regression, and concurrency tests
- Security checks
- CI/CD pipeline
- Documentation and Project Wiki

## Expected Behavior

1. Users can select 1–5 seats.
2. Invalid quantities are rejected.
3. Successful reservations decrease inventory by the selected quantity.
4. Cancellation restores the full reserved quantity.
5. Existing Version 1.0 reservations remain valid.
6. Concurrent reservations cannot oversell tickets.

## Risks

- Incorrect inventory calculations
- Database migration incompatibility
- Double restoration during cancellation
- Regression of existing Version 1.0 functionality

## Approval Status

**DRAFT FOR STUDENT REVIEW — additional approval waived according to student's report of instructor guidance**

The student reports the professor does not require additional external approval. This records a reported course-process waiver, not a fabricated independent review. The v1.1 specification/acceptance criteria still require an explicit student decision before changes are merged; no v1.1 production migration is authorized by this draft.

**Updated v1.0 prerequisite (2026-12-03):** `v1.0.0` at commit `6d31964` was deployed to the dedicated Ticket Capstone Cloudflare account. The live `/api/events`, `/api/config` and asset routes were verified, as were six read-only smoke tests. A dedicated historical one-seat reservation `res-29a63ffd-4c51-46c4-9c60-41ab075772cd` was created for compatibility testing; its event's remaining seats fell from 5 to 4. The cancellation secret is retained privately. See `docs/deployment-report.md`. This does **not** prove v1.1 works or mean a future production migration may run without a new release safety check.
