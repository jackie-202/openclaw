# Drop obsolete WhatsApp `plugin-only` delivery policy from OpenClaw Next

## Decision

Proposal `proposal-20260809-165021-f994b3`, Family 2, was approved as **DROP/DEFER** by Michal on 2026-08-17.

The retained customization was glue for the old Deliberation integration: it let the full WhatsApp dispatch/hooks run while suppressing OpenClaw's final automatic group reply. WhatsApp is currently disconnected. If it is re-enabled, delivery ownership will be designed against the then-current Deliberation pipeline/claim contract instead of preserving this patch.

Investigation evidence is already available inside this repository at `plans/investigations/wild-crag-6323_family2-whatsapp-plugin-only-truth-table.md`.

## Required change

Remove the Family 2 customization completely from the current sync branch:

- `deliveryPolicy?: "auto-reply" | "plugin-only"` from WhatsApp config types and Zod schema.
- `resolveGroupDeliveryPolicyFor` and any imports/usages introduced solely for this policy.
- The `plugin-only` final-delivery suppression guard in WhatsApp inbound dispatch.
- Focused tests/fixtures that exist solely for `plugin-only` behavior.
- Any generated metadata/docs surface for this field if present. Do not broadly regenerate unrelated generated artifacts in this task; remove only directly attributable Family 2 output.

Do not remove or alter the separate defensive WhatsApp login-normalization family. Do not change Deliberation plugin behavior, inbound-claim behavior, WhatsApp admission, mention policy, account resolution, or ordinary `auto-reply` delivery.

## Scope boundary

Work only in `/Users/michal/Projects/openclaw-upstream-sync-20260809-180149`. Do not inspect or modify production checkout, workspace config, proposal database, or other repositories.

## Verification

- Search the relevant source/test/generated trees and confirm no `plugin-only` or WhatsApp `deliveryPolicy` references remain.
- Run focused WhatsApp auto-reply/monitor tests and WhatsApp login coverage tests.
- Run the smallest relevant config schema/type test suite available in this repository.
- Record exact commands and results in the final note.

## Acceptance

The OpenClaw Next branch no longer exposes or executes the obsolete WhatsApp `plugin-only` delivery policy, while normal WhatsApp behavior and the independent login-normalization customization remain covered and passing.

Do not perform git operations.
