# Architecture Decisions

Link to reviewed `../docs/architecture.md` and code; explain tradeoffs once observed.

## 2026-11-30 — Engineering Constitution v1.0.0 ratified

**Decision and provenance:** Mariia (Ipatova Mariia) approved the ten-section Session 1 proposal with two clarifications in Telegram message 281 on 2026-11-30 at 17:07:23 Asia/Ulaanbaatar (UTC+08:00). The authoritative record is [the ratified constitution](../.specify/memory/constitution.md); see also [the approval log](../docs/ai-prompt-log.md). This is a summary of approved governing principles, not evidence of implementation or operational verification.

1. **Requirements:** human-approved requirements, testable acceptance criteria, explicit scope/contracts, and traceability to tasks, tests, and genuine evidence.
2. **Architecture:** typed React TSX and separate strict TypeScript projects; validated inputs, safe rendering, same-origin API, D1 inventory authority, public-config KV, prepared SQL and atomic conditional D1 operations.
3. **Compatibility:** preserve the v1.0 one-seat baseline and exactly-once cancellation restoration; v1.1 requires CHG-001 approval and a feature branch; applied production migrations remain immutable.
4. **Verification:** risk-appropriate unit/UI/integration/regression/concurrency/security tests, a real local browser journey, and honest redacted results; mutation tests stay local.
5. **Review:** scoped branches and PRs with human approval other than the author; follow course requirements using an instructor or assigned reviewer where applicable; AI cannot substitute for human review.
6. **CI:** required checks must pass on the merged revision; configure branch protection when available, otherwise document the limitation and enforce a human-reviewed process.
7. **Release:** separate explicit human production approval, protected environment, authorized remote operations, and recovery readiness; green CI is not deployment permission.
8. **Privacy:** keep secrets and private data out of shared artifacts; hash cancellation codes, do not persist them in browser storage, use constant-time admin checks, and redact evidence.
9. **Operations:** read-only production smoke, safe useful logs, recorded incidents, and human recovery decisions.
10. **Accountability:** synchronize reviewed behavior changes across living specifications and evidence; preserve Wiki provenance, human accountability, and existing main-agent repository isolation.

**Governance:** first ratification is constitution version 1.0.0, independent of application versions; amendments require human review, rationale, and a Sync Impact Report. Exceptions require recorded scope, rationale, risks, controls, and an expiry/review condition.

**Boundaries and pending work:** only constitution/Wiki/approval-log synchronization is authorized here. Other specification, PR, test/traceability, and release/incident guidance alignment remains pending outside this save. Draft specifications and CHG-001 are not approved; no v1.1 implementation, GitHub configuration, deployment, or migration is authorized. Branch protection and CI success remain unverified.
