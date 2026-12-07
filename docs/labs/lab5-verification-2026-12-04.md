# Lab 5 — Verification Evidence (2026-12-04)

**Project:** Global Event Ticket Reservation System v1.1.0  
**Evidence source:** Student-supplied Terminal output and manual browser observations, 2026-12-04. Results were obtained in separate runs, not a single consolidated execution.

## Automated testing and build

| Check | Observed result |
|---|---|
| Security `npm run test:security` | 3 passed (student reported) |
| Unit `npm run test:unit -- --reporter=verbose` | 22 passed, 2 files (student reported) |
| UI `npm run test:ui` | 8 passed, 1 file (student reported) |
| Integration `npm run test:integration` | 6 passed, 1 file; detailed output provided |
| Regression `npm run test:regression` | 2 passed, 1 file (student reported) |
| Concurrency `npm run test:concurrency` | 3 passed, 1 file (student reported) |
| Production smoke `npm run smoke` | 6 passed, 1 file; detailed output provided |
| TypeScript `npm run typecheck` | Completed without compiler errors; Wrangler 4.169.1 regenerated types |
| Client build `npm run build` | Success; esbuild emitted `public/assets/app.js`, 225.1 kB |

**Total observed/reported automated results:** 50 passed across seven test projects. Earlier smoke attempts failed because no production URL or an incorrect URL was supplied; the final smoke run used the verified deployed host and passed. Those setup errors must not be omitted if presenting the history of execution.

### Production read-only smoke

Target: `https://global-ticket-capstone.miu-ticket-capstone-2024059.workers.dev` (verified from Cloudflare dashboard). All six read-only GET checks returned 200: `/api/health`, `/api/events`, `/api/config`, `/`, `/styles.css`, `/assets/app.js`. Smoke run completed 2026-12-04 at 14:22 local time. No production writes, migrations, or deployments were performed during this verification.

## Runtime observability

The local `GET /api/health` returned HTTP 200 and response headers included `X-Request-ID`, `Cache-Control: no-store`, and `X-Content-Type-Options: nosniff`.

Student-supplied sanitized custom JSON log excerpt (real local Worker observation; request IDs are non-secret):
```json
{"kind":"http","requestId":"ac12d66b-e126-48bf-a96b-f0361b6db9b5","method":"GET","route":"/api/health","status":200,"durationMs":2,"errorCode":null,"timestamp":"2026-12-04T06:55:24.164Z"}
```

Additional actual local application logs showed successful `GET /api/events` and `GET /api/config`. The displayed sample contained no emails, authorization headers, private cancellation codes, or request bodies. The 200 response and JSON log verify this sample, **not a guarantee** of safe handling of every possible route/input or production logging behavior. The separate `[wrangler:info]` lines are Wrangler access logs, not the custom application JSON logger.

## Manual browser observations

- Safari keyboard traversal using plain Tab initially skipped event-selection buttons and Cancel Reservation. **Option+Tab** reached them; focus highlights were visible. No code defect was established from this observation.
- Student manually narrowed the window to a phone-like width and reported that controls and text fit without horizontal scrolling or clipping.
- These are student-reported manual checks, not an independent accessibility audit or WCAG certification.
- Two previously reviewed browser screenshots were merged with PR #20. They were captured on 2026-12-03, so they must not be misrepresented as screenshots of the 2026-12-04 test output.

## GitHub and change control

- Evidence PR #20 merged as commit `cff746b`, adding two browser screenshots.
- This verification document changes documentation only, not code or deployed infrastructure.
- Local generated `worker-configuration.d.ts` remained modified and intentionally excluded.

## Remaining work / limitations

1. The full `npm audit` previously reported six development-tool package entries; production installation audit found zero entries. Risk review and safely tested dependency remediation are still outstanding; **do not run `npm audit fix --force`**.
2. The privacy-safe logging hardening has not been verified as deployed to production (see `docs/security-review.md`); do not equate GET-only smoke success with deployment of newer logging code.
3. A sanitized log sample is now supplied for successful local requests; negative-path privacy behavior is only covered by existing tests, not an observed full runtime transcript.
4. Final instructor grading requires checking the original course PDF/checklist against submitted evidence. No claim of complete Lab 5 signoff is made here.

## Follow-up verification — 2026-12-07

The earlier "remaining work" dependency finding describes the **2026-12-04 baseline**, not the current state. Dependency remediation was merged in [PR #22](https://github.com/Muvriaa/global-ticket-capstone/pull/22) (`956b2ae` on `main`): Wrangler 4.171.0, Vitest 5.1.2, and esbuild 0.28.2. The student reported **0** findings from both `npm audit` and `npm audit --omit=dev`, plus passing local typecheck, build, unit, UI, migration, integration (6/6), regression, concurrency and security tests. The clean GitHub Actions `ci-deploy` [run 47766273034](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47766273034) completed successfully before merge.

During local dependency installation macOS killed a broken local `workerd` executable; the student repaired that local installation and reran checks. The fix was limited to untracked `node_modules` and is not a source/lockfile modification; CI passed independently. This update does **not** establish that privacy-hardened logging has been deployed to production, and it does not replace the professor's original six-session requirement checklist.
