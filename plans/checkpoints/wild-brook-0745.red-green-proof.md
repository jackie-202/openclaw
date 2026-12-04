# TDD Red-Green Proof: wild-brook-0745

<!-- proof-capture-metadata: {"version":1,"task_id":"wild-brook-0745","command":["node","scripts/run-vitest.mjs","src/config/zod-schema.providers-whatsapp.test.ts"],"command_sha256":"d676dece79fec449014dc8f1fd67baf340b686cb5dcc49e3bfeb71ab0ab1b7f9"} -->

## RED Phase

- **Timestamp:** 2026-08-17T16:07:39.668871+00:00
- **Test command:** `node scripts/run-vitest.mjs src/config/zod-schema.providers-whatsapp.test.ts`
- **Exit code:** 1

### Standard Output

```text

 RUN  v4.1.10 /Users/michal/Projects/openclaw-upstream-sync-20260809-180149

 ❯ |runtime-config| src/config/zod-schema.providers-whatsapp.test.ts (10 tests | 1 failed) 8ms
     × keeps root and account group schemas limited to supported controls 3ms

 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  18:07:39
   Duration  514ms (transform 210ms, setup 27ms, import 332ms, tests 8ms, environment 0ms)

```

### Standard Error

```text
[test] starting test/vitest/vitest.runtime-config.config.ts

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  |runtime-config| src/config/zod-schema.providers-whatsapp.test.ts > WhatsApp prompt config Zod validation > keeps root and account group schemas limited to supported controls
AssertionError: expected [ 'deliveryPolicy', …(4) ] to deeply equal [ 'requireMention', …(3) ]

- Expected
+ Received

  [
+   "deliveryPolicy",
    "requireMention",
    "systemPrompt",
    "tools",
    "toolsBySender",
  ]

 ❯ src/config/zod-schema.providers-whatsapp.test.ts:119:7
    117|     expect(
    118|       Object.keys(schema.properties?.groups?.additionalProperties?.pro…
    119|     ).toEqual(supported);
       |       ^
    120|     expect(
    121|       Object.keys(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯

[test] failed 1 Vitest shard in 3.78s
[vitest] FAILED (exit 1)
[test] FAILED (exit 1)
```

## GREEN Phase

- **Timestamp:** 2026-08-17T16:08:33.110488+00:00
- **Test command:** `node scripts/run-vitest.mjs src/config/zod-schema.providers-whatsapp.test.ts`
- **Exit code:** 0

### Standard Output

```text

 RUN  v4.1.10 /Users/michal/Projects/openclaw-upstream-sync-20260809-180149


 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  18:08:32
   Duration  439ms (transform 96ms, setup 16ms, import 297ms, tests 7ms, environment 0ms)

```

### Standard Error

```text
[test] starting test/vitest/vitest.runtime-config.config.ts
[test] passed 1 Vitest shard in 3.99s
```
