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

Current state: Session 1 v1.0 local verification is reported and documented; review, baseline tagging, and evidence completion remain open. Production has not been deployed. See Current Status and [[sources/source-index]].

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

## Current Status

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

See [[sources/source-index]] for immutable branch-document links, commit provenance, PR references, course requirements, and evidence limitations. Architecture lessons are in [[architecture-decisions]].

This Wiki is derived knowledge. It neither approves draft requirements nor authorizes deployment, migrations, v1.1 work, or GitHub settings changes.
