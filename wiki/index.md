# Ticket Engineering Wiki — navigation

This Wiki is a **derived** project Second Brain, not a substitute for approved `specs/` or actual code/test outputs. Obsidian can open this directory as a vault.

- [[architecture-decisions]]
- [[version-evolution]]
- [[testing-lessons]]
- [[ci-cd-lessons]]
- [[security-and-observability]]
- [[incidents-and-fixes]]
- [[release-history]]
- [[sources/source-index]]

Current state (2026-12-01): PR #7 is merged at 10bd4c2 with archived local verification; human specification/PR approvals, browser completion and release gates remain outstanding. Production is not verified. See the dated update below and [[sources/source-index]].

# Global Ticket Capstone Wiki

## Project

Global Event Ticket Reservation System

## Technology

- React + TypeScript
- Cloudflare Workers
- D1
- KV
- GitHub Actions

## Engineering Knowledge

- [[architecture-decisions]]
- [[version-evolution]]
- [[testing-lessons]]
- [[ci-cd-lessons]]
- [[security-and-observability]]
- [[incidents-and-fixes]]
- [[release-history]]

## Historical Session 1 Status — 2026-11-30

Session 1 — Version 1.0 single-seat baseline; evidence reviewed on 2026-11-30.

- Local React + TypeScript, Worker, D1, and KV operation is reported by the student and supported by repository documentation; no tests were rerun for this Wiki update.
- Constitution v1.0.0 has recorded human ratification on `docs/constitution-v1` (`83e71bf`). PR #1 remains open according to the student; ratification is not PR approval or merge.
- PR #2 is merged in local Git history (`2a70a26`), but its v1.0 specification still says DRAFT / human approval pending.
- Architecture PR #3 and browser-evidence PR #4 remain open according to the student. Their branch documents are cited explicitly below.
- No production deployment is reported. v1.1 group reservations and migration activation remain outside Session 1 scope.

## Verification

Historical results, not fresh execution:

- Lab 0 report records React build and TypeScript typecheck passed; unit tests 13/13 and React UI tests 5/5 passed. The student confirms these results.
- Lab 0 report records local health, events, and configuration endpoints returning HTTP 200.
- Session 1 browser report records Global Science Workshop inventory: **35 → 34 → 35** after one-seat reservation and cancellation.
- Session 1 browser negatives: nonexistent search displayed “No matching events.”; reservation without selection was disabled; empty and malformed email submissions were blocked. All four are recorded PASS.
- Historical CI: the report records `ci-deploy #3` passed for `60eda72`. Current-head CI and reviewer approvals were not inspected.
- Read-only source inspection supports the React → Worker → D1/KV architecture; source inspection is not runtime verification.

## Known Risks and Remaining Evidence

- Invalid cancellation code, repeated cancellation, and network/API failure were not verified in the Session 1 browser round. The four completed negatives do not close every course-required negative case.
- The Session 1 report does not separately record its tested application SHA; document commit provenance must not be mistaken for execution provenance.
- `evidence/tests/`, `evidence/browser/`, `evidence/ci/`, and `evidence/baseline/` contain placeholder README files, not captured test output or a CI run URL.
- No local `v1.0.0` tag was found; remote tags were not inspected. A reviewed, verified baseline/tag remains pending.
- The merged specification still needs its approval status and complete confirmed API contract resolved through the specification review process, not this Wiki.
- The historical dependency audit reported three vulnerabilities; current audit status was not checked.
- Production configuration, protection settings, deployment, and smoke verification are not established by this update.

## Evidence

See [[sources/source-index]] for immutable branch-document links, commit provenance, PR references, course requirements, and evidence limitations. Architecture lessons are in [[session1-architecture-lessons]]; [[architecture-decisions]] is reserved for the independent constitution summary in PR #1.

This Wiki is derived knowledge. It neither approves draft requirements nor authorizes deployment, migrations, v1.1 work, or GitHub settings changes.

## 2026-12-01 reconciliation after PR #7

Main 10bd4c24b4c46f2194a19b5c0d70f221862a8cf7 includes the [local verification report](../docs/v1-local-baseline-verification.md), [AC-01–08 traceability](../docs/traceability-matrix.md), observed API contract (still pending approval) and [sanitized archived outputs](../evidence/baseline/2026-12-01-local/). These supersede the historical claims above that baseline output/API contract/assets are absent. The older observations are retained, not silently rewritten.

- Archived local suites: 27/27 (unit 13, UI 7, integration 3, regression 1, concurrency 1, security 2); constituent TypeScript checks and build passed. Tested base 2a70a26 plus archived UI test patch, not a claim that tests ran on this Wiki commit.
- Six local GET endpoints/assets returned 200. Real API cancellation negatives and inventory restoration passed; network-error display was mocked in jsdom. The new real-browser attempt was policy-blocked. Student Session 1 browser observations in PR #4 remain separate historical evidence.
- AC-07 is partial; no browser screenshots/new browser PASS or production smoke claimed. Full audit reports one moderate/two critical development-tool packages; production-only audit reports zero. No dependency upgrade performed.
- Six existing SQLite shared-memory metadata timestamps changed during that verification; cause unknown. No byte-for-byte default-state preservation claim. See the report and archived metadata comparison.
- Live main CI [46668281417](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/46668281417) succeeded for exactly 10bd4c24b4c46f2194a19b5c0d70f221862a8cf7. This does not prove this updated PR head, human review, browser acceptance or release approval.
- PRs #1/#3/#4/#5 were live-checked open with no GitHub reviews before this reconciliation. Constitution ratification remains distinct from PR/spec approval. No release/tag/deployment or v1.1 implementation authorized.

To avoid the proven same-location append conflict between PR #1 and PR #5, the Session 1 lesson text is preserved verbatim in [[session1-architecture-lessons]]. This PR leaves architecture-decisions.md at main's version; PR #1 independently supplies the ratified-principles summary. No cross-PR merge is necessary. Keep both pages and PR #4's student sections during later human-approved integration.

### Integration-preparation checks — 2026-12-03

Resumed on the existing docs/session1-wiki branch after the December 1 main-to-PR sync (eedec79). Fresh local checks on that base plus the Wiki-only reconciliation: npm run test:unit 13/13; npm run test:ui 7/7; tsc -p tsconfig.json, client/tsconfig.json and tests/tsconfig.json all exit 0. These are 20 tests, not a fresh full 27-test run. No Wrangler, HTTP write suites, browser, production smoke or build was run for this documentation-only reconciliation. Application/test/spec/evidence trees match main 10bd4c2 exactly; all 33 archived manifest entries verify. The moved November 30 lesson section is byte-for-byte preserved, and relative Markdown links were checked. PR #1/#3/#4 remain unchanged and individually clean; the combined merge-tree simulation in order #1 → #3 → #4 → #5 succeeded without conflict. Simulation used unreferenced Git objects only, moving no branch: the constitution summary matched #1 exactly, the historical browser section matched #4 exactly alongside PR #7 provenance, and application/spec/archive trees matched main. Recheck mergeability/CI after each actual human-approved merge. Human PR approvals remain missing; this work does not merge any PR.
