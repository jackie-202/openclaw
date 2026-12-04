# TDD Red-Green Proof: bold-fork-9099

## RED Phase

The production repair from `dark-crag-4392` already exists, so rerunning a newly written assertion as RED would fabricate a post-fix failure. Historical genuine RED provenance is the parent repair record at `plans/checkpoints/dark-crag-4392.red-green-proof.md`, which links its predecessor's genuine failing run at `plans/checkpoints/cool-peak-5438.red-green-proof.md` (`## RED Phase`, exit code 1). This follow-up corrects the regression fixture so its GREEN run proves the independently required byte-only condition: fewer than 50 oversized messages are returned, final byte enforcement removes messages, and `complete` is false.

## GREEN Phase

- **Test files changed:** `extensions/deliberation/src/history-read.test.ts`
- **Production files changed:** none
- **Test command:** `node scripts/run-vitest.mjs extensions/deliberation/src/history-read.test.ts`
- **Exit code:** 0

### Test Output

```text
[test] starting test/vitest/vitest.extensions.config.ts

 RUN  v4.1.10 /Users/michal/Projects/openclaw-upstream-sync-20260809-180149


 Test Files  1 passed (1)
      Tests  11 passed (11)
   Start at  20:05:14
   Duration  8.54s (transform 5.36s, setup 611ms, import 7.62s, tests 36ms, environment 0ms)

[test] passed 1 Vitest shard in 14.36s
```
