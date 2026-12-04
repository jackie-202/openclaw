# Plan 2026-08-17: Drop obsolete WhatsApp `plugin-only` delivery policy

Remove the obsolete policy at its WhatsApp-owned config, resolution, dispatch, test, and generated-surface boundaries while preserving ordinary delivery and login normalization.

_Status: DRAFT_
_Created: 2026-08-17_

## Progress

- [x] Phase 0: Config + Init
- [x] Phase 1: Research
- [x] Phase 2: Knowledge
- [x] Phase 3: Synthesis

## Analysis

### Codebase Context

- `src/config/types.whatsapp.ts`: delete `WhatsAppGroupConfig.deliveryPolicy` and its obsolete comment; root and account group maps share this type.
- `src/config/zod-schema.providers-whatsapp.ts`: restore `buildGroupEntrySchema` to an empty WhatsApp-specific shape so strict parsing rejects the removed key at both root and account scope.
- `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts`: delete `resolveGroupDeliveryPolicyFor`; keep all session activation and `requireMention` logic unchanged.
- `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts`: delete the resolver import and group suppression branch so nonempty normalized payloads proceed through ordinary WhatsApp delivery.
- `extensions/whatsapp/src/auto-reply/monitor/group-activation.test.ts`: delete only the resolver import and `resolveGroupDeliveryPolicyFor` suite.
- `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.test.ts`: delete only the `plugin-only` suppression case; adjacent empty/error/reasoning suppression tests remain.
- `src/config/bundled-channel-config-metadata.generated.ts` and `docs/**` currently contain no WhatsApp `deliveryPolicy` output; verify but do not regenerate or edit unrelated surfaces.
- `extensions/whatsapp/src/login.coverage.test.ts` is the independent login-normalization regression suite and remains untouched but must pass.

### Relevant Documentation

- `plans/investigations/wild-crag-6323_family2-whatsapp-plugin-only-truth-table.md` traces the obsolete policy from shared group config through final transport suppression and confirms generated metadata/docs lack the field.
- `docs/channels/whatsapp.md` does not document this customization; no docs edit is attributable.

### Knowledge Base

- `learnings/tooling/whatsapp-plugin-only-matrix-audit.md`: keep account resolution, claim outcomes, and transport delivery separate; this removal owns only the config resolver and transport guard. Check generated metadata independently from Zod source.
- `learnings/runtime-errors/whatsapp-login-error-boundary-redaction.md`: login normalization/error handling is a separate producer/renderer boundary and must remain untouched and covered.
- `learnings/tooling/investigation-read-only-evidence-boundaries.md`: use the supplied checkout as the evidence boundary and perform no Git operations.
- Recall used the deterministic local backend because collection `openclaw-upstream-sync-20260809-180149-learnings` was unavailable.

## Available Skills

- `compound-plan`: owns this planning workflow and canonical plan path.
- `recall-knowledge`: load repository learnings before final synthesis.
- `tdd`: run the implementation RED/GREEN cycle and record proof.
- `save-learning`: capture planning findings as the final action of this task.

## Implementation

1. Apply `skill:tdd`: extend `src/config/zod-schema.providers-whatsapp.test.ts` with the schema-footprint test below and run it alone to capture RED.
2. Remove `WhatsAppGroupConfig.deliveryPolicy` and its comment from `src/config/types.whatsapp.ts`; change the WhatsApp `buildGroupEntrySchema` call in `src/config/zod-schema.providers-whatsapp.ts` to add no channel-specific fields.
3. Delete `resolveGroupDeliveryPolicyFor` from `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts`, its import and suppression branch from `inbound-dispatch.ts`, and only their policy-specific test blocks/imports.
4. Search scoped source, test, generated metadata, and WhatsApp docs for exact obsolete symbols. Do not edit or regenerate unrelated generated/docs artifacts; run the metadata check in read-only mode.
5. Run focused monitor, login-normalization, and config-schema tests; format only touched paths. Record exact commands/results and confirm ordinary WhatsApp delivery tests still pass.

## Files to Modify

| File                                                                  | Change                                                                                    |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `src/config/types.whatsapp.ts`                                        | Remove the obsolete group config field and comment.                                       |
| `src/config/zod-schema.providers-whatsapp.ts`                         | Remove the WhatsApp-specific delivery enum while retaining strict canonical group fields. |
| `src/config/zod-schema.providers-whatsapp.test.ts`                    | Add a supported group-schema footprint assertion for root and account scopes.             |
| `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts`      | Remove the delivery-policy resolver only.                                                 |
| `extensions/whatsapp/src/auto-reply/monitor/group-activation.test.ts` | Remove the resolver import and policy-only suite.                                         |
| `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts`      | Remove the resolver import and final-delivery suppression branch.                         |
| `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.test.ts` | Remove the policy-only suppression case.                                                  |

## TDD

**Test file:** `src/config/zod-schema.providers-whatsapp.test.ts`  
**Run command:** `node scripts/run-vitest.mjs src/config/zod-schema.providers-whatsapp.test.ts`  
**Workflow:** Implement the RED/GREEN cycle with `skill:tdd`; record evidence in `plans/checkpoints/wild-brook-0745.red-green-proof.md` during implementation.

```ts
import { describe, expect, it } from "vitest";
import { WhatsAppConfigSchema } from "./zod-schema.providers-whatsapp.js";

it("keeps root and account group schemas limited to supported controls", () => {
  const schema = WhatsAppConfigSchema.toJSONSchema({
    target: "draft-07",
    unrepresentable: "any",
  }) as {
    properties?: {
      groups?: { additionalProperties?: { properties?: Record<string, unknown> } };
      accounts?: {
        additionalProperties?: {
          properties?: {
            groups?: { additionalProperties?: { properties?: Record<string, unknown> } };
          };
        };
      };
    };
  };
  const supported = ["requireMention", "systemPrompt", "tools", "toolsBySender"];

  expect(
    Object.keys(schema.properties?.groups?.additionalProperties?.properties ?? {}).sort(),
  ).toEqual(supported);
  expect(
    Object.keys(
      schema.properties?.accounts?.additionalProperties?.properties?.groups?.additionalProperties
        ?.properties ?? {},
    ).sort(),
  ).toEqual(supported);
});
```

| State | Expected result                                                               |
| ----- | ----------------------------------------------------------------------------- |
| RED   | Both property arrays include one additional obsolete WhatsApp-specific field. |
| GREEN | Root and account group schemas expose exactly the four supported controls.    |

Before retaining this test, apply the repository test-audit gate: confirm it protects the public strict-schema footprint and does not duplicate an existing assertion.

## Verification

1. `rg -n 'plugin-only|deliveryPolicy|resolveGroupDeliveryPolicyFor' extensions/whatsapp/src src/config/types.whatsapp.ts src/config/zod-schema.providers-whatsapp.ts src/config/zod-schema.providers-whatsapp.test.ts src/config/bundled-channel-config-metadata.generated.ts docs/channels/whatsapp.md` returns no matches.
2. `node scripts/run-vitest.mjs extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts` passes.
3. `node scripts/run-vitest.mjs src/config/zod-schema.providers-whatsapp.test.ts extensions/whatsapp/src/config-schema.test.ts` passes.
4. `pnpm config:channels:check` confirms committed metadata remains current without writing generated output.
5. `pnpm format src/config/types.whatsapp.ts src/config/zod-schema.providers-whatsapp.ts src/config/zod-schema.providers-whatsapp.test.ts extensions/whatsapp/src/auto-reply/monitor/group-activation.ts extensions/whatsapp/src/auto-reply/monitor/group-activation.test.ts extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.test.ts` formats only touched files.
6. Do not run Git commands, modify Deliberation, or alter login, claim, admission, mention, account-resolution, or ordinary delivery behavior.
