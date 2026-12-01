# v1 local baseline verification — 2026-12-01

## Scope and provenance

Repository: global-ticket-capstone only. Branch: docs/v1-local-baseline-evidence, created from clean local main at **2a70a26592cd8e8e35c4267fdf0876750154e0a8**. Original docs/chg001-proposal remains **dab3a1b31f346ac8122fd8436fe6ecc44e4e9ba5**. At verification time no commits, staging or push occurred. Subsequent user authorization (December 1, 22:14 UTC+8, message 311) permits publishing this reviewed evidence branch only. No tags, merges, remote Cloudflare commands or v1.1 changes. Approval of the v1 specification and release remains pending. This is verification, not approval.

Node v22.20.0; npm 11.21.0; installed Vitest 3.2.7. Existing dependencies used without install/upgrade. Unchanged application source; only two focused UI tests were added (network-load rejection and invalid cancellation). Exact tested test diff: [tested-changes.patch](../evidence/baseline/2026-12-01-local/tested-changes.patch). Generated type-file changes from isolated configuration were restored to baseline and all three TypeScript projects rechecked successfully. Generated client bundle was rebuilt, not hand-edited.

Evidence: [evidence/baseline/2026-12-01-local/](../evidence/baseline/2026-12-01-local/). Exact command arrays and exits: commands-initial.json and commands-final.json. Local execution began approximately 22:06 UTC+8. Reports contain actual local outputs, not historical CI substitutions.

## Isolation and commands

Fresh ignored directory: .wrangler/v1-evidence-20261201; persistence: its state/ child; local URL http://127.0.0.1:18879; inspector port 19879. A copied configuration used absolute source/assets/migrations paths, existing 0001 only, and a new ephemeral credential in a mode-0600 isolated .dev.vars. The original project .dev.vars was neither read nor used. Existing default state was not migrated or seeded. Synthetic API test fixtures only; existing KV seed contains public classroom strings.

Commands (all local):
- wrangler d1 migrations apply ticket-db --local --config .wrangler/v1-evidence-20261201/wrangler.json --persist-to .wrangler/v1-evidence-20261201/state
- npm run kv:seed:local -- --config .wrangler/v1-evidence-20261201/wrangler.json --persist-to .wrangler/v1-evidence-20261201/state
- npm run generate-types -- --config .wrangler/v1-evidence-20261201/wrangler.json
- ./node_modules/.bin/tsc -p tsconfig.json; -p client/tsconfig.json; -p tests/tsconfig.json
- npm run build
- wrangler dev --local --config .wrangler/v1-evidence-20261201/wrangler.json --persist-to .wrangler/v1-evidence-20261201/state --ip 127.0.0.1 --port 18879 --inspector-port 19879 --log-level error
- npm run test:unit; test:ui; test:integration; test:regression; test:concurrency; test:security (each with npm run)
- HTTP suites use LOCAL_TEST_BASE_URL=http://127.0.0.1:18879 and the isolated token, loaded privately into the process environment. BASE_URL alone does not configure these suites.
- npm audit --json; npm audit --omit=dev --json

The npm run typecheck composite was intentionally replaced by its exact constituent generation/tsc checks, permitting isolated configuration instead of reading the project's original dev variables. All constituent checks passed; this is not a claim that the composite itself was invoked. Wrangler startup compiled/served the Worker; npm build compiles the React bundle.

Initial bootstrap harness had a quoting error before creating configuration. The first migration/seed commands therefore failed (exit 1, archived migration.txt/kv-seed.txt); corrected isolated setup succeeded (exit 0, *-retry.txt). No default state fallback was used.

## Cleanup and preservation check

Own Worker stopped; port 18879 confirmed closed. Existing user Worker PID 30391 remained listening on port 8787 and was not stopped. Isolated state is retained under the ignored directory; its disposable credential was retired (only our own new file replaced). No credential appeared in archived output.

Important limitation: the before/after metadata check found six default-state metadata.sqlite-shm modification timestamps changed during verification (cache/D1/flagship/KV/observability/R2). Their sizes were unchanged; all other 19 original files retained size and mtime, including database/WAL files. See preservation.json and state-metadata-diff.json. The cause is not proven (existing Worker was also running); do not claim byte-for-byte default-state immutability. All explicit migration/KV/runtime commands targeted the fresh persistence directory; migration output confirms it. No existing D1 records were inspected or intentionally mutated, and no attempt was made to restore shared-memory metadata while the user's Worker was running.

## Actual results

| Check | Result |
|---|---|
| Isolated migration 0001 / public KV seed | PASS, exit 0 on corrected setup |
| Type generation + Worker/client/tests tsc | PASS, exit 0; baseline types rechecked after restoration |
| React production build | PASS, exit 0 |
| Unit | 13/13 PASS |
| Original UI before additions | 5/5 PASS |
| Final UI including 2 new negatives | 7/7 PASS |
| Integration | 3/3 PASS |
| Regression | 1/1 PASS |
| Concurrency | 1/1 PASS |
| Security | 2/2 PASS |
| Final automated suite total | **27/27 PASS** (do not add original UI rerun again) |
| Production smoke | NOT RUN: requires explicit HTTPS production URL; no production access authorized |
| Real-browser journey | BLOCKED: browser tool navigation to local URL returned “browser navigation blocked by policy”; no bypass attempted |

Real local GET /, /styles.css, /assets/app.js, /api/health, /api/events and /api/config: **HTTP 200**, expected HTML/CSS/JavaScript/JSON content types, recorded in http-status.json.

Additional real API journey (api-journey.json): synthetic event capacity 2; booking 201 -> inventory 1; invalid code 404 -> still 1; valid cancellation 200 -> 2; reused code 404 -> still 2. Receipt ID/private-code presence checked in memory; neither raw code nor email archived. Network-error display was exercised by jsdom mock, **not a real-browser network outage**.

[AC-01–08 traceability](traceability-matrix.md): AC-01–06 and AC-08 have passing automated/local evidence; AC-02 uses jsdom, not an actual browser. AC-07 remains partial because real-browser acceptance was blocked. Complete professor mouse/keyboard search/reserve/cancel, redacted screenshots and real-browser negatives remain required; prior November 30 reports remain historical evidence only.

## Current dependency audit

Full audit exit 1: **3 vulnerable packages (1 moderate, 2 critical)**, all in the Vitest development-tool chain; not three independent advisories. Production-only audit exit 0: no reported vulnerabilities. This does not establish absence of application security defects.

- @vitest/mocker, moderate: GHSA-82fw-gwwq-j7x9 (path traversal/file read), GHSA-qxg6-89mg-rqv8 (mock registration/code injection).
- tinypool, critical: GHSA-5gmw-xhrv-c9v3 and GHSA-85c8-ppgw-ccpr (prototype-pollution/RCE gadgets).
- vitest, critical: affected directly/transitively by the above.

Full advisory URLs/ranges and npm recommendation are in audit.txt. npm recommends Vitest **5.1.2**, marked **semver-major**. No forced fix, install, override or lock change was made. Recommended next action: human-reviewed dependency remediation branch; evaluate a compatible patched toolchain (mocker >=4.1.12, tinypool >=2.1.2 per reported ranges), migration/Node compatibility, regenerate lock and rerun all suites. Do not blindly force transitive overrides or assert exploitability in the deployed Worker. Until resolved, keep development test services local and avoid untrusted tests/configuration.

## Readiness and ordered remaining gates

1. Complete actual browser acceptance on this candidate; archive redacted commit-linked observations. Consider further loading/pending/malformed-receipt and concurrent-cancellation tests; existing coverage is not exhaustive.
2. Human-review actual v1 API/spec and explicit approval; resolve current critical dev-tool findings or record an authorized risk disposition. Preserve the pending-approval status until a real decision.
3. Review/integrate baseline documentation PRs; preserve both constitution/Wiki overlapping additions. The evidence was tested as an uncommitted patch on the stated base; publication does not replace human acceptance or PR review. Recheck final integrated commit.
4. Configure real D1/KV IDs (current IDs are placeholders), production access, protected environment/human release gate, least-privilege step-scoped credentials, consistent production URL variable, rollback/bookmark plan. No production readiness is claimed here.
5. Only with explicit authorization, freeze/tag/push verified v1.0.0 and follow professor Lab 2 Step 0 manual deployment of that exact tag: 0001 only, build, approved migration/deploy, new production secret after first deploy, approved initial KV seed, GET-only smoke and version/URL evidence.
6. Separately authorized instructor test event/one-seat reservation establishes v1.0 production compatibility data; record IDs/inventory only. Then approve CHG-001 and create the v1.1 feature branch before any upgrade code/migration.

Readiness: **local automated baseline PASS; full browser/release acceptance incomplete**. No automatic release or v1.1 permission follows from these results.

## Publication review and PR #4 integration boundary

Reviewed all 34 archived files and the six documentation/spec/test files before publication. Sanitization replaced local personal home-directory paths with <USER_HOME>; command outcomes, timings, failure diagnostics and test counts are retained. No real credentials, personal emails or raw cancellation codes were found in the publication set. Existing example-domain UI fixtures and deliberately invalid test codes are synthetic, not credentials. The manifest was recalculated after sanitization; empty tsc logs represent successful silent commands with exits recorded separately. final-git-status.txt and preservation.json are verification-time snapshots, not post-publication state. No new test execution or CI success is inferred from this publication review.

PR #4 branch docs/session1-browser-evidence was inspected read-only at 3c451f60e042670ae01810fa9bd1e955ca4418fe (matching live remote branch). It appends the student's November 30 Session 1 inventory 35→34→35 report and four negative scenarios to docs/browser-test-report.md. This branch instead adds a dated provenance note near the top of that same file; existing Lab 0 text is preserved. This is file overlap with separate edit locations, not a demonstrated conflict. During later reviewed integration, preserve BOTH the student's appended Session 1 sections and this branch's provenance note. Do not replace either report wholesale. PR #4 was not merged or cherry-picked; its browser results remain historical, distinct from these automated/jsdom tests and the blocked new browser attempt.
