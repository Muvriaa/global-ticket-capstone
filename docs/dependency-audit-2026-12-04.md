# Lab 5 dependency security audit — student-supplied npm output (2026-12-04)

## Actual commands and results

The student ran these commands locally on `main` after pulling merge commit `d9037e08486aae1863614211e0ff6c17d8421387`:

```sh
npm audit --omit=dev
npm audit
npm audit --omit=dev --json
npm audit --json
```

The first returned **`found 0 vulnerabilities`** in the production dependency set. The full tree returned **6 vulnerability entries**: 1 moderate, 3 high, 2 critical. The student supplied the text report and a redacted summary of the parsed JSON report; no machine-readable full audit JSON was attached. There is no evidence the production site was compromised. This result is *not* a claim that all browser/server security risks are eliminated.

| Package | Scope | Level | Status from student npm audit |
|---|---|---|---|
| `@vitest/mocker` | dev, transitive through Vitest | moderate | Suggested fix upgrades `vitest` to `5.1.2` (breaking); advisories `GHSA-82fw-gwwq-j7x9`, `GHSA-qxg6-89mg-rqv8` |
| `tinypool` | dev, transitive through Vitest | critical | Suggested fix upgrades `vitest` to `5.1.2` (breaking); `GHSA-5gmw-xhrv-c9v3`, `GHSA-85c8-ppgw-ccpr` |
| `vitest` | direct dev dependency | critical | npm attributes the vulnerable transitive mocker/tinypool packages to Vitest |
| `ws` | dev, transitive through Miniflare | high | `GHSA-37g9-w4hg-h9qr`; npm suggests `wrangler@3.107.3` (breaking downgrade) |
| `miniflare` | dev, transitive through Wrangler | high | npm attributes vulnerable `ws` to Miniflare |
| `wrangler` | direct dev dependency | high | npm attributes vulnerable Miniflare/`ws` to Wrangler |

**Interpretation:** `npm audit` reports 6 **package vulnerability entries**, not necessarily 6 independent exploitable flaws or verified production attack paths. The report includes transitive/upstream aggregation. `npm audit --omit=dev` assesses the production installation dependency tree, not the entire deployment/runtime attack surface. Wrangler is used to build/deploy and run local dev, so dev-only is **not equivalent to irrelevant**.

## Decision and risk controls

**Status: remediation pending; no silent risk acceptance.** Do not use `npm audit fix --force`: it would cause a major Vitest upgrade and npm's suggested downgrade to Wrangler v3, potentially disrupting local/CI tests and Cloudflare deployment compatibility.

Recommended mitigations **until reviewed fixes are available**:

1. Run local Worker/testing services on `127.0.0.1` only, not a public tunnel/untrusted network, especially because Vitest/Vite test services can have security advisories.
2. Keep npm lockfile pinned and use `npm ci` in CI; don't install unreviewed packages or run dependency scripts from unknown sources.
3. Never expose production `ADMIN_TOKEN`, D1 exports, private cancellation codes, or Cloudflare credentials to tests, log captures, screenshots, or CI artifacts.
4. On an isolated dependency-upgrade feature branch, inspect installed and available versions; evaluate an intentional Vitest v5 upgrade **with complete tests**, and a compatible Wrangler/Miniflare/`ws` fix without downgrading Wrangler to v3. If a compatible safe upstream release is unavailable, document the remaining risk and limit exposure.
5. Re-run `npm audit --omit=dev`, `npm audit`, typecheck, build, unit, UI, migration, integration, regression, concurrency, security and manual local browser checks. Merge only after review and green CI. Production deployment separately requires explicit release approval and GET-only smoke.

## Evidence boundaries and follow-up

- Source: exact student-pasted Terminal audit output and its parsed JSON summary (2026-12-04).
- [Security review](security-review.md), [CI](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47146646615).
- **Still open:** a tested security dependency-upgrade PR, human risk acceptance of any residual vulnerabilities, actual sanitized local logging transcript, and accessibility manual test.
- No `npm audit fix`, dependency version change, remote migration, production deployment or rollback was performed in creating this report.

## Remediation outcome — 2026-12-07 (supersedes pending status)

The findings and pending controls above are preserved as the **2026-12-04 historical audit baseline**. Remediation has now been completed and merged through [PR #22](https://github.com/Muvriaa/global-ticket-capstone/pull/22) to `main` (`956b2ae`): `wrangler` `^4.171.0`, `vitest` `^5.1.2`, `esbuild` `^0.28.2`, with a synchronized lockfile. On the updated dependency tree the student observed `npm audit` → **0 vulnerabilities** and `npm audit --omit=dev` → **0 vulnerabilities**. This supersedes the statement "remediation pending" above for the current branch. It does not retrospectively alter the original six-entry audit result.

Student-reported local checks passed after resolving a macOS ARM64 `workerd` executable issue: typecheck, build, unit, UI, migration, integration (6/6 with local ADMIN_TOKEN), regression, concurrency, and security. Independent clean-install GitHub Actions `ci-deploy` [run 47766273034](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47766273034) passed for the PR. No remote D1 migration or production deployment was performed as part of this dependency-remediation PR. Zero npm advisories are not a guarantee of zero application security risks; review/re-audit periodically.
