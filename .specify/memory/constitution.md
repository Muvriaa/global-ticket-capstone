# Engineering Constitution
### Software Engineering Capstone — Session 1

**Status:** Ratified—effective 2026-11-30
**Constitution version:** 1.0.0
**Draft date:** 2026-11-30
**Ratification date:** 2026-11-30
**Last amended:** 2026-11-30 (initial ratification)
**Approved by:** Mariia (Ipatova Mariia)
**Approval reference:** Telegram message 281, 2026-11-30 at 17:07:23 Asia/Ulaanbaatar (UTC+08:00).

The approved text is the ten-section Session 1 proposal presented on 2026-11-30, with the human-review and branch-protection clarifications in the approval message. This replaces the unversioned seven-principle starter draft; the starter's original draft date was not recorded. Ratification authorizes this constitution and the requested documentation updates only, not feature specifications, implementation, GitHub settings changes, or deployment.

### I. Approved requirements and acceptance criteria

Implementation MUST follow human-approved requirements. Draft specifications, AI suggestions, existing code, and passing tests do not constitute approval.

Every requirement MUST have identifiable, testable acceptance criteria describing observable outcomes, including relevant failure and security cases. Scope, exclusions, and affected contracts MUST be explicit.

Requirements, implementation tasks, tests, and actual evidence MUST remain linked through `docs/traceability-matrix.md`. Ambiguities require human resolution before implementation.

### II. React, TypeScript, and architecture

The frontend MUST use typed React TSX. Worker, client, and test projects MUST retain separate strict TypeScript configurations. Untrusted runtime input MUST be validated; type assertions are not validation.

The browser MUST call same-origin `/api/*` and MUST NOT access D1/KV directly or contain privileged credentials. D1 remains authoritative for inventory and reservations; KV supplies public configuration and announcements.

User-controlled content MUST render safely. Generated bundles MUST be built, not manually edited. Database operations MUST use prepared SQL and conditional, atomic D1 operations; Worker code MUST NOT issue SQL `BEGIN`/`COMMIT`.

### III. Backward compatibility and baseline scope

Session 1 preserves the **v1.0 single-seat baseline**: reservation consumes one seat; successful cancellation restores it exactly once.

Existing API contracts, status codes, authentication, and legacy reservation behavior MUST remain compatible unless an approved change explicitly permits otherwise.

**No v1.1 implementation or migration activation is authorized.** Future group-reservation work requires CHG-001 approval and a feature branch. Production-applied migrations MUST NOT be rewritten.

### IV. Testing and genuine verification

Changes MUST include risk-appropriate tests linked to acceptance criteria:

- **Unit:** validation and isolated logic.
- **UI:** React interactions, forms, loading/error states, and safe rendering.
- **Integration:** real local Worker HTTP behavior with D1/KV.
- **Regression, concurrency, and security:** compatibility, overselling prevention, cancellation reuse, and authorization.

Baseline verification MUST include the real local browser journey: search → select → reserve one seat → verify inventory → cancel → verify restoration. Mocked UI tests alone do not prove database correctness.

Use project npm scripts. Report results as passed, failed, blocked, or not run, with actual redacted evidence and the tested revision. Mutation tests MUST remain local.

### V. Pull requests and human review

Implementation changes MUST use scoped branches and GitHub Pull Requests.

Each PR MUST identify approved requirements, acceptance criteria, compatibility/security risks, actual test results, and documentation changes.

A designated human reviewer other than the author MUST approve the change. Human PR review MUST follow the course requirements, using an instructor or assigned reviewer where applicable. AI review may assist but MUST NOT replace human review. Material revisions require renewed review.

### VI. CI before merging

Required CI MUST pass for the revision being merged, including TypeScript checks, build, and applicable automated test suites.

Failed checks and unresolved review findings block merge. GitHub branch protection or equivalent repository rules MUST be configured to enforce these requirements when available. If unavailable, the limitation MUST be documented and a human-reviewed process MUST enforce these requirements.

A workflow file’s presence is not evidence that checks passed or protection is enabled.

### VII. Production approval and recovery

Merge and green CI do not authorize deployment.

Every production release MUST have explicit, recorded human approval identifying the release commit, scope, and responsible owner. Remote migrations, seeds, secret changes, deletion, and recovery operations require appropriate explicit authorization.

Production deployment MUST use a protected environment with human approval. Before release, verify CI/build results, dependency lockfile, migration compatibility, and recovery readiness, including an applicable D1 Time Travel bookmark.

### VIII. Secrets and private cancellation codes

Secrets, `ADMIN_TOKEN`, raw cancellation codes, customer email addresses, and other private data MUST NOT enter Git, Wiki, logs, screenshots, PRs, or evidence.

Cancellation codes MUST be unpredictable and stored server-side only as hashes. The frontend MUST NOT persist them in browser storage. Administrative credential comparisons MUST use constant-time checks.

Evidence MUST be inspected and redacted before sharing. Suspected exposure requires incident reporting and a human-approved containment or credential-rotation response.

### IX. Smoke tests, logging, and incidents

After an approved release, run read-only smoke checks against the explicitly identified HTTPS deployment: page/assets, health, events, and public configuration. Production smoke MUST NOT create or cancel reservations or seed data.

Logs MUST provide useful timestamps, safe identifiers, outcomes, and errors without secrets or personal data.

Incidents MUST be recorded in `docs/incident-report.md`, distinguishing confirmed facts from hypotheses and documenting impact, sanitized evidence, human decisions, corrective action, retesting, and prevention.

Failed smoke checks or integrity/security concerns block release acceptance and require a human recovery decision.

### X. Living specifications and AI accountability

Approved specifications and this constitution define intended behavior. Source code records implemented behavior; reviewed documentation and evidence record actual decisions and observations. Wiki summaries MUST preserve provenance and MUST NOT override authoritative specifications.

Behavior changes MUST synchronize affected specifications, plans, tasks, contracts, tests, traceability, and operational documentation within the reviewed change.

Humans remain accountable for AI-generated code, requirements, security, reviews, merges, and releases. AI output is a proposal—not approval or proof of execution. Material AI assistance and human verification MUST be recorded in `docs/ai-prompt-log.md`.

Use the existing OpenClaw main agent. Before edits, identify the repository, branch, and project instructions. Changes outside the selected repository require explicit approval.

### Governance

This constitution becomes effective only after explicit human ratification, recording the approver, actual date, and decision reference.

First ratification establishes **constitution version 1.0.0**, independently of application versions. It does not approve draft feature specifications, CHG-001, implementation, or deployment.

Amendments require human review, rationale, and a Sync Impact Report:

- **Major:** incompatible changes to governing obligations.
- **Minor:** new or materially expanded obligations.
- **Patch:** clarifications without changing obligations.

Plans and PRs MUST check compliance. Exceptions require recorded human approval, scope, rationale, risks, compensating controls, and an expiry or review condition.

## Sync Impact Report — initial ratification

- **Version transition:** unversioned, unapproved starter draft → ratified constitution 1.0.0; not an application version change.
- **Principle impact:** the seven starter principles are superseded by the approved ten sections I–X and Governance. They retain approved requirements, architecture boundaries, single-seat baseline, tests/reviews, release governance, privacy/genuine evidence, and human accountability; the reviewed proposal makes acceptance criteria, strict TypeScript, PR/CI gates, recovery, incident response, and living-spec synchronization explicit.
- **Approval clarifications:** section V follows course requirements with an instructor or assigned reviewer where applicable; section VI requires branch protection when available, otherwise a documented limitation and human-reviewed process.
- **Synchronized in this authorized save:** this constitution, the approved-principles summary in [wiki/architecture-decisions.md](../../wiki/architecture-decisions.md), and the approval record in [docs/ai-prompt-log.md](../../docs/ai-prompt-log.md).
- **Pending/outside this three-file scope:** alignment of specification checks, PR checklist, test/traceability documentation, and release/incident guidance. No other files were synchronized. Draft feature specifications remain unapproved; CHG-001 and v1.1 remain inactive.
- **Templates:** Spec Kit constitution commands/templates are absent per proposal preflight; no templates were created or updated. The local .specify directory currently contains only this constitution.
- **Unverified external state:** GitHub protection availability/settings and CI success remain unverified. This save changes policy only; it does not configure GitHub or claim compliance has been implemented.
