# Global Event Ticket Reservation System
## Architecture — Version 1.0

**Project:** Software Engineering Capstone
**Student:** Mariia Ipatova
**Student ID:** 2024059
**Status:** Version 1.0 architecture documentation

### 1. React and Cloudflare Worker Communication

The application uses React and TypeScript for its frontend.

The HTML entry point is `public/index.html`. It loads the compiled React application, whose entry point is `client/main.tsx`.

The main user interface is implemented in `client/App.tsx`, while `client/api.ts` contains typed functions for communicating with the backend.

React sends HTTP requests to same-origin `/api/*` endpoints. These requests are handled by the Cloudflare Worker in `src/index.ts`.

The frontend does not access D1 or KV directly.

### 2. Cloudflare Worker and D1

Cloudflare D1 is the application's relational database.

The Worker accesses D1 through the `DB` binding defined in `wrangler.jsonc`.

The database stores event information, available inventory, and reservation records.

`src/services/events.ts` retrieves events using prepared SQL statements.

`src/services/reservations.ts` handles reservation creation and cancellation.

### 3. Reservation and Inventory Decrease

Version 1.0 supports exactly one seat per reservation.

When a user submits a valid reservation, React sends a POST request to `/api/reservations`.

The Worker validates the request and calls the reservation service.

The reservation service uses an atomic D1 batch with a conditional inventory update and reservation insertion.

The event's `remaining_seats` value decreases by one only when inventory is available.

A successful reservation returns HTTP 201, a reservation ID, and a private cancellation code.

### 4. Cancellation and Inventory Restoration

To cancel a booking, React sends the reservation ID and private cancellation code to the Worker.

The Worker hashes the provided code and calls the cancellation service.

The service conditionally changes the reservation status to `cancelled` and restores one seat through an atomic D1 batch.

The conditional update prevents the same reservation from restoring inventory more than once.

After cancellation, React retrieves the updated event information.

### 5. Cloudflare KV Configuration

Cloudflare KV stores public application configuration.

The Worker accesses KV through the `APP_KV` binding.

`src/services/config.ts` retrieves configuration values, including the site name, supported locales, and public announcement.

React accesses this information through the `/api/config` endpoint.

KV is not used as the authoritative store for ticket inventory.

### 6. React Compilation

The application uses esbuild to compile React TSX and TypeScript into browser-compatible JavaScript.

The command `npm run build` generates:

`public/assets/app.js`

Cloudflare Workers serves the compiled JavaScript and other static assets.

The generated bundle must not be edited manually.

### 7. GitHub Actions and CI/CD

The repository contains a GitHub Actions workflow in `.github/workflows/ci-deploy.yml`.

The CI workflow runs automated checks, including TypeScript validation, frontend compilation, unit tests, UI tests, and local integration, regression, concurrency, and security tests.

A successful CI run helps verify the application before a change is accepted.

Production deployment is a separate, approval-gated operation. Passing CI does not authorize deployment.

Any production migration or release requires explicit human approval according to the project's engineering rules.

### 8. Architecture Summary

React + TypeScript
→ Same-origin HTTP API
→ Cloudflare Worker
→ D1 database for events and reservations
→ KV for public configuration

The Version 1.0 architecture separates the frontend, backend, database, and configuration storage.

The application has been tested locally, and GitHub CI has previously passed. Production deployment has not been verified or authorized.

Version 1.1 group reservations remain outside the approved implementation scope.