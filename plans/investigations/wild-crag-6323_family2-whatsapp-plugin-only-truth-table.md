# WhatsApp Plugin-Only Truth Table

## Scope And Evidence

This is a read-only reconstruction of the retained baseline. No Git history or
fork branch was inspected. The permitted focused command completed successfully:

```text
node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts

12 files passed, 189 tests passed, 8.51s
```

The observed test count is 189, not the historical count of 78 in the task
description.

## Effective Policy Resolution

`deliveryPolicy` is a `WhatsAppGroupConfig` field, so it is valid on both the
root `channels.whatsapp.groups` map and every `accounts.<id>.groups` map:
`src/config/types.whatsapp.ts:20-28`, `src/config/types.whatsapp.ts:50-58`,
and `src/config/types.whatsapp.ts:80-90`.

Account configuration is shallow. For a named account the effective config is
root WhatsApp config, then shared `accounts.default` values, then the named
account (`extensions/whatsapp/src/account-config.ts:35-49`). For the default
account, root config is merged with its account record
(`extensions/whatsapp/src/account-config.ts:52-68`). Consequently, an
account-level `groups` property replaces the inherited group map; group maps
and their entries are not deep-merged. `resolveWhatsAppAccount` exposes this
effective map at `extensions/whatsapp/src/accounts.ts:116-154`.

Inbound policy reduces the already-effective account `groupPolicy` and `groups`
to a synthetic WhatsApp config before calling the shared group-policy resolver
(`extensions/whatsapp/src/inbound-policy.ts:47-59`,
`extensions/whatsapp/src/inbound-policy.ts:66-116`). The generic resolver
returns an exact `groupConfig` plus `groups["*"]` as `defaultConfig`
(`src/config/group-policy.ts:393-427`). `resolveGroupDeliveryPolicyFor` then
uses:

1. `groupConfig.deliveryPolicy` for the exact conversation.
2. `defaultConfig.deliveryPolicy` for the wildcard.
3. The implicit value `"auto-reply"`.

This is a field-level fallback: an exact group entry without `deliveryPolicy`
still falls through to the wildcard because it uses `??`
(`extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`).
Group admission is separate. A denied or unmentioned group turn stops before
message processing (`extensions/whatsapp/src/auto-reply/monitor/on-message.ts:345-391`)

The source classes in the matrix mean:

| Source class  | Effective condition                                                                                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Account exact | The selected account's effective `groups[conversationId]` supplies `"plugin-only"`. This map can originate in `accounts.default` or a named account and replaces an inherited root map. |
| Root exact    | The effective map is inherited from root and `groups[conversationId]` supplies `"plugin-only"`.                                                                                         |
| Wildcard      | The effective `groups["*"]` supplies `"plugin-only"`; this also covers an exact group entry with no `deliveryPolicy`.                                                                   |
| Implicit      | Neither exact nor wildcard provides the field, so the effective value is `"auto-reply"`. An explicit source with value `"auto-reply"` has the same transport result.                    |

## Claim And Delivery Semantics

`message_received` is an opt-in, bounded observational hook, not a delivery
claim (`extensions/whatsapp/src/auto-reply/monitor/process-message.ts:81-177`;
`src/plugins/hook-types.ts:1306-1309`). The relevant claim is targeted
`inbound_claim` for an active plugin-owned conversation binding. It is not a
global WhatsApp group hook.

The hook contract is `{ handled: boolean; reply?: ReplyPayload }`
(`src/plugins/hook-types.ts:502-505`). The hook runner evaluates targeted
handlers sequentially, takes the first `handled: true`, records a terminal
error only when no later handler claims, and turns a configured per-hook timeout
into that error outcome (`src/plugins/hooks.ts:854-907`; timeout behavior at
`src/plugins/hooks.ts:637-661`). There is no default `inbound_claim` timeout.

At the binding owner:

| Requested outcome         | Concrete runner outcome                                                                                   | Host behavior before the WhatsApp transport boundary                                                                                                                            |
| ------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Plugin handled            | `handled`                                                                                                 | The plugin owns the turn. Its optional reply is routed as a terminal binding payload; the generic resolver does not run.                                                        |
| Unhandled                 | `declined` after all handlers return `false` or `void`                                                    | A terminal declined notice is produced; the generic resolver does not run.                                                                                                      |
| Handler error             | `error` when no later handler claims                                                                      | A redacted terminal error notice is produced; the generic resolver does not run.                                                                                                |
| Handler timeout           | `error` with `timed out after <ms>ms`, when a registration supplied a timeout and no later handler claims | Same terminal error path as handler error. The timed-out work is not cancelled.                                                                                                 |
| Plugin missing/not loaded | `missing_plugin`; a loaded plugin with no claim handler is `no_handler`                                   | One additive unavailable notice may be produced, then normal host resolution continues, except an unmentioned group that requires a mention ends without that generic fallback. |
| Delivery denied           | Not a hook outcome: the claim is skipped                                                                  | The agent still processes the message with automatic source delivery suppressed.                                                                                                |

The implementing switch is
`src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:165-344`.
Binding payloads route through the normal originating-channel delivery path
(`src/auto-reply/reply/dispatch-from-config.prepare-delivery.ts:224-262`).
For every nonempty WhatsApp group payload, `plugin-only` returns
`visibleReplySent: false` before calling the native sender
(`extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`).
Thus the policy suppresses automatic host transport delivery after claim/fallback
selection; it does not stop plugin code from claiming or executing. A plugin's
independent outbound action is outside this reply-payload path.

Delivery denial is earlier and stronger for automatic delivery: a denied send
policy sets `suppressDelivery`, skips the claim to avoid unretractable plugin
output, and continues agent processing (`src/auto-reply/reply/source-reply-delivery-mode.ts:189-214`,
`src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:181-192`,
`src/auto-reply/reply/dispatch-from-config.prepare-execution.ts:47-54`).

## Full Truth Table

`NO-TEST` means no existing test executes the full row: an admitted WhatsApp
group with the stated effective source and an active plugin-owned binding that
reaches the stated outcome. Component tests named after the table cover pieces
of the path, but not the cross-product, so they are not credited as row tests.

| Effective policy source     | Claim outcome             | Resulting fallback path and user-visible result                                                                                                                                         | Implementing evidence                                                                                                                                                                                                                                                                                                                                                     | Coverage |
| --------------------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| Account exact `plugin-only` | Plugin handled            | Plugin owns the turn; no generic host resolver. A returned binding reply enters the WhatsApp plan and is silently suppressed. No policy error is surfaced.                              | `extensions/whatsapp/src/account-config.ts:35-49`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:236-260`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                                                                                             | NO-TEST  |
| Account exact `plugin-only` | Unhandled (`declined`)    | Terminal decline notice, no generic host resolver; the WhatsApp notice is silently suppressed.                                                                                          | `extensions/whatsapp/src/account-config.ts:35-49`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:298-315`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                                                                                             | NO-TEST  |
| Account exact `plugin-only` | Handler error             | Redacted terminal error notice, no generic host resolver; the WhatsApp notice is silently suppressed while the failure is logged.                                                       | `extensions/whatsapp/src/account-config.ts:35-49`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/plugins/hooks.ts:886-906`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:317-338`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                                                             | NO-TEST  |
| Account exact `plugin-only` | Handler timeout           | Configured timeout becomes the same redacted terminal error path; no generic host resolver and no WhatsApp delivery.                                                                    | `extensions/whatsapp/src/account-config.ts:35-49`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/plugins/hooks.ts:637-661`; `src/plugins/hooks.ts:886-906`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:317-338`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                             | NO-TEST  |
| Account exact `plugin-only` | Plugin missing/not loaded | Unavailable notice may be queued once, then host resolver fallback runs unless the group is unmentioned and requires mention. All automatic WhatsApp output is silently suppressed.     | `extensions/whatsapp/src/account-config.ts:35-49`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:262-296`; `extensions/whatsapp/src/auto-reply/reply/dispatch-from-config.prepare-execution.ts:47-54`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702` | NO-TEST  |
| Account exact `plugin-only` | Delivery denied           | Claim is skipped; host agent work continues with automatic delivery suppressed before it can use the WhatsApp plan. No host reply or policy error surface.                              | `extensions/whatsapp/src/account-config.ts:35-49`; `src/auto-reply/reply/source-reply-delivery-mode.ts:189-214`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:181-192`; `src/auto-reply/reply/dispatch-from-config.prepare-execution.ts:47-54`                                                                                                         | NO-TEST  |
| Root exact `plugin-only`    | Plugin handled            | Plugin owns the turn; no generic host resolver. A returned binding reply enters the WhatsApp plan and is silently suppressed. No policy error is surfaced.                              | `extensions/whatsapp/src/inbound-policy.ts:66-116`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:236-260`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                                                                                            | NO-TEST  |
| Root exact `plugin-only`    | Unhandled (`declined`)    | Terminal decline notice, no generic host resolver; the WhatsApp notice is silently suppressed.                                                                                          | `extensions/whatsapp/src/inbound-policy.ts:66-116`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:298-315`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                                                                                            | NO-TEST  |
| Root exact `plugin-only`    | Handler error             | Redacted terminal error notice, no generic host resolver; the WhatsApp notice is silently suppressed while the failure is logged.                                                       | `extensions/whatsapp/src/inbound-policy.ts:66-116`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/plugins/hooks.ts:886-906`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:317-338`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                                                            | NO-TEST  |
| Root exact `plugin-only`    | Handler timeout           | Configured timeout becomes the same redacted terminal error path; no generic host resolver and no WhatsApp delivery.                                                                    | `extensions/whatsapp/src/inbound-policy.ts:66-116`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/plugins/hooks.ts:637-661`; `src/plugins/hooks.ts:886-906`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:317-338`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                            | NO-TEST  |
| Root exact `plugin-only`    | Plugin missing/not loaded | Unavailable notice may be queued once, then host resolver fallback runs unless the group is unmentioned and requires mention. All automatic WhatsApp output is silently suppressed.     | `extensions/whatsapp/src/inbound-policy.ts:66-116`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:262-296`; `src/auto-reply/reply/dispatch-from-config.prepare-execution.ts:47-54`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                    | NO-TEST  |
| Root exact `plugin-only`    | Delivery denied           | Claim is skipped; host agent work continues with automatic delivery suppressed before it can use the WhatsApp plan. No host reply or policy error surface.                              | `extensions/whatsapp/src/inbound-policy.ts:66-116`; `src/auto-reply/reply/source-reply-delivery-mode.ts:189-214`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:181-192`; `src/auto-reply/reply/dispatch-from-config.prepare-execution.ts:47-54`                                                                                                        | NO-TEST  |
| Wildcard `plugin-only`      | Plugin handled            | Plugin owns the turn; no generic host resolver. A returned binding reply enters the WhatsApp plan and is silently suppressed. No policy error is surfaced.                              | `src/config/group-policy.ts:408-426`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:236-260`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                                                                                                          | NO-TEST  |
| Wildcard `plugin-only`      | Unhandled (`declined`)    | Terminal decline notice, no generic host resolver; the WhatsApp notice is silently suppressed.                                                                                          | `src/config/group-policy.ts:408-426`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:298-315`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                                                                                                          | NO-TEST  |
| Wildcard `plugin-only`      | Handler error             | Redacted terminal error notice, no generic host resolver; the WhatsApp notice is silently suppressed while the failure is logged.                                                       | `src/config/group-policy.ts:408-426`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/plugins/hooks.ts:886-906`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:317-338`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                                                                          | NO-TEST  |
| Wildcard `plugin-only`      | Handler timeout           | Configured timeout becomes the same redacted terminal error path; no generic host resolver and no WhatsApp delivery.                                                                    | `src/config/group-policy.ts:408-426`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/plugins/hooks.ts:637-661`; `src/plugins/hooks.ts:886-906`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:317-338`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                                          | NO-TEST  |
| Wildcard `plugin-only`      | Plugin missing/not loaded | Unavailable notice may be queued once, then host resolver fallback runs unless the group is unmentioned and requires mention. All automatic WhatsApp output is silently suppressed.     | `src/config/group-policy.ts:408-426`; `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:262-296`; `src/auto-reply/reply/dispatch-from-config.prepare-execution.ts:47-54`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:684-702`                                  | NO-TEST  |
| Wildcard `plugin-only`      | Delivery denied           | Claim is skipped; host agent work continues with automatic delivery suppressed before it can use the WhatsApp plan. No host reply or policy error surface.                              | `src/config/group-policy.ts:408-426`; `src/auto-reply/reply/source-reply-delivery-mode.ts:189-214`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:181-192`; `src/auto-reply/reply/dispatch-from-config.prepare-execution.ts:47-54`                                                                                                                      | NO-TEST  |
| Implicit `auto-reply`       | Plugin handled            | Plugin owns the turn; no generic host resolver. A returned binding reply follows normal WhatsApp delivery and is visible if the provider accepts it.                                    | `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:236-260`; `extensions/whatsapp/src/auto-reply/reply/dispatch-from-config.prepare-delivery.ts:224-262`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:703-749`                                                   | NO-TEST  |
| Implicit `auto-reply`       | Unhandled (`declined`)    | Terminal decline notice, no generic host resolver; normal WhatsApp delivery is attempted and is visible if accepted.                                                                    | `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:298-315`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:703-749`                                                                                                                                                | NO-TEST  |
| Implicit `auto-reply`       | Handler error             | Redacted terminal error notice, no generic host resolver; normal WhatsApp delivery is attempted and the handler failure is logged.                                                      | `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/plugins/hooks.ts:886-906`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:317-338`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:703-749`                                                                                                                | NO-TEST  |
| Implicit `auto-reply`       | Handler timeout           | Configured timeout becomes the same redacted terminal error path; normal WhatsApp delivery is attempted and the timeout is logged.                                                      | `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/plugins/hooks.ts:637-661`; `src/plugins/hooks.ts:886-906`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:317-338`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:703-749`                                                                                | NO-TEST  |
| Implicit `auto-reply`       | Plugin missing/not loaded | Unavailable notice may be sent once, then host resolver fallback runs unless the group is unmentioned and requires mention. Normal WhatsApp delivery is attempted for automatic output. | `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts:34-47`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:262-296`; `src/auto-reply/reply/dispatch-from-config.prepare-execution.ts:47-54`; `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts:703-749`                                                                        | NO-TEST  |
| Implicit `auto-reply`       | Delivery denied           | Claim is skipped; host agent work continues with automatic delivery suppressed before the WhatsApp delivery branch. No host reply or policy error surface.                              | `src/auto-reply/reply/source-reply-delivery-mode.ts:189-214`; `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:181-192`; `src/auto-reply/reply/dispatch-from-config.prepare-execution.ts:47-54`                                                                                                                                                            | NO-TEST  |

The closest component coverage is deliberately narrower:

- `extensions/whatsapp/src/auto-reply/monitor/group-activation.test.ts:218-247`
  covers exact-over-wildcard and wildcard-to-implicit resolution.
- `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.test.ts:1631-1657`
  covers root-exact `plugin-only` native delivery suppression without a claim.
- `src/plugins/wired-hooks-inbound-claim.test.ts:143-215` covers missing,
  no-handler, error, and configured timeout outcomes without a WhatsApp group.
- `src/auto-reply/reply/dispatch-from-config.delivery-and-tts.test-utils.ts:577-852`
  covers missing/no-handler fallback, declined, and error routing through a
  Discord fixture, not a WhatsApp group.

## Schema Round-Trip And Migration Risk

The authoritative type and Zod source agree on the input shape:

```json
{
  "channels": {
    "whatsapp": {
      "groups": {
        "123@g.us": { "deliveryPolicy": "plugin-only" }
      },
      "accounts": {
        "work": {
          "groups": {
            "*": { "deliveryPolicy": "plugin-only" }
          }
        }
      }
    }
  }
}
```

`WhatsAppConfigSchema` builds both root and account shapes from the same
`WhatsAppGroupsSchema` (`src/config/zod-schema.providers-whatsapp.ts:13-20`,
`src/config/zod-schema.providers-whatsapp.ts:38-56`,
`src/config/zod-schema.providers-whatsapp.ts:101-118`). Its public plugin
surface re-exports that exact schema
(`src/plugin-sdk/bundled-channel-config-schema.ts:95-96`,
`extensions/whatsapp/config-api.ts:1-3`), and the channel builds JSON Schema
through `schema.toJSONSchema({ target: "draft-07" })`
(`extensions/whatsapp/src/config-schema.ts:1-7`,
`src/channels/plugins/config-schema.ts:248-279`). The generated metadata tool
serializes that channel schema as JSON
(`scripts/generate-bundled-channel-config-metadata.ts:247-299`,
`scripts/generate-bundled-channel-config-metadata.ts:301-343`).

The committed serialized fallback is not in sync: a repository-wide search of
`src/config/bundled-channel-config-metadata.generated.ts` finds no
`deliveryPolicy`, while the source type and Zod schema contain it. Validation
initially seeds schemas from that generated metadata and only replaces an entry
when loaded registry metadata provides one
(`src/config/validation.ts:307-330`, `src/config/validation.ts:590-613`).
Therefore a fresh runtime schema can represent the field, but the persisted
fallback cannot be credited as a successful round-trip. Existing schema tests
do not parse or serialize `deliveryPolicy`
(`src/config/zod-schema.providers-whatsapp.test.ts:5-174`;
`extensions/whatsapp/src/config-schema.test.ts:1-127`).

No production-fork config document was supplied, so the exact historical shape
cannot be proven without violating the no-Git constraint. Two concrete
compatibility concerns are nevertheless visible in the retained baseline:

1. A production configuration using `deliveryPolicy` depends on whether the
   active validator has loaded WhatsApp schema metadata rather than the stale
   generated fallback.
2. Moving a root group map into an account scope is not a deep merge. A
   migration that adds `accounts.<id>.groups` must copy every desired group and
   wildcard entry; otherwise it replaces the root map for that account.

## Missing A8 Acceptance Coverage

1. A real WhatsApp group with an active plugin-owned binding, an
   account-exact `plugin-only` policy, and a handled reply. Assert the handler
   runs, the generic resolver does not, and no native WhatsApp send occurs.
2. A table-driven WhatsApp group binding scenario for `declined`, terminal
   handler error, and configured timeout. Assert no generic resolver fallback,
   the redacted/declined binding outcome is recorded, and `plugin-only`
   suppresses the automatic notice.
3. A WhatsApp group binding scenario for both `missing_plugin` and
   `no_handler`, covering a mentioned turn that falls back to host resolution
   and an unmentioned `requireMention` turn that does not. Assert all automatic
   WhatsApp output is suppressed under `plugin-only`.
4. A send-policy-denied WhatsApp group binding scenario. Assert the claim is
   not invoked, the host agent processes the turn, and automatic delivery is
   absent before the `plugin-only` transport guard.
5. Account-map precedence coverage: account exact over root exact, account
   wildcard fallback when an exact entry lacks `deliveryPolicy`, and the fact
   that an account `groups` map replaces rather than deep-merges root groups.
6. Schema round-trip coverage for root and account group entries: `safeParse`
   retains both enum values, `toJSONSchema` exposes them, and regenerated
   bundled metadata contains the same property. This should fail while the
   committed generated fallback omits the field.

TABLE-COMPLETE. Rows lacking full row-level tests: 24 of 24.
