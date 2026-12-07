# Specification 003 — Individual Automated Testing Improvement

## Goal
Increase the automated API contract coverage for unsafe/invalid reservation request envelopes without altering application behavior.

## Requirements
- IT-01: Reject malformed reservation JSON with HTTP 400 and no inventory mutation.
- IT-02: Reject text/plain reservation payloads with HTTP 400 and no inventory mutation.
- IT-03: Reject a top-level JSON array with HTTP 400 and no inventory mutation.
- IT-04: Preserve valid reservation/cancellation, auth, concurrency, and v1.0 compatibility behavior.

## Verification
New local integration assertions against the real Worker and local D1, plus clean GitHub Actions CI for all existing suites. Do not interpret test success as production write verification or a penetration test.

## Change boundary
Tests and documentation only. No schema, Worker, React, KV, production deployment, or remote migration changes.
