# Security and Observability — Lab 5

## Current observations (2026-12-03)

The live v1.1 release is documented in [deployment report](../docs/deployment-report.md); it has passed the student's guarded production read-only smoke tests. Do not imply the Lab 5 logging change is deployed.

- [Security review](../docs/security-review.md) traces claims to `src/auth.ts`, `src/validation.ts`, `src/services/reservations.ts`, `client/App.tsx`, and the local CI test suites.
- The protected admin API denies missing/wrong tokens (local security tests); cancellation uses a private code whose hash is stored in D1, and rejects reuse.
- React JSX escapes untrusted titles; jsdom UI XSS test exists, while a full keyboard-only/narrow-browser review remains to be done.
- Before Lab 5 the Worker logged raw route paths. The Lab 5 branch introduces `safeRoute` templates and server-generated request correlation IDs to minimize sensitive path data; [refactoring report](../docs/refactoring-report.md).
- Proposed metrics from sanitized logs: request count by fixed route, 5xx error rate, duration distribution and capacity conflicts (409 as a business response, not a crash). No live aggregate metrics are asserted without actual collected logs.
- No production reservation/cancellation write tests, secret dumps or private SQL exports are permitted as evidence.

## Open checks

Run real local log inspection, review fresh dependency advisories, verify keyboard focus and mobile layout, and record CI plus human review on the logging PR. Keep sensitive values out of Git, Wiki and screenshots.
