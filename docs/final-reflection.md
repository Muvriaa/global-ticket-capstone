# Final Engineering Reflection — Draft for Student Review

**Student:** Mariia Ipatova (2024059)  
**Project:** Global Event Ticket Reservation System  
**Course:** Software Engineering Capstone  
**Status:** Draft based on repository evidence; the student must review and approve this first-person reflection before submitting.

## Project development and key engineering lesson

I developed the Global Event Ticket Reservation System using a React and TypeScript frontend, a Cloudflare Worker API, Cloudflare D1 for ticket inventory, and KV for application configuration. The project began with a single-seat reservation workflow in Version 1.0 and evolved into Version 1.1, where a customer can book between one and five seats at a time.

The most important engineering lesson was that a seemingly small feature, such as choosing a ticket quantity, changes several layers of a system. The React form, API validation, database schema, reservation transaction, cancellation logic, and tests must all agree. The additive D1 migration used `seat_count` with a default of one to preserve earlier reservations.

## Verification, failures and correction

The project uses unit, React UI, Worker/D1 integration, regression, concurrency, and security testing. React UI tests and local API/D1 tests answer different questions; neither replaces testing the complete user journey in an actual browser. The repository also documents a test-helper mistake where a default argument concealed an omitted `seatCount` field. Correcting that test improved confidence that invalid requests really return HTTP 400 instead of creating reservations.

For my individual engineering improvement, I extended automated request-contract testing. Three new local integration tests cover malformed JSON, an incorrect content type, and a top-level JSON array. Each test checks both the error response and that D1 inventory stays unchanged. The change was submitted in PR #24, passed GitHub Actions CI, and merged into `main`.

## Responsible release and maintenance

The v1.1 release was supported by a database compatibility check, a controlled production deployment, a release tag, and GET-only production smoke tests. Later source changes are not necessarily deployed just because they have passed CI or merged into GitHub. The project also contains security and observability work to avoid logging sensitive identifiers and to distinguish expected request failures from internal server errors.

## Limits and future improvement

Passing CI is not the same as independent human code review, a completed real-browser defense, or proof of a production release for the latest `main` commit. These outcomes need separate evidence. If I continued the project, I would prioritize stronger approval/release traceability and more automated end-to-end browser coverage.

## Evidence

See [Lab 6 evidence register](labs/Lab6-portfolio-evidence.md), [deployment report](deployment-report.md), [incident report](incident-report.md), and [PR #24](https://github.com/Muvriaa/global-ticket-capstone/pull/24).

> Student review needed: revise the first-person wording to reflect what you personally learned and demonstrated. This text is an evidence-grounded starting draft, not a claim that the student already approved it.
