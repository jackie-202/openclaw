---
{
  "tdd":
    {
      "decision": "required",
      "reason": "The synchronous SQLite read changes materialized row counts and must preserve newest-valid entry equivalence; characterize SQL bounds and malformed-row backfill with RED-GREEN regression tests.",
    },
}
...

# Plan

## Analysis

- Preserve the filter-before-limit contract in `src/cron/run-log.ts:189`: the newest `limit` **valid entries**, not merely the newest physical rows. Replace the rejected no-backfill approach.
- Keep `parseStoredRunLogEntry` (`src/cron/run-log/sqlite-store.ts:81`) as the validity authority, including malformed JSON and parseable-but-invalid entries.
- Preserve ascending `(ts, seq)` output and store/job filtering from `readCronRunLogRows`; its only production caller is the synchronous reader.
- Preserve maintenance's `limit: 5000` and `findLast` recovery selection (`src/tasks/task-registry.maintenance.ts:366–423`); use the documented durable-history recovery contract in `docs/automation/cron-jobs.md:60–61` as a regression constraint.
- Treat cross-job equal `(ts, seq)` values carefully: `seq` is per-job, so do not use that pair alone as a whole-store keyset cursor. Characterize existing tie behavior before changing query ordering.

## Approach

- Change the sync-only row helper to require SQL `LIMIT` and `OFFSET`, ordered newest-first by `(ts DESC, seq DESC)`; use offset pagination over raw rows to avoid dropping equal-key rows across jobs.
- Fetch initially at most the normalized requested limit. After skipping invalid entries, request only the remaining valid-entry deficit from progressively older raw rows.
- Stop immediately on collecting enough valid entries or exhausting matching rows; reverse collected entries once for chronological output. Bound memory by the requested limit and one batch.
- Permit corruption-heavy histories to require multiple bounded reads, potentially exhausting the scope; exact newest-valid equivalence cannot impose a hard total-row cap when arbitrarily many rows are invalid. Keep the all-valid common case to one query and at most `limit` fetched/parsed rows.
- Keep existing limit normalization/job validation, public signatures, async paging, retention, maintenance, schema, and other stores unchanged.

## Implementation

1. Use `skill:tdd` to extend `src/cron/run-log.test.ts` first; retain the temporary-store setup and install test-local, passthrough SQL execution observation only after fixture writes.
2. Verify RED on the row-fetch bound against the current implementation; retain passing result-equivalence cases as characterization.
3. Replace the unbounded sync-only helper query with mandatory limit/offset parameters using existing Kysely builders and `executeSqliteQuerySync`; do not modify `readCronRunLogRowsPage`.
4. In `readCronRunLogEntriesSync`, reuse one opened DB, accumulate valid entries newest-first, advance offset by **raw rows returned** even for fully invalid batches, and set each next limit to the remaining deficit. Stop on a short batch, empty batch, or full result.
5. Add a short code comment explaining why invalid rows require bounded backfill and why offsets count physical rows. Resolve equal-key whole-store characterization before accepting an ordering change.
6. Verify GREEN and the existing recovery regression; run fresh `skill:autoreview` before any later code commit.

## Testing

- In a prepared normal checkout run `pnpm test src/cron/run-log.test.ts src/tasks/task-registry.maintenance.issue-60299.test.ts` sequentially through one runner; for a linked/worktree checkout use `node scripts/run-vitest.mjs` with those explicit files, following `skill:openclaw-testing`.
- Observe actual SQL and returned row counts through a restored passthrough spy on `executeSqliteQuerySync`: assert every run-log read has a bound limit, the all-valid case uses one read returning exactly the requested count, and backfill never re-fetches prior rows or fetches beyond the remaining deficit. Avoid timing assertions or production instrumentation.
- Table-drive job-scoped and whole-store cases with another job/store present: newest selection, out-of-order insertion timestamps, same-job timestamp ties, cross-job equal `(ts, seq)`, empty scope, fewer valid rows than limit, and existing default/clamp behavior.
- Seed rows `ts=1..8`, corrupt `8` with invalid JSON and `6` with parseable invalid payload, request `3`: expect `[4,5,7]`. Assert batches advance through skipped rows and stop after finding the third valid entry.
- Add consecutive fully invalid batches before older valid rows, plus all-invalid/exhausted histories; assert termination and correct short results without an unbounded query.
- Run touched-file formatter/lint checks selected by `skill:openclaw-testing`, `git diff --check`, and `git diff --numstat`; record commands/outcomes and justify any production LOC growth as required bounded-backfill logic.

## TDD

- Decision: `required`; changing SQLite materialization requires RED/GREEN proof of bounded reads alongside result equivalence and malformed-row backfill.
- Append to `describe("cron run log")` in `src/cron/run-log.test.ts` (Vitest). Minimal regression skeleton, using its existing helpers plus a passthrough SQL spy:
  ```ts
  it("loads only the requested newest rows synchronously", async () => {
    await withRunLogDir("openclaw-cron-log-bounded-", async (dir) => {
      const storePath = storePathForDir(dir);
      for (let ts = 1; ts <= 8; ts++) {
        await appendCronRunLog({
          storePath,
          entry: {
            ts,
            jobId: "job-1",
            action: "finished",
            status: "ok",
          },
        });
      }
      // Start passthrough SQL observation here; restore it in finally.
      const entries = readCronRunLogEntriesSync({ storePath, jobId: "job-1", limit: 3 });
      expect(entries.map((entry) => entry.ts)).toEqual([6, 7, 8]);
      // Assert observed run-log SELECT returns 3 raw rows (RED today: 8).
    });
  });
  ```
- Make the SQL-row assertion executable before capturing RED; add the malformed-row cases above before production edits. Capture focused RED/GREEN with `skill:tdd`; run no tests or implementation during this planning task.

## Files

- `src/cron/run-log.ts` — bounded valid-entry accumulation.
- `src/cron/run-log/sqlite-store.ts` — mandatory bounded sync query.
- `src/cron/run-log.test.ts` — SQL materialization and result-equivalence regressions.

## Progress

- [x] Read the rejected plan and incorporate bounded backfill feedback in this canonical plan.
- [x] Inspect synchronous storage, parser, callers, tests, Kysely execution, schema indexes, and scoped cron docs; no relevant cron PlantUML found.
- [x] Run skill discovery and recall search: local backend, `openclaw-fork-learnings`, missing QMD collection; read three returned unrelated contract stubs and adopt no unsupported learning.
- [ ] Execute the tests-first implementation only after plan approval.
