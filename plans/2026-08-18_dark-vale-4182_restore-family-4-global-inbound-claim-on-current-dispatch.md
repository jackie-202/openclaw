# Plan 2026-08-18: Restore Family 4 global inbound claim on current dispatch lifecycle

_Status: DRAFT_

## Anchors And Constraints

- Before editing, rerun `git rev-parse HEAD 03639ab0774c8a7a47f5301457e6c76a0474c415 da1059a30450d2633635e8331a43ba5a4d890b8c` and re-diff the dispatch symbols if `HEAD` moved from `1b08c54f1ca646c41965413d8cf2644cc4e5b922`.
- Preserve unrelated dirty WhatsApp/config work; source `03639ab…`, feature commit `da1059a…`, and target `1b08c54…` share merge base `538d36e…` but are divergent histories.
- Reuse the current `gather -> prepare -> choose` lifecycle. Do not copy the legacy monolithic dispatch block or add Deliberation-specific core policy.
- Keep fast abort/approval, durable and in-flight dedupe, lifecycle admission, and targeted binding resolution ahead of the new global stage; run the global stage before ordinary command/model dispatch.
- Do not absorb the separate Deliberation history-read, expected-hook activation, diagnostic command, generated projection, or Family 12 work.

## Available Skills

- `tdd`: implement the dispatch regression RED-first and record RED/GREEN evidence.
- `test-audit`: keep assertions at the dispatch boundary without adding test-only production seams or duplicating hook-runner tests.
- `openclaw-testing`: run focused local proof and route heavy changed/build gates remotely.
- `validate-implementation`: check the completed change against lifecycle and plugin-boundary rules.

## Implementation

1. In `src/auto-reply/reply/dispatch-from-config.lifecycle-and-bindings.test-utils.ts`, replace the binding-only broadcast assertion with RED coverage for a handled global claim. Assert one invocation after canonical typed media is available, one `message_received` emission, no resolver/delivery, and terminal cleanup.
2. Add boundary cases in the same suite for: unhandled global claim followed by handled `before_dispatch` silence (Deliberation failed-intake outcome), unrelated-route passthrough, memoized remote-media staging, and lifecycle interruption while a global claim is pending.
3. Strengthen targeted-binding cases in `src/auto-reply/reply/dispatch-from-config.lifecycle-and-bindings.test-utils.ts` and `src/auto-reply/reply/dispatch-from-config.delivery-and-tts.test-utils.ts`: handled/declined/error remain terminal without global invocation; missing-plugin/no-handler fall through to exactly one global invocation; no hook or observer runs twice.
4. In `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts`, after the targeted binding block and before `emitMessageReceivedHooks()`, gate on `hasHooks("inbound_claim")`, await the memoized `prepareHookMediaMetadata()`, recheck abort state, and invoke `runInboundClaim` under `runWithDispatchLifecycleAdmission` with the finalized shared event/context.
5. When the global result is handled, call the canonical `emitMessageReceivedHooks()` once, record the global-claim terminal reason, mark idle, commit the inbound dedupe claim, complete the reply operation, and return `queuedFinal: false`. When unhandled, fall through to the existing single observer emission and `before_dispatch`/normal route.
6. Keep `src/plugins/hooks.ts` unchanged: it already owns sequential first-claim-wins behavior, registration timeouts, and error continuation. Keep `extensions/deliberation/src/intake.ts` unchanged: existing tests already prove claim-after-intake, unhandled KM failure, bounded diagnostics, typed-media placeholders, and independent fail-closed silence.
7. Update `docs/plugins/hooks.md` so `inbound_claim` documents targeted binding precedence followed by global stateless/channel-scoped claim before normal dispatch, including handled short-circuit and `message_received` observability.
8. Run `skill:autoreview` in uncommitted mode after implementation and address every accepted finding before handoff.

## Files To Modify

| File                                                                             | Change                                                                                                      |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts`                 | Add the lifecycle-owned global claim stage and canonical terminal cleanup.                                  |
| `src/auto-reply/reply/dispatch-from-config.lifecycle-and-bindings.test-utils.ts` | Replace the obsolete no-broadcast assertion; add order, media, silence, passthrough, and abort regressions. |
| `src/auto-reply/reply/dispatch-from-config.delivery-and-tts.test-utils.ts`       | Update binding fallback expectations to prove targeted-first/global-second invocation counts.               |
| `docs/plugins/hooks.md`                                                          | Align the public hook contract with restored behavior.                                                      |

## TDD

Implement the cycle with `skill:tdd`; save RED/GREEN evidence to `plans/checkpoints/dark-vale-4182.red-green-proof.md`.

**Target:** `src/auto-reply/reply/dispatch-from-config.lifecycle-and-bindings.test-utils.ts`  
**Run:** `node scripts/run-vitest.mjs src/auto-reply/reply/dispatch-from-config.test.ts`  
**Edit:** Replace the test beginning near line 59; merge these already-available imports into the existing import lists.

```ts
import { expect, it, vi } from "vitest";
import type { ReplyPayload } from "../types.js";
import {
  createDispatcher,
  emptyConfig,
  hookMocks,
  internalHookMocks,
} from "./dispatch-from-config.shared.test-harness.js";
import {
  dispatchReplyFromConfig,
  firstMockCall,
  setNoAbort,
} from "./dispatch-from-config.test-harness.js";
import { buildTestCtx } from "./test-ctx.js";

it("broadcasts inbound claims with typed media before normal dispatch", async () => {
  setNoAbort();
  const order: string[] = [];
  hookMocks.runner.hasHooks.mockImplementation(
    ((name?: string) => name === "inbound_claim" || name === "message_received") as () => boolean,
  );
  hookMocks.runner.runInboundClaim.mockImplementation(async () => {
    order.push("inbound_claim");
    return { handled: true } as never;
  });
  hookMocks.runner.runMessageReceived.mockImplementation(async () => {
    order.push("message_received");
  });
  const replyResolver = vi.fn(async () => ({ text: "must not run" }) satisfies ReplyPayload);

  const result = await dispatchReplyFromConfig({
    ctx: buildTestCtx({
      Provider: "discord",
      Surface: "discord",
      AccountId: "acct",
      To: "channel:source",
      MessageSid: "claim-1",
      Body: "",
      RawBody: "",
      CommandBody: "",
      media: [{ path: "/tmp/audio.ogg", contentType: "audio/ogg", kind: "audio" }],
    }),
    cfg: emptyConfig,
    dispatcher: createDispatcher(),
    replyResolver,
  });

  const [claimEvent] = firstMockCall(hookMocks.runner.runInboundClaim, "global inbound claim") as [
    { media?: Array<{ contentType?: string; kind?: string }> },
  ];
  expect(claimEvent.media).toEqual([
    expect.objectContaining({ contentType: "audio/ogg", kind: "audio" }),
  ]);
  expect(order).toEqual(["inbound_claim", "message_received"]);
  expect(hookMocks.runner.runInboundClaim).toHaveBeenCalledOnce();
  expect(internalHookMocks.triggerInternalHook).toHaveBeenCalledOnce();
  expect(replyResolver).not.toHaveBeenCalled();
  expect(result.queuedFinal).toBe(false);
});
```

| Test                                  | RED before implementation                                | GREEN after implementation                                                           |
| ------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Global handled claim with typed media | `runInboundClaim` is never called and the resolver runs. | Claim and observer each run once; resolver/delivery do not run.                      |
| Failed intake outcome                 | No global attempt precedes `before_dispatch`.            | Unhandled global claim flows once into handled `before_dispatch` and remains silent. |
| Unrelated route                       | Global hook is skipped.                                  | Global hook declines once; observer and resolver continue once.                      |
| Targeted precedence/fallback          | Missing/no-handler never reaches global claim.           | Targeted terminal outcomes stop; only fallback outcomes invoke global once.          |
| Pending global claim interruption     | No pending global lifecycle work exists.                 | Lifecycle mutation waits for the claim; stale completion cannot dispatch or deliver. |

## Verification

1. Focused dispatch RED/GREEN: `node scripts/run-vitest.mjs src/auto-reply/reply/dispatch-from-config.test.ts`.
2. Hook, mapper, and Deliberation owner proof: `node scripts/run-vitest.mjs src/plugins/wired-hooks-inbound-claim.test.ts src/hooks/message-hook-mappers.test.ts extensions/deliberation/src/hooks.test.ts extensions/deliberation/src/plugin.test.ts`.
3. Registered project command: `node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts extensions/deliberation`.
4. Format/docs/static checks: `pnpm format src/auto-reply/reply/dispatch-from-config.prepare-operation.ts src/auto-reply/reply/dispatch-from-config.lifecycle-and-bindings.test-utils.ts src/auto-reply/reply/dispatch-from-config.delivery-and-tts.test-utils.ts docs/plugins/hooks.md plans/2026-08-18_dark-vale-4182_restore-family-4-global-inbound-claim-on-current-dispatch.md`, then `pnpm docs:list` and `git diff --check`.
5. Classify and run the required changed gate with `node scripts/check-changed.mjs -- src/auto-reply/reply/dispatch-from-config.prepare-operation.ts src/auto-reply/reply/dispatch-from-config.lifecycle-and-bindings.test-utils.ts src/auto-reply/reply/dispatch-from-config.delivery-and-tts.test-utils.ts docs/plugins/hooks.md`; route heavy proof through Testbox.
6. Inspect `git diff --numstat`; production should remain a small single-owner addition, with test/docs growth reported separately.
7. If broad build proof is requested before the separate Family 13 history-read repair lands, report the known `readMessagesDiscord` missing-export blocker rather than masking or broadening this patch.
