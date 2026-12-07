# Lab 6 — 18-component engineering portfolio evidence register

**Project:** Global Event Ticket Reservation System  
**Student:** Mariia Ipatova (2024059)  
**Prepared:** 2026-12-07  
**Repository:** https://github.com/Muvriaa/global-ticket-capstone  
**Production:** https://global-ticket-capstone.miu-ticket-capstone-2024059.workers.dev  
**Evidence boundary:** This file organizes existing evidence only. No tests, browser sessions, Cloudflare actions, human reviews or approvals were performed to create this register. Where approvals are not documented, they remain open. Older documents may contain superseded historical status text; follow dated later evidence.

## Professor's 18 required components

| # | Component | Actual evidence / source | Verification / remaining gate |
|---|---|---|---|
| 1 | Product proposal | [docs/proposal.md](../proposal.md) | Available. The proposal's "planned" v1.1 language is historical, not the current implementation status. |
| 2 | Approved SDD constitution | [constitution](../../.specify/memory/constitution.md), [AI approval record](../ai-prompt-log.md) | Student ratification documented Nov 30; not proof of independent PR review. |
| 3 | v1.0 specification | [spec 001](../../specs/001-v1-baseline/spec.md) | Available but **still marked DRAFT / approval pending** in source; do not claim formal approval. |
| 4 | Architecture | [architecture](../architecture.md), [Wiki](../../wiki/architecture-decisions.md) | Documented React → Worker → D1/KV architecture. |
| 5 | React UX / API contract | [frontend UX](../frontend-ux.md), [typed client API](../../client/api.ts), [observed baseline API contract](../../specs/001-v1-baseline/spec.md) | Source and contract available. |
| 6 | CHG-001 | [change request](../change-request-CHG-001.md) | Documented, but marked DRAFT; student reported waiver of additional professor approval, not an independent signed approval. |
| 7 | v1.1 spec / plan / tasks | [spec](../../specs/002-group-reservation/spec.md), [plan](../../specs/002-group-reservation/plan.md), [tasks](../../specs/002-group-reservation/tasks.md) | Files exist; spec and task checkboxes retain draft/pending approval language. |
| 8 | Migration / compatibility | [SQL migration](../../migrations/0002_seat_count_v11.sql), [evolution](../version-evolution-v1.1.md), [deployment report](../deployment-report.md) | Student-confirmed v1.1 additive remote migration with historic seat_count=1 preservation; see dated deployment report. |
| 9 | Unit tests | [unit test source](../../tests/unit/validation.test.ts), [CI run](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47770931635) | Latest improvement PR checks passed CI. |
| 10 | React UI + real-browser evidence | [UI tests](../../tests/ui/App.test.tsx), [browser report](../browser-test-report.md), [browser screenshots](../../evidence/browser/2026-12-03/) | Local Safari observations and screenshots previously recorded. **Dec 9 live defense demonstration still outstanding**. Not all real-browser error cases were individually proved. |
| 11 | Integration / regression | [API integration tests](../../tests/integration/api.test.ts), [v1 compatibility tests](../../tests/regression/v1-compat.test.ts), [individual request-contract tests](../../tests/integration/request-contract.test.ts) | Existing tests plus three new request-contract cases in PR #24, [CI passed](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47770931635). |
| 12 | Concurrency / security | [concurrency](../../tests/integration/concurrency.test.ts), [security](../../tests/security/auth.test.ts), [security review](../security-review.md) | Local suite results and source review; no penetration-test claim. |
| 13 | PR and human review | [PR #24](https://github.com/Muvriaa/global-ticket-capstone/pull/24), [PR #22](https://github.com/Muvriaa/global-ticket-capstone/pull/22), [PR #16](https://github.com/Muvriaa/global-ticket-capstone/pull/16) | PR #24 merged as `75ca7c7` after green CI. No submitted GitHub reviews found for #16, #20, #22 or #24 when checked on Dec 7; **human code review remains unverified**, subject to any documented professor waiver. |
| 14 | CI evidence | [PR #24 CI](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47770931635), [v1.1 release CI](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47141122789), [Lab5 CI](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47766273034), [incident](../incident-report.md) | Passed runs verified separately. Failed/corrected history described by incident report; do not represent one green run as the full failure/correction chain. |
| 15 | CD, release and read-only smoke | [deployment report](../deployment-report.md), [release notes](../release-notes-v1.1.md), [rollback plan](../rollback-plan.md), [tag v1.1.0](https://github.com/Muvriaa/global-ticket-capstone/releases/tag/v1.1.0) | v1.1 deployed from `7f48908` on Dec 3, with 6-route GET-only smoke; later `main` security/dependency/test changes **not shown deployed**. Approval-gate evidence needs instructor policy clarification/actual record. |
| 16 | Security and observability | [security review](../security-review.md), [Lab5 verification](lab5-verification-2026-12-04.md), [dependency audit](../dependency-audit-2026-12-04.md) | Privacy-safe logging CI checked; not verified deployed to production. Later audit updates record 0 dependency findings; distinguish dated scans. |
| 17 | Incident / refactoring / rollback | [incident](../incident-report.md), [refactoring](../refactoring-report.md), [rollback](../rollback-plan.md) | Reports available and tied to observed test behavior. |
| 18 | Wiki + reflection | [Wiki index](../../wiki/index.md), [release history](../../wiki/release-history.md), [final reflection draft](../final-reflection.md) | Wiki has source history. Reflection is a **draft requiring student review**. Historical Wiki index entries predate later release evidence and must be read by their dates. |

## Individual improvement (separate 20-point assessment)

- The topic selected in the original proposal is **Improving Automated Testing**.
- Separate [CHG-002](../change-request-CHG-002.md), [spec](../../specs/003-individual-testing-improvement/spec.md), [plan](../../specs/003-individual-testing-improvement/plan.md) and [tasks](../../specs/003-individual-testing-improvement/tasks.md) cover three previously untested invalid request envelopes.
- [New integration tests](../../tests/integration/request-contract.test.ts) assert HTTP 400 and unchanged local D1 inventory for malformed JSON, text/plain, and a top-level array.
- [PR #24](https://github.com/Muvriaa/global-ticket-capstone/pull/24) merged at commit `75ca7c7`; [actual CI](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47770931635) completed successfully.
- **Not claimed:** external reviewer approval, student signoff on CHG-002 in GitHub, a fresh production release or an independent security audit.

## OpenClaw project-selection evidence (Nov 25 PDF workflow; supplied Dec 7)

From the user's copied responses from the connected Telegram bot, the existing agent listed `global-ticket-capstone`, then confirmed selection and verified absolute path `/Users/ipatovamariia/Downloads/global-ticket-capstone`, read `AGENTS.md` and `README.md`, reported branch `main`, and reported the known modified generated `worker-configuration.d.ts`. Bot said it made no changes. **Provenance:** user-copied Telegram responses in the project chat, not independently retrieved Telegram history or a screenshot. The source PDF uses Online Bookstore as its teaching example; here the identical workflow was applied to the Global Ticket project.

## Remaining Lab 6 defense demonstration

1. Show architecture and requirements-to-tests links using this register.
2. Present PR / CI evidence and explain any missing human-review record without inventing approval.
3. In **local browser only**, demonstrate search → group book → cancel, and compare D1 authoritative inventory; no production writes.
4. For production, show the existing **read-only** six-route smoke and published v1.1.0 release; do not imply newer main is deployed.
5. Review and personalize [the reflection draft](../final-reflection.md) before the final submission.

This register is a navigation and evidence document. It is **not** a substitute for a live defense, unrecorded human approval, or fresh test execution.
