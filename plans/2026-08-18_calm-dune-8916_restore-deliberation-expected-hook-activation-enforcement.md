# Plan 2026-08-18: Restore Deliberation expected hook activation enforcement

_Status: DRAFT_

## Design

- Keep `expectedHooks` as the public manifest field and type it as `PluginHookName[]`; changing the field would add migration surface without improving the existing Deliberation contract.
- Parse only arrays of exact `isPluginHookName` values, deduplicate in declaration order, and omit empty arrays. Reject malformed declarations at the manifest boundary instead of silently dropping entries.
- Carry the declaration through `PluginManifestRecord`; do not copy it into `PluginRecord.hookNames` or `hookCount`, which represent observed legacy/typed registrations.
- After synchronous full registration, compare `expectedHooks` with the plugin's entries in `registry.typedHooks`. Policy-blocked hooks remain missing; extra and duplicate actual registrations remain allowed.
- Throw one bounded missing-hook error before dashboard registration. Reuse `rollbackPluginGlobalSideEffects` and `recordPluginError` so every partial contribution is removed and runtime inspect reports `status: "error"`, `failurePhase: "register"`, `activated: false`, and the missing canonical names.
- Skip enforcement for discovery, tool-discovery, setup-only, setup-runtime, validate-only, disabled, and declaration-free plugins.
- Reuse the current parser, typed-hook validator, registration registry, rollback, and status paths; no external library, Deliberation special case, cold-status projection, old monolithic loader patch, or built singleton export is needed.

## Implementation

1. Add `expectedHooks?: PluginHookName[]` to `PluginManifest` in `src/plugins/manifest-types.ts`, importing the canonical hook type.
2. Add strict `expectedHooks` parsing in `src/plugins/manifest.ts`; return a fixed manifest error for non-array or noncanonical values and preserve bounded, deduplicated declaration order.
3. Add `expectedHooks` to `PluginManifestRecord` and copy it in `buildRecord` in `src/plugins/manifest-registry.ts`.
4. In `src/plugins/loader-runtime-candidate.ts`, immediately after `runPluginRegisterSyncInRegistry`, enforce the declaration only when `registrationPlan.runFullActivationOnlyRegistrations` is true; derive actual names from `registry.typedHooks` filtered by `pluginId`, then throw with missing names in manifest order.
5. In `src/plugins/loader-records.ts`, set failed records to `activated: false` in the canonical error recorder so load/register failures cannot appear active after rollback; retain the attempted activation source/reason for diagnostics.
6. Update `docs/plugins/manifest.md` with `expectedHooks` as declarative typed-hook requirements enforced after full runtime registration, including rollback/failure behavior and the fact that omission preserves normal loading.
7. Do not edit `extensions/deliberation/openclaw.plugin.json` or `extensions/deliberation/index.ts`; their existing four-name declaration and registrations are the production fixture.

## Files To Modify

| File                                            | Change                                                                                                                                 |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `src/plugins/manifest-types.ts`                 | Type the required-hook declaration.                                                                                                    |
| `src/plugins/manifest.ts`                       | Strictly parse and normalize the declaration.                                                                                          |
| `src/plugins/manifest-registry.ts`              | Carry declaration metadata to runtime loading.                                                                                         |
| `src/plugins/loader-runtime-candidate.ts`       | Enforce post-registration completeness in full mode.                                                                                   |
| `src/plugins/loader-records.ts`                 | Make error records explicitly non-activated.                                                                                           |
| `src/plugins/manifest-registry.test.ts`         | Cover valid order/deduplication, omission/empty arrays, and malformed/unknown names.                                                   |
| `src/plugins/loader.registration.test-utils.ts` | Cover missing-hook rollback, policy-blocked required hooks, success with extra/out-of-order hooks, and declaration-free compatibility. |
| `src/plugins/source-checkout-runtime.test.ts`   | Assert source-loaded Deliberation has exactly its four declared typed hooks.                                                           |
| `scripts/test-built-plugin-singleton.mts`       | Prove built Deliberation success, built missing-hook rollback, and the existing declaration-free plugin path.                          |
| `docs/plugins/manifest.md`                      | Document the public field and activation semantics.                                                                                    |

## TDD

Implement the RED/GREEN cycle with `skill:tdd`; record evidence in `plans/checkpoints/calm-dune-8916.red-green-proof.md`.

**Primary RED file:** `src/plugins/loader.registration.test-utils.ts`  
**Focused command:** `node scripts/run-vitest.mjs src/plugins/loader.test.ts`

```ts
it("rolls back a plugin missing a declared expected hook", () => {
  useNoBundledPlugins();
  const plugin = writePlugin({
    id: "missing-expected-hook",
    filename: "missing-expected-hook.cjs",
    body: `module.exports = {
      id: "missing-expected-hook",
      register(api) {
        api.on("before_dispatch", () => ({ handled: false }));
        api.registerCommand({
          name: "partial-command",
          description: "Must be rolled back",
          handler: async () => ({ text: "unexpected" }),
        });
      },
    };`,
  });
  updatePluginManifest(plugin, {
    expectedHooks: ["inbound_claim", "before_dispatch"],
  });
  clearPluginCommands();

  const registry = loadOpenClawPlugins({
    cache: false,
    workspaceDir: plugin.dir,
    onlyPluginIds: [plugin.id],
    config: {
      plugins: {
        load: { paths: [plugin.file] },
        allow: [plugin.id],
      },
    },
  });
  const record = registry.plugins.find((entry) => entry.id === plugin.id);

  expect(record).toMatchObject({
    status: "error",
    failurePhase: "register",
    activated: false,
  });
  expect(record?.error).toContain("did not register expected hooks: inbound_claim");
  expect(registry.typedHooks).toEqual([]);
  expect(getPluginCommandSpecs()).toEqual([]);
});
```

| Proof                            | RED before implementation                          | GREEN after implementation                                                                          |
| -------------------------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Missing required hook            | Record is loaded and partial hook/command remain.  | Record is a non-activated register error and all contributions are absent.                          |
| Valid Deliberation source load   | Manifest declaration is unavailable to the loader. | Actual typed hooks equal `inbound_claim`, `before_dispatch`, `before_tool_call`, `message_sending`. |
| Manifest without `expectedHooks` | Existing load succeeds.                            | Existing load still succeeds unchanged.                                                             |
| Built bundled runtime            | Missing declaration is ignored.                    | Deliberation loads with four hooks; synthetic mismatch fails and rolls back.                        |

## Verification

1. Run focused source proof:
   `node scripts/run-vitest.mjs src/plugins/manifest-registry.test.ts src/plugins/loader.test.ts src/plugins/source-checkout-runtime.test.ts extensions/deliberation/src/plugin.test.ts`.
2. Run the registered project regression command:
   `node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts extensions/deliberation`.
3. Run `git diff --check` and targeted formatting for every changed TypeScript/Markdown file.
4. Run `node scripts/check-changed.mjs --dry-run -- <changed-files>`, then execute the selected changed gate according to `skill:openclaw-testing`.
5. On Blacksmith Testbox, run `pnpm build` followed by `pnpm test:build:singleton`; verify the built smoke inspects the actual Deliberation typed hooks and the negative plugin leaves no hook/command contributions.
6. Run the relevant docs checks selected by `pnpm check:docs` for `docs/plugins/manifest.md`.
7. Inspect `git diff --numstat`; report production, tests, script proof, and docs separately, and remove avoidable production growth.
8. Run a fresh `skill:autoreview --mode uncommitted` and resolve every accepted/actionable finding before handoff.

---

_Created: 2026-08-18_
