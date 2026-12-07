# CHG-002 — Individual Engineering Improvement: Reservation Request Contract Tests

**Student:** Mariia Ipatova (2024059)
**Project:** Global Event Ticket Reservation System v1.1
**Origin:** Individual improvement "Improving Automated Testing" selected in `docs/proposal.md`.
**Scope:** Automated tests only; no changes to the browser UI, Worker API, D1, KV, or deployed system.

## Problem and measurable improvement

Existing tests cover seat quantity boundaries, group booking, cancellation, and concurrency, but do not separately assert several malformed HTTP request-envelope cases. A malformed or incorrectly typed request must be rejected **without changing D1 inventory**.

## Proposed acceptance criteria

- IT-01: Malformed JSON reservation requests return HTTP 400, leaving inventory unchanged.
- IT-02: Non-JSON content type returns HTTP 400, leaving inventory unchanged.
- IT-03: JSON array instead of an object returns HTTP 400, leaving inventory unchanged.
- IT-04: Existing reservation tests and CI continue to pass.

Use a dedicated local D1 test event with a fresh unique ID. Do not send test writes to production. Tests must not print real secrets or cancellation codes.

## Process and approval

This is a distinct, measurable addition to the proposed automated-testing work, not the already completed mandatory group-booking feature. Review requirements and results in a separate feature PR; independent instructor approval/review, if required, must not be fabricated. Student authorized preparation of this work in chat; production deployment remains **not approved**.
