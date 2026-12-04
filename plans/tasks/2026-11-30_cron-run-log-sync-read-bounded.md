---
title: "Cron run log: synchronous reads load only the requested newest rows"
type: implementation
---

# Cron run log: synchronous reads load only the requested newest rows

## Desired result

`readCronRunLogEntriesSync` (`src/cron/run-log.ts`) returns the same entries as today: the newest `limit` entries for the store/job, oldest to newest. It must fetch only those rows from SQLite. Today it loads and JSON-parses every row for the job and then trims in JS with `.slice(-limit)`.

## Context

- The gateway task-registry maintenance sweep runs every 60 s. For each active cron task, `getCronRunLogEntries` in `src/tasks/task-registry.maintenance.ts` calls this function with `limit: 5000`. The call is synchronous on the gateway main thread.
- Measured on live data with 2000 rows per job: the read plus parse of one job took about 450 ms plus 80 ms. Entries are up to roughly 45 KB of JSON each. Native samples of the gateway main thread are dominated by `StatementSync::All` and `JsonParser`, and the gateway shows long event-loop stalls.
- `readCronRunLogRows` (`src/cron/run-log/sqlite-store.ts`) currently has no limit. The paged async reader (`readCronRunLogEntriesPage`) already pages in SQL and is not part of this task.

## Acceptance

- The work is bounded by `limit`, and the result is still the newest valid entries in chronological order. This holds when there are fewer rows than `limit`. Unparseable rows are still skipped, and they must not cause a full-table read in the common case.
- Results for a specific job and for a whole store (no job id) behave exactly as before.
- Callers and the maintenance recovery outcome are unchanged.

## Scope

Keep the change minimal and contained to the cron run-log read path. Leave retention settings, the maintenance sweep logic, cron.runs paging and other stores unchanged.

## Previous Plan (rejected - attempt 1)

Plan file: /Users/michal/Projects/openclaw-fork/plans/2026-11-30_task-b24ad735-9e7d-4f8f-a37f-85e874104f2b_cron-run-log-synchronous-reads-load-only-the-requested.md
Review feedback: The plan explicitly avoids fetching older rows after malformed rows are skipped, which can return fewer than the newest `limit` valid entries and violates required result equivalence; use bounded SQL batches with backfilling until enough valid entries are collected or matching rows are exhausted, and test that behavior alongside bounded common-case reads.
Read the previous plan, understand what was wrong, and produce a corrected plan.
