# Incidents and Fixes

## INC-001 — Pre-release local CI fixture failure (2026-12-03)

[INC-001 report](../docs/incident-report.md) documents an actual failing v1.1 integration assertion: HTTP 201 received where the test expected HTTP 400. The `reservation(eventId, seatCount = 1)` helper silently converted the test's `undefined` argument to 1; it was not an API validator defect. Correcting the test to omit the JSON key explicitly produced a green rerun.

- [Failing CI run](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47136934910)
- [Corrected CI run](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47137209209)
- Lesson: a negative API test must inspect **what it sent on the wire**, not just the test function argument. A helper default can completely change the expected behavior.

This was **a development/CI incident**, with no evidenced production customer impact. Do not claim it was an intentional production outage or that production was deliberately broken.
