# Architecture Decisions

Link to reviewed `../docs/architecture.md` and code; explain tradeoffs once observed.

## 2026-11-30 — Session 1 v1.0 architecture and verification lessons

### Governance

The [constitution branch records human ratification of constitution v1.0.0](https://github.com/Muvriaa/global-ticket-capstone/blob/83e71bf4ecb69e2c368300b937fb3fc8b33ff8c0/.specify/memory/constitution.md). Its existing approved-principles summary is absent from this branch and must be preserved when PR #1 is integrated; this section does not replace or rewrite it. Ratification does not imply PR approval, approval of the draft v1.0 specification, or production authorization.

### Observed architecture

`public/index.html` → `client/main.tsx` → `App` in `client/App.tsx`
→ typed same-origin calls in `client/api.ts` → `src/index.ts`
→ D1 through `DB`, or public configuration through `APP_KV`.

- **Typed frontend and API boundary:** React owns the mounted UI. `client/search.ts` performs case-insensitive client-side title filtering. Browser code does not access D1/KV directly. TypeScript helps maintain contracts; runtime validation in `src/validation.ts` remains necessary for untrusted requests.
- **D1 inventory authority:** `migrations/0001_initial_v1.sql` stores events, remaining inventory, and reservations. `src/services/reservations.ts` uses prepared SQL and conditional atomic `DB.batch()` operations to decrement one seat and insert a reservation, or cancel an active matching reservation and restore one seat. This avoids relying on browser counters; static inspection does not prove concurrency correctness.
- **KV separation:** `src/services/config.ts` supplies public configuration and announcements. KV is not inventory authority.
- **Privacy boundary:** cancellation uses the reservation ID and private code; the Worker hashes the code for matching. The UI holds the code temporarily, not in persistent browser storage. Never copy private codes or customer information into Wiki evidence.
- **Build and delivery:** `package.json` builds `client/main.tsx` with esbuild into generated `public/assets/app.js`. Binding types are connected through `src/types.ts`; generated `worker-configuration.d.ts` is not independently reviewed by this update. Vitest separates test projects. `.github/workflows/ci-deploy.yml` declares CI and a separate production deployment job; its presence does not prove current checks or configured protection.

### Why end-to-end evidence matters

`tests/unit/validation.test.ts` checks isolated validation. `tests/ui/App.test.tsx` mocks the client API, so its passing tests cannot establish real Worker routing, D1 mutations, KV bindings, or deployed assets. Local browser and HTTP integration evidence must connect those layers; CI verifies its own tested revision and environment.

The Session 1 browser report records inventory **35 → 34 → 35**, supporting one-seat booking and restoration for that observed journey. Its four recorded negative cases cover nonexistent search, missing selection, empty email, and malformed email—not invalid cancellation credentials or network failure.

Historical CI success is reported for `60eda72`; current-head checks and human PR reviews remain unverified. No production deployment is reported. Single-seat behavior remains the baseline; v1.1 requires separate approval and a feature branch.

### Sources and review boundaries

See [[sources/source-index]] for pinned architecture (`482c2c7`), browser evidence (`3c451f6`), constitution (`83e71bf`), and inspected code (`2a70a26`). These are documentation/source observations, not new execution results. Architecture and browser PRs are reported open; this summary does not promote them to reviewed or merged evidence.
