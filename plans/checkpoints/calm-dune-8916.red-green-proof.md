# TDD Red-Green Proof: calm-dune-8916

<!-- proof-capture-metadata: {"version":1,"task_id":"calm-dune-8916","command":["node","scripts/run-vitest.mjs","src/plugins/loader.test.ts"],"command_sha256":"360c939cd4417fe42ee87bc5d43dd70ce14079cad717505e407d949c317b6657"} -->

## RED Phase

- **Timestamp:** 2026-08-18T18:40:13.264575+00:00
- **Test command:** `node scripts/run-vitest.mjs src/plugins/loader.test.ts`
- **Exit code:** 1

### Standard Output

```text

 RUN  v4.1.10 /Users/michal/Projects/openclaw-upstream-sync-20260809-180149

 ❯ |bundled| src/plugins/loader.test.ts (185 tests | 2 failed) 2871ms
     × rolls back a plugin missing a declared expected hook 10ms
     × fails closed when policy blocks a declared expected hook 7ms

 Test Files  1 failed (1)
      Tests  2 failed | 183 passed (185)
   Start at  20:40:04
   Duration  8.69s (transform 4.49s, setup 1.06s, import 4.48s, tests 2.87s, environment 0ms)

```

### Standard Error

```text
[test] starting test/vitest/vitest.bundled.config.ts

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  |bundled| src/plugins/loader.test.ts > loadOpenClawPlugins > rolls back a plugin missing a declared expected hook
AssertionError: expected { id: 'missing-expected-hook', …(55) } to match object { status: 'error', …(2) }
(57 matching properties omitted from actual)

- Expected
+ Received

  {
-   "activated": false,
-   "failurePhase": "register",
-   "status": "error",
+   "activated": true,
+   "status": "loaded",
  }

 ❯ src/plugins/loader.registration.test-utils.ts:424:20
    422|     const record = registry.plugins.find((entry) => entry.id === plugi…
    423|
    424|     expect(record).toMatchObject({
       |                    ^
    425|       status: "error",
    426|       failurePhase: "register",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  |bundled| src/plugins/loader.test.ts > loadOpenClawPlugins > fails closed when policy blocks a declared expected hook
AssertionError: expected { id: 'blocked-expected-hook', …(55) } to match object { status: 'error', …(2) }
(57 matching properties omitted from actual)

- Expected
+ Received

  {
-   "activated": false,
-   "failurePhase": "register",
-   "status": "error",
+   "activated": true,
+   "status": "loaded",
  }

 ❯ src/plugins/loader.registration.test-utils.ts:464:20
    462|     const record = registry.plugins.find((entry) => entry.id === plugi…
    463|
    464|     expect(record).toMatchObject({
       |                    ^
    465|       status: "error",
    466|       failurePhase: "register",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯

[test] failed 1 Vitest shard in 18.96s
[vitest] FAILED (exit 1)
[test] FAILED (exit 1)
```

## GREEN Phase

- **Timestamp:** 2026-08-18T18:41:12.778889+00:00
- **Test command:** `node scripts/run-vitest.mjs src/plugins/loader.test.ts`
- **Exit code:** 0

### Standard Output

```text

 RUN  v4.1.10 /Users/michal/Projects/openclaw-upstream-sync-20260809-180149


 Test Files  1 passed (1)
      Tests  185 passed (185)
   Start at  20:41:08
   Duration  4.15s (transform 1.16s, setup 248ms, import 1.69s, tests 2.11s, environment 0ms)

```

### Standard Error

```text
[test] starting test/vitest/vitest.bundled.config.ts
[test] passed 1 Vitest shard in 9.73s
```
