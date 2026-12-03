# Release History

## Version 1.0 — verified production baseline (2026-12-03)

- Frozen `v1.0.0` tag: commit `6d31964`.
- Live site: https://global-ticket-capstone.miu-ticket-capstone-2024059.workers.dev
- Baseline one-seat Worker upload `a7a8da8f-581c-443a-a345-dd1e65cb8584`; later secret-change version `daaa3397-ff90-4398-9971-d9be744c7c52`.
- Historical one-seat reservation retained for compatibility tests.

## Version 1.1 — student-confirmed deployment (2026-12-03)

- Exact tested and deployed source: `7f489080728bc7e07114f0764b14d4feef9476c5` (same application version 1.1.0).
- [Release CI](https://github.com/Muvriaa/global-ticket-capstone/actions/runs/47141122789) passed.
- Remote D1 additive schema migration `0002`, existing-row `seat_count=1` assertion, six-route read-only production smoke, and API `1.1.0` health check succeeded according to the student's guarded scripts.
- Deployed Cloudflare Worker version: `dec607d6-cdbf-4d35-9485-fcbe66cb91b2` (100% traffic in Wrangler listing at 2026-12-03 15:43:45 UTC).
- [Release notes](../docs/release-notes-v1.1.md), [deployment report](../docs/deployment-report.md) and [rollback plan](../docs/rollback-plan.md).
- **Verified annotated Git release tag [`v1.1.0`](https://github.com/Muvriaa/global-ticket-capstone/releases/tag/v1.1.0)** points to published release source commit `7f489080728bc7e07114f0764b14d4feef9476c5`. GitHub tag object: `4c666fff699dde2f41e544b91b63e26753a81bd6`, tagger timestamp 2026-12-03 16:13:53 UTC. Later Lab 5 code merged into `main` but is **not** part of the already deployed Worker unless separately reviewed and released.
