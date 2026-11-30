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

Current state: v1.0 starter **assembled only**; installed/running/verified status must be recorded by a student or instructor.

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

Lab 0 — Local environment and application verification.

## Verification

- React build: Passed locally
- TypeScript typecheck: Passed
- Unit tests: 13/13 passed
- React UI tests: 5/5 passed
- Worker APIs: Health, events, and configuration returned HTTP 200
- Local browser: Search, reservation, and cancellation tested
- OpenClaw main agent: Read-only project inspection completed
- GitHub repository: Not yet configured
- Production deployment: Not yet verified

## Known Risks

- Dependency audit reported three vulnerabilities.
- Git repository initialization and baseline commit are pending.
- Remote Cloudflare configuration is incomplete.

## Evidence

See `docs/browser-test-report.md` for the recorded Lab 0 browser verification results.