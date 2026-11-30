# Global Event Ticket Reservation System — Full-Stack Starter v1.0

**React + TypeScript (TSX) + CSS · Cloudflare Workers + D1 + KV · GitHub Actions CI/CD · Spec Kit + OpenClaw main-agent project rules + Wiki**

This is an **instructor-prepared v1.0 starter** for the six-session November 23–December 9, 2026 SE Capstone. It implements the proposed API contract and v1.0 React UI described in the attached v5 course handout. The **one-seat limit is intentional**. Upgrade to v1.1 (1–5 seats) **only after approving CHG-001 and creating a feature branch**.

> **Verification status:** The files were generated and statically inspected in the packaging environment. The environment could not access the npm registry or a Cloudflare account. `npm install`, TypeScript/Vitest, Wrangler local execution, browser booking, production CI/CD and remote deployment **have not been run or verified**. Do not report them as PASS until executed. See `START-HERE.md` and `docs/verification-status.md`.

## Quick start (Lab 0)

Requirements: Node 22, npm, Git, Wrangler/Cloudflare account; OpenClaw, Spec Kit and Obsidian are separate classroom tools.

```bash
unzip global-ticket-capstone-starter-v1.zip
cd global-ticket-capstone
npm install                 # FIRST ONLINE RUN generates package-lock.json
# git add package-lock.json && git commit -m 'chore: lock dependencies' (after checking files)
cp .dev.vars.example .dev.vars
# Edit .dev.vars; set ADMIN_TOKEN to a random secret, e.g. dev-$(openssl rand -hex 16)
# Create Cloudflare resources if you need remote deployment:
# npx wrangler login
# npx wrangler d1 create ticket-db
# npx wrangler kv namespace create APP_KV
# Set the REAL IDs in wrangler.jsonc for remote use; 32 zero placeholders are local-only.
npm run generate-types
npm run typecheck
npm run build
npm run test:unit
npm run test:ui
npm run db:local
npm run seed:local
npm run dev
```

Open **http://127.0.0.1:8787/** and test search → select → reserve **one** seat → copy private cancellation code → cancel → refresh. This calls the **real local Worker and D1**, not test fixtures. `npm run dev` serves the React bundle from `public/assets/app.js`; source is in `client/*.tsx`.

**Separate terminal for API tests** (with local Worker still running):

```bash
# Export exactly the ADMIN_TOKEN used in .dev.vars to THIS shell (do not paste it into Git).
export ADMIN_TOKEN='your-actual-local-value'
export BASE_URL=http://127.0.0.1:8787
npm run test:integration
npm run test:regression
npm run test:concurrency
npm run test:security
```

Never run write-test projects against production. `tests/helpers/http.ts` blocks non-local creation of test events; production smoke has **GET requests only** and requires an explicitly provided HTTPS `BASE_URL`.

## API endpoints (v1.0)

| Method | Path | Expected status / shape |
|---|---|---|
| GET | `/api/health` | 200 `{status:'ok', version:'1.0.0'}` |
| GET | `/api/events` | 200 `{events:[{id,title,startsAt,remainingSeats}]}` |
| GET | `/api/events/:id` | 200 event, 404 unknown |
| GET | `/api/config` | 200 public config and announcement (KV) |
| POST | `/api/reservations` | 201 `{reservationId,cancelToken,seatCount:1}`, 400 invalid, 404 unknown, 409 sold out |
| POST | `/api/reservations/:id/cancel` | 200 cancellation, 404 unknown/bad/reused code |
| POST | `/api/admin/events` | 201 with correct Bearer ADMIN_TOKEN; otherwise 401 |

**No admin credential in browser files.** Cancellation tokens are randomly created once; only SHA-256 hashes are stored. `db.batch()` conditionally decrements stock and inserts a reservation atomically, and conditionally restores one seat on cancellation in v1.0. D1 remains authoritative. The UI never persists private cancellation codes in browser storage.

## Repository purpose

- `client/`, `public/`: React UI and compiled static assets; **do not hand-edit `public/assets/app.js`**.
- `src/`: Worker HTTP API, authorization, validation, D1 business logic, KV configuration and safe logging.
- `migrations/0001_initial_v1.sql`: **active baseline schema only**; `seeds/` loads local D1/KV data.
- `instructor/v1.1-reference/`: **inactive** migration and upgrade steps; intentionally outside `migrations/`.
- `tests/`: Vitest projects: unit, UI (jsdom), local HTTP integration/regression/concurrency/security, read-only remote smoke.
- `docs/labs/`: short six-session teaching checkpoints.
- `specs/` + `.specify/`: requirements and engineering principles; `docs/`: human-reviewed templates; `wiki/`: derived knowledge with provenance; `evidence/`: fill with redacted actual output only.
- `.github/workflows/ci-deploy.yml`: local CI on PR/push; protected, dispatch-only production CD.
- `AGENTS.md`, `skills/`: instructions for the existing OpenClaw **main** agent, not a new agent.

## Release safety

Do not copy `instructor/v1.1-reference/0002_seat_count_v11.sql` into active migrations until the approved Lab 2 feature branch. Never use `npm run db:remote`, `npm run db:seed:remote`, `npm run kv:seed:remote`, or `npm run deploy` without human permission. For production, set real Cloudflare IDs and secrets outside Git, record a D1 Time Travel bookmark, configure a **protected `production` GitHub environment**, and use only read-only smoke checks. Do not post screenshots showing private cancellation codes.

## Dependency-lock limitation

The packaging sandbox had no access to npm registry and no cached packages. Therefore **`package-lock.json` is not included**: generating a fake lockfile would cause `npm ci` to fail or make security claims unreliable. On the first network-connected setup run `npm install`, verify `npm ci` on a clean checkout, and **commit the real generated `package-lock.json`**. CI provides a first-run install fallback; CD demands the committed lock. Check available/current compatible versions at setup time.
