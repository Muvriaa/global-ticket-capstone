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

**DRAFT — Not yet approved**

No Version 1.1 implementation or database migration is authorized by this document.

The verified Version 1.0 release baseline and instructor-supervised production release remain pending.
