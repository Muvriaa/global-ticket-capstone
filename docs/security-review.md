# Lab 5 — Security and Browser/Worker Privacy Review

**Review date:** 2026-12-03
**Target:** Version 1.1 React + TypeScript / Cloudflare Worker, D1, KV
**Status:** Source review and [successful local CI run 47144804993](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47144804993) are evidenced for `feature/lab5-safe-observability`. Student reported a successful local Safari retest (three-seat reserve/cancel) on 2026-12-04. The privacy-safe logging hardening is **not deployed to production**. No independent security audit is claimed.

## Risk and verification matrix

| Check | Observed source / test evidence | Status / limitation |
|---|---|---|
| Admin authentication | `src/auth.ts` denies missing secrets and incorrect Bearer credentials. `tests/security/auth.test.ts` checks 401 on local Worker. | Verified by earlier CI; after this branch's changes rerun security CI |
| Constant-time equality | `crypto.subtle.timingSafeEqual` after length check in `src/auth.ts` | Verified by code inspection. Length check means length differs timing-wise; not full side-channel proof |
| Cancellation authorization | 128-bit random token is hashed with SHA-256; D1 matches hash and `status='active'`. Reuse/wrong-token tests return 404 and do not double-restore. | Existing local security suite passed |
| Seat input validation | `src/validation.ts`: strict integer `seatCount` 1–5; omitted/invalid value is 400. `client/App.tsx` validates UI input too. | Existing local unit/API/UI tests passed |
| SQL injection | `src/services/events.ts` and `src/services/reservations.ts` use prepared/bound D1 queries, not string interpolation of user input. | Source inspection, not a penetration test |
| Inventory integrity | `src/services/reservations.ts` uses D1 `batch()`, conditional update, and stored count for cancellation; local concurrency and regression suites passed. | Existing automated tests; production mutation testing prohibited |
| Browser text safety | JSX renders server event titles as text, not raw HTML; `tests/ui/App.test.tsx` includes malicious-title XSS fixture, no created `img`. | UI test passed; CSP is not separately verified |
| Secrets in browser | `client/App.tsx` keeps cancellation code in temporary React state and removes it after successful cancel. Admin secret is a Worker binding; `.dev.vars` is Git-ignored. | Based on source; full bundle/string and Git secret scans not yet recorded |
| Sensitive log data | Pre-Lab-5 `src/logging.ts` logged raw path and could include untrusted route identifiers. New branch normalizes URLs, adds server-generated `X-Request-ID`, and logs no bodies/headers. Unit tests verify redaction and `409` vs `500` classification. | **CI verified; local browser retest student-confirmed.** Actual sanitized runtime log lines not provided; production deployment requires separate approval |
| Environment separation | CI writes a disposable `.dev.vars` and runs against localhost; `tests/helpers/http.ts` rejects non-local HTTP writes. | Configuration/source inspection; Cloudflare production credential comparison not independently proved |
| Accessibility | React fields have labels, status with `aria-live`, focus styles in CSS; browser test included three-seat booking. | Manual keyboard navigation and narrow-screen testing **not yet evidenced** |
| Dependency risk | **2026-12-04 student-supplied fresh audit:** `npm audit --omit=dev` found **0** production dependency vulnerabilities; full `npm audit` reported **6** dev-tool package entries (1 moderate, 3 high, 2 critical) in Vitest/Tinypool/MiniFlare/Wrangler/ws. See [detailed audit](dependency-audit-2026-12-04.md). | Remaining dev-tool risks are open; intentional compatible updates and reviewed risk decision required, **not** `npm audit fix --force` |

## Explicit threat model and residual risks

- The shared administrative Bearer token is a simplified teaching mechanism: **no customer accounts, roles, MFA, or per-customer authentication**. Treat token theft or accidental client inclusion as high impact.
- A cancellation code is a bearer credential: anyone with the ID and token can cancel. Keep it private, never in links/URLs/logs/commits/screenshots.
- The browser retains the cancellation code only during the live session; refreshing loses it unless the user copied it. A screenshot of a receipt may expose it.
- Route names, HTTP codes, latency and random request IDs help support diagnose errors without capturing customer emails or private codes. Unknown paths must be logged under safe generic templates.
- Ordinary HTTP 409 means a **capacity conflict**; HTTP 500 indicates an unexpected **server error**. Do not count all 4xx as server incidents.
- A production rollback to Version 1.0 after group bookings is unsafe. See [rollback plan](rollback-plan.md).
- **Do not interpret passing CI as a full penetration test or accessibility certification.**

## Lab 5 checks / evidence needed

1. CI on branch passed, and student confirmed the local browser still works. Preserve the required human code-review record before or at merge; never silently deploy to production.
2. Local unit tests verify `X-Request-ID` and redacted route names; a real sanitized request-log transcript remains an evidence gap. Keep test-only data and never record secrets.
3. Open browser locally using only keyboard, then narrow viewport; record observed PASS/FAIL rather than assuming.
4. **Audit completed 2026-12-04:** zero production dependency findings, six dev-tool entries. See [audit report and proposed mitigations](dependency-audit-2026-12-04.md). A tested dependency-update branch and explicit residual-risk decision are still required.
5. Use `npx wrangler tail` only for read-only operations after checking privacy; don't display or save request payloads, production secrets, private codes or emails.

## Security dependency closeout — 2026-12-07

**Superseding update for the dependency-risk row and Lab 5 item 4 above:** PR [#22](https://github.com/Muvriaa/global-ticket-capstone/pull/22) was merged to `main` at `956b2ae`. The project now declares `wrangler` `^4.171.0`, `vitest` `^5.1.2`, and `esbuild` `^0.28.2`, with an updated `package-lock.json`. The student reported `npm audit` and `npm audit --omit=dev` each returning **0 vulnerability entries** after the updates. The student reported successful local typecheck, build, unit, UI, migration, integration, regression, concurrency, and security suites. The PR clean-install GitHub Actions `ci-deploy` run [47766273034](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47766273034) completed **successfully**.

These are current dependency-audit results, not a full penetration test or guarantee of future security. The student encountered a macOS ARM64 `workerd` installation/signature issue during the local upgrade, repaired the local executable without committing `node_modules`, and confirmed typecheck/tests afterward; the independent CI run is important reproducibility evidence. **Production logging release/deployment and the original instructor checklist comparison remain unverified**. Historical findings above are preserved as observations from December 3–4, not current open dependency findings.
