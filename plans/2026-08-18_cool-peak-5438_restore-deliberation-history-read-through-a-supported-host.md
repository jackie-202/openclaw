# Plan 2026-08-18: Restore Deliberation history read through a supported host capability

Replace the removed Discord facade import with one lifecycle-bound, account-scoped channel-history capability on the existing runtime-context registry.

_Status: DRAFT_

## Analysis

- `src/plugins/runtime/channel-runtime-contexts.ts` already owns exact `{channelId, accountId, capability}` registration, replacement, lookup, and abort disposal. Reuse it; do not add another registry or service loader.
- `extensions/discord/src/monitor/provider.ts` owns each live Discord account and already has its exact account id, token, config, channel runtime, and abort signal. `extensions/discord/src/send.messages.ts` remains the provider-owned REST implementation.
- `extensions/deliberation/src/history-read.ts` owns request validation, configured-route authorization, v1/v2 normalization, bounds, and provenance. `extensions/deliberation/index.ts` owns `operator.read` registration and generic failure projection.
- `docs/plugins/sdk-channel-plugins.md` and `docs/plugins/sdk-runtime.md` identify `channel-runtime-context` as the supported process-local capability transport.
- Existing-solution preflight: the runtime-context registry and its approval/WhatsApp users already solve registration and lifecycle ownership. Add only a typed channel-history contract over that seam; do not restore `openclaw/plugin-sdk/discord` exports or import `extensions/discord/**` from Deliberation.
- Relevant learning: `learnings/build-errors/wild-brook-0745-classify-build-failures-outside-the-changed-boundary.md` records the exact build failure this task now owns. `learnings/tooling/current-task-decisions-supersede-historical-investigation-gates.md` keeps unrelated historical Family 13 gates outside this repair.

## Available Skills

- `tdd`: capture the current gateway failure before implementation and record RED/GREEN evidence.
- `test-audit`: keep tests at the capability, Discord lifecycle, and gateway boundaries instead of duplicating v1/v2 internals.
- `openclaw-testing`: run focused tests locally and route type/build/package proof to Testbox.
- `autoreview`: run the mandatory fresh uncommitted review after implementation and proof.

## Solution

Create `openclaw/plugin-sdk/channel-history-runtime` with transport-neutral query/message types and two operations:

- `registerChannelHistoryRuntime(...)`: register one exact channel/account reader under a constant capability key; bind credentials/config inside the producer closure; revoke calls before and after awaited work when its lease is disposed or account aborts.
- `readChannelHistory(...)`: resolve the current exact channel/account context for every call, validate the closed capability shape, invoke it with only `{target, limit, before?, after?}`, and fail unavailable when absent or stale.

Discord registers the capability during account monitor startup and maps Discord API messages to only `{id, content, timestamp, author: {id, bot?}}`. Deliberation passes `api.runtime.channel` into its handler and calls the generic capability using the provider/account/channel parsed from `sourceTarget`. It retains all existing request, pagination, normalization, provenance, and gateway error behavior.

## Implementation

1. Use `skill:tdd` to add the gateway-boundary RED case below and record `plans/checkpoints/cool-peak-5438.red-green-proof.md`; confirm current code responds with `SOURCE_HISTORY_UNAVAILABLE` because it cannot consume the registered host capability.
2. Add the generic capability owner in `src/infra/channel-history-runtime.ts` and its public facade in `src/plugin-sdk/channel-history-runtime.ts`. Keep account id required, query fields closed and bounded, results transport-neutral, and the registered closure unusable after abort/disposal or an awaited lifecycle change.
3. Add `src/infra/channel-history-runtime.test.ts` for exact account separation, missing capability, malformed context, abort/disposal revocation, and revocation during an awaited read. Extend existing runtime-context tests only if generic replacement semantics need correction; do not duplicate registry tests in the new file.
4. Add a small Discord-owned registration module beside `extensions/discord/src/monitor/provider.ts`. Register one reader per resolved account with the exact token/config and abort signal, pass the signal into `readMessagesDiscord`, and project only the generic message fields. Add a focused test proving two accounts on the same channel stay distinct and stopped/replaced account readers cannot call Discord REST.
5. Change `extensions/deliberation/src/history-read.ts` to depend only on `channel-history-runtime` and `ChannelRuntimeSurface`. Remove `OpenClawConfig`, `DiscordHistoryMessage`, raw reader injection, and `{cfg, accountId}` reconstruction; retain the closed v1/v2 parser and all response shaping byte-for-byte where possible.
6. Change `extensions/deliberation/index.ts` to inject `api.runtime.channel`. Extend `history-read.test.ts` around a real test runtime registry, preserving existing v1/v2 fixtures and adding missing-capability/account-isolation cases. Extend `plugin.test.ts` to invoke the registered gateway handler and prove both success through the capability and generic redacted failure with `{ scope: "operator.read" }` unchanged.
7. Publish the new SDK subpath through `scripts/lib/plugin-sdk-entrypoints.json` and `package.json`; update `docs/plugins/sdk-subpaths.md`, `docs/plugins/sdk-runtime.md`, and the focused SDK export/alias contract tests. Do not add exports to the deprecated `src/plugin-sdk/discord.ts` facade or hand-edit generated SDK artifacts.
8. Run formatting and focused GREEN tests, then classify changed lanes. Run type/package checks and `pnpm build` on one Blacksmith Testbox lease; verify unified bundling no longer reports the Deliberation missing export. Run the Discord entrypoint profiler if the producer wiring changes startup import topology.
9. Inspect `git diff --numstat`; report production and test deltas separately. Remove avoidable wrappers or duplicate tests, and justify the remaining positive production delta as the new public capability boundary. Run fresh `skill:autoreview --mode uncommitted` until no accepted/actionable findings remain.

## Files to Modify

| Path                                                      | Change                                                                   |
| --------------------------------------------------------- | ------------------------------------------------------------------------ |
| `src/infra/channel-history-runtime.ts`                    | Add typed registration/read helpers and lifecycle fencing.               |
| `src/infra/channel-history-runtime.test.ts`               | Prove account lookup and closure revocation.                             |
| `src/plugin-sdk/channel-history-runtime.ts`               | Expose the narrow supported SDK facade.                                  |
| `extensions/discord/src/monitor/provider.ts`              | Register the account-owned capability at monitor startup.                |
| `extensions/discord/src/monitor/provider.history.ts`      | Bind Discord credentials/runtime and project generic history messages.   |
| `extensions/discord/src/monitor/provider.history.test.ts` | Prove account separation and lifecycle cleanup at the provider boundary. |
| `extensions/deliberation/src/history-read.ts`             | Consume the generic capability without Discord internals or host config. |
| `extensions/deliberation/src/history-read.test.ts`        | Preserve v1/v2 behavior through the runtime capability.                  |
| `extensions/deliberation/index.ts`                        | Inject `api.runtime.channel`; preserve gateway scope/error mapping.      |
| `extensions/deliberation/src/plugin.test.ts`              | Add gateway success and redacted failure regression coverage.            |
| `scripts/lib/plugin-sdk-entrypoints.json`                 | Register the public SDK subpath.                                         |
| `package.json`                                            | Export the built/types subpath.                                          |
| `src/plugins/contracts/plugin-sdk-subpaths.test.ts`       | Lock the focused SDK boundary.                                           |
| `src/plugins/sdk-alias.test.ts`                           | Lock source/dist alias resolution for the new subpath.                   |
| `docs/plugins/sdk-subpaths.md`                            | List the channel-history capability.                                     |
| `docs/plugins/sdk-runtime.md`                             | Document producer/consumer lifecycle and account binding.                |

`extensions/deliberation/contracts/history-read-v1.json` and `extensions/deliberation/contracts/history-read-v2.json` remain unchanged and serve as contract fixtures.

## TDD

**Workflow:** Implement the TDD cycle with `skill:tdd`; save RED/GREEN evidence to `plans/checkpoints/cool-peak-5438.red-green-proof.md`.

**Test file:** `extensions/deliberation/src/plugin.test.ts`  
**Run command:** `node scripts/run-vitest.mjs extensions/deliberation/src/plugin.test.ts`  
**Edit:** Add imports for `OpenClawPluginApi` and `createPluginRuntimeMock`, define `GatewayHandler`, and append this case inside the existing `describe`.

```ts
it("reads configured history through the exact account capability", async () => {
  const runtime = createPluginRuntimeMock();
  const read = vi.fn(async () => [
    {
      id: "1",
      content: "history",
      timestamp: "2026-08-07T12:00:01Z",
      author: { id: "user-1" },
    },
  ]);
  runtime.channel.runtimeContexts.register({
    channelId: "discord",
    accountId: "acct-1",
    capability: "history.read",
    context: { read },
  });
  const gatewayMethods = new Map<string, GatewayHandler>();
  plugin.register(
    createTestPluginApi({
      config: {},
      runtime,
      pluginConfig: {
        enabled: true,
        failClosed: true,
        sources: [{ channel: "discord", accountId: "acct-1", target: "source-1" }],
        processingSource: { channel: "discord", accountId: "acct-1", target: "process-1" },
        km: {
          endpoint: "https://km.invalid",
          credential: { source: "env", provider: "default", id: "KM_TOKEN" },
          requestTimeoutMs: 1000,
        },
        restrictedSessionKeys: ["agent:reviewer"],
      },
      registerGatewayMethod: (method, handler) => gatewayMethods.set(method, handler),
    }),
  );
  const respond = vi.fn();

  await gatewayMethods.get("deliberation.history.read")?.({
    params: {
      schemaVersion: 1,
      sourceTarget: "v1:discord:acct-1:source-1",
      before: "2",
      limit: 20,
    },
    respond,
  } as never);

  expect(read).toHaveBeenCalledWith({ target: "source-1", limit: 20, before: "2" });
  expect(respond).toHaveBeenCalledWith(
    true,
    expect.objectContaining({
      schemaVersion: 1,
      provenance: { provider: "discord", account: "acct-1", channel: "source-1" },
    }),
  );
});
```

```ts
type GatewayHandler = Parameters<OpenClawPluginApi["registerGatewayMethod"]>[1];
```

| Test                                  | RED                                                                                                                                                 | GREEN                                                                                                          |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Exact account capability gateway read | Current handler ignores `runtimeContexts`, calls the removed Discord facade, and responds with generic failure; `read` and success assertions fail. | Handler resolves `discord/acct-1/history.read`, calls the bound reader, and returns the unchanged v1 response. |

## Verification

1. Focused local tests: `node scripts/run-vitest.mjs extensions/deliberation/src/plugin.test.ts extensions/deliberation/src/history-read.test.ts src/infra/channel-history-runtime.test.ts extensions/discord/src/monitor/provider.history.test.ts`.
2. SDK/package contracts: `node scripts/run-vitest.mjs src/plugins/contracts/plugin-sdk-subpaths.test.ts src/plugins/sdk-alias.test.ts src/plugins/contracts/extension-package-project-boundaries.test.ts`.
3. Preserve fixtures: run `node scripts/run-vitest.mjs extensions/deliberation` and confirm both history JSON contracts are unchanged.
4. Cheap checks: `pnpm format <changed-paths>`, `git diff --check`, and `node scripts/check-changed.mjs --dry-run -- <changed-paths>`.
5. Remote heavy proof with `skill:openclaw-testing`/Testbox: run the classified changed gate, `pnpm plugin-sdk:surface:check`, and `pnpm build` against the current checkout.
6. If startup imports changed: `OPENCLAW_LOCAL_CHECK=0 node --import tsx scripts/profile-extension-memory.mts --extension discord --skip-combined --concurrency 1` on Testbox.

---

_Created: 2026-08-18_
