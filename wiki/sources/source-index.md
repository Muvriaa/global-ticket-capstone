# Wiki provenance index

- Authoritative specs: `../../specs/`
- Engineering records: `../../docs/`
- Actual source and tests: `../../src/`, `../../client/`, `../../tests/`
- Real redacted evidence: `../../evidence/`
- External sources: `external-references.md`

## Historical Session 1 v1.0 provenance — 2026-11-30

Links are pinned to inspected commits, not moving branch heads. PR states below are student-reported unless explicitly corroborated by local Git history. Live GitHub reviews and current-head checks were not inspected.

### Course and requirements

- [Professor's v5 course instructions](https://github.com/Muvriaa/global-ticket-capstone/blob/2a70a26592cd8e8e35c4267fdf0876750154e0a8/references/20261123_SE_Capstone_Full_Stack_React_TypeScript_v5.md): §6 evidence/provenance rules; §8 Session 1, especially Steps 1–6 and Review 2/3 deliverables. Inspected on `docs/session1-wiki`, also local `main`, at `2a70a26`.
- [v1.0 specification](https://github.com/Muvriaa/global-ticket-capstone/blob/758cc83f79c51c383ef0e5e21a0b29f5661c7e79/specs/001-v1-baseline/spec.md): `docs/v1-baseline-spec`, `758cc83`; [PR #2](https://github.com/Muvriaa/global-ticket-capstone/pull/2) merged by `2a70a26` in local history. The document still declares DRAFT / human approval pending; merge is not treated as ratification.
- [Ratified constitution](https://github.com/Muvriaa/global-ticket-capstone/blob/83e71bf4ecb69e2c368300b937fb3fc8b33ff8c0/.specify/memory/constitution.md), [approved-principles summary](https://github.com/Muvriaa/global-ticket-capstone/blob/83e71bf4ecb69e2c368300b937fb3fc8b33ff8c0/wiki/architecture-decisions.md), and [approval log](https://github.com/Muvriaa/global-ticket-capstone/blob/83e71bf4ecb69e2c368300b937fb3fc8b33ff8c0/docs/ai-prompt-log.md): `docs/constitution-v1`, `83e71bf`. Records Mariia's ratification on 2026-11-30, Telegram message 281. [PR #1](https://github.com/Muvriaa/global-ticket-capstone/pull/1) is reported open; current main still contains the starter constitution.

### Architecture and implementation

- [Session 1 architecture](https://github.com/Muvriaa/global-ticket-capstone/blob/482c2c7b9aa18c523377597973e6a06cae734f7c/docs/architecture.md): `docs/architecture-session1`, `482c2c7`; [PR #3](https://github.com/Muvriaa/global-ticket-capstone/pull/3) reported open. Branch documentation, not merged/review-approved architecture.
- [Inspected source tree](https://github.com/Muvriaa/global-ticket-capstone/tree/2a70a26592cd8e8e35c4267fdf0876750154e0a8): `docs/session1-wiki` / local `main`, `2a70a26`. Relevant paths: `client/main.tsx`, `client/App.tsx`, `client/api.ts`, `client/search.ts`, `src/index.ts`, `src/validation.ts`, `src/types.ts`, `src/services/reservations.ts`, `src/services/config.ts`, `migrations/0001_initial_v1.sql`, `package.json`, `tests/unit/validation.test.ts`, `tests/ui/App.test.tsx`, and `.github/workflows/ci-deploy.yml`. Static inspection only; no fresh tests.

### Observations and CI

- [Browser report including Session 1 results](https://github.com/Muvriaa/global-ticket-capstone/blob/3c451f60e042670ae01810fa9bd1e955ca4418fe/docs/browser-test-report.md): `docs/session1-browser-evidence`, `3c451f6`; [PR #4](https://github.com/Muvriaa/global-ticket-capstone/pull/4) reported open. Records inventory 35 → 34 → 35 and four negative tests PASS on 2026-11-30. The report's earlier Lab 0 section records build/typecheck, unit 13/13, UI 5/5, and endpoint HTTP 200 results. The student corroborates local operation and these outcomes; this Wiki update did not rerun them.
- [Historical CI record](https://github.com/Muvriaa/global-ticket-capstone/blob/339239c1d79553691aa9904e1571da01563108d0/docs/browser-test-report.md): added at `339239c`, ancestor of current main; reports `ci-deploy #3` PASS for `60eda72` on 2026-11-30. No run URL/log is stored in the inspected evidence directory; this is a historical report, not proof of current-head CI.
- `evidence/tests/`, `evidence/browser/`, `evidence/ci/`, and `evidence/baseline/` currently contain placeholder README files. Do not cite the directories themselves as test output.
- No local tag was found. Remote tag state, current-head CI, independent human PR approvals, branch protection, and production configuration were not verified.
- No production deployment is reported. README and `docs/verification-status.md` retain packaging-time warnings; these are historical packaging context, not a reason to discard later dated local results.

### Remaining course evidence

The Wiki now identifies constitution, specification, architecture, commit provenance, and recorded tests without changing their approval status. Still needed through the appropriate review workflow: specification approval and complete API contract; reviewed baseline/tag; redacted command outputs and CI run links; tested application SHA for Session 1; asset HTTP evidence; invalid-code and network/API-failure browser results; and review of architecture/UX/plan/tasks completeness. These gaps are not repaired by asserting PASS in the Wiki.

## 2026-12-01 source update

The historical absence statements above apply to the inspected November 30 tree only. [Merged PR #7](https://github.com/Muvriaa/global-ticket-capstone/pull/7), main 10bd4c24b4c46f2194a19b5c0d70f221862a8cf7, now includes [verification](../../docs/v1-local-baseline-verification.md), [traceability](../../docs/traceability-matrix.md), [observed pending-approval API contract](../../specs/001-v1-baseline/spec.md), and [archive manifest](../../evidence/baseline/2026-12-01-local/SHA256SUMS.json). Main CI run 46668281417 succeeded for that exact main SHA; this is existing remote evidence, not a fresh full local run.

The archived 27-test local execution, historical student browser journey and policy-blocked new browser attempt must remain distinct. AC-07/browser acceptance, human approvals, development dependency findings and release preparation remain open. Six shared-memory timestamp changes have unknown cause. See [[../session1-architecture-lessons]] for the unchanged Session 1 lesson text, moved to avoid overlap with the independent PR #1 constitution summary.
