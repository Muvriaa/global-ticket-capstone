# Global Event Ticket Reservation System
## Software Engineering Capstone Proposal

**Student:** Mariia Ipatova  
**Student ID:** 2024059  
**Date:** November 30, 2026

### 1. Product Vision

The goal of this project is to develop a reliable full-stack event ticket reservation application. Users will be able to discover available events, reserve tickets, and cancel their reservations through a simple web interface.

### 2. Target Users

- Event customers who want to browse and reserve tickets.
- Event administrators who manage event information and availability.

### 3. Version 1.0 — Baseline Features

The initial version of the application supports:

- Browsing available events.
- Searching events by title.
- Reserving one seat per reservation.
- Viewing reservation confirmation details.
- Cancelling a reservation using a private cancellation code.

The Version 1.0 application has been tested locally using React, Cloudflare Workers, D1, and KV.

### 4. Version 1.1 — Planned Improvements

Version 1.1 will introduce:

- Reservations for 1–5 seats.
- Updated React user interface.
- Updated Cloudflare Worker validation.
- A backward-compatible D1 database migration.
- Preservation of existing reservations.

These features are planned and have not yet been implemented.

### 5. Individual Engineering Improvement

**Selected improvement: Improving Automated Testing**

My individual contribution will focus on improving automated testing to increase the reliability of the reservation system.

Planned activities include:

- Expanding validation tests.
- Testing reservation and cancellation error scenarios.
- Testing insufficient-seat responses.
- Verifying that changes do not break existing functionality.
- Supporting regression testing for Version 1.1.

### 6. Testing Strategy

The project will use:

- Unit testing.
- React UI testing.
- API integration testing.
- Regression testing.
- Security testing.
- Local browser acceptance testing.

Initial local results:

- 13 unit tests passed.
- 5 UI tests passed.
- React build completed successfully.
- TypeScript typecheck passed.
- Health, events, and configuration APIs returned HTTP 200.
- Browser reservation and cancellation flows were successfully tested.

### 7. Main Risks

Potential risks include:

- Incorrect ticket inventory after reservations or cancellations.
- Invalid user input.
- Exposure of private cancellation codes or administrator secrets.
- Failed CI/CD workflows.
- Database schema compatibility problems.
- Vulnerabilities in project dependencies.

### 8. Development Environment

The project uses:

- React and TypeScript.
- Cloudflare Workers.
- Cloudflare D1 and KV.
- GitHub Actions for CI/CD.
- OpenClaw main agent.
- Spec Kit.
- Obsidian project Wiki.

### 9. Repository

GitHub repository URL: https://github.com/Muvriaa/global-ticket-capstone

### 10. OpenClaw Project Path

`/Users/ipatovamariia/Downloads/global-ticket-capstone`

The existing OpenClaw `main` agent will be reused for this project, with project-specific instructions and documentation.

## Conclusion

The Global Event Ticket Reservation System provides a working Version 1.0 foundation for the Software Engineering Capstone project.

The next development stage will focus on maintaining system reliability, improving automated testing, and preparing the planned Version 1.1 functionality according to the approved project requirements.