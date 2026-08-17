# Audit: Family 2 — WhatsApp plugin-only precedence/claim/fallback truth table (Stage A1)

Investigation-only. No code changes beyond the report file, no commits. Project: openclaw-upstream-sync (isolated checkout `~/Projects/openclaw-upstream-sync-20260809-180149`).

## Context
Proposal `proposal-20260809-165021-f994b3`, section `family-whatsapp-plugin-only`. Fork commits `1b491abbd908`, `74ccfb5752eb`, `1516cd91d811` introduced `deliveryPolicy: plugin-only` semantics. Verdict BLOCKED: missing precedence/claim/fallback truth table. The retained baseline (already adapted in the working tree: `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts`, `inbound-dispatch.ts`, `src/config/types.whatsapp.ts`, `src/config/zod-schema.providers-whatsapp.ts`) passes 78 focused tests.

## Task
1. Reconstruct the effective policy resolution from the retained baseline: policy sources (account-level, group-level, default) and their precedence/merge rules.
2. Enumerate claim outcomes: handled by plugin, unhandled, handler error, handler timeout, plugin missing/not loaded, delivery denied.
3. Build the full truth table: policy source × claim outcome × resulting fallback path (host replies / silent drop / error surface). Mark every row with the file/line implementing it and the test covering it, or NO-TEST.
4. Verify schema round-trip: config parse → zod schema → serialized shape, and note any migration concern from the production fork config shape.
5. List focused tests still missing for materially distinct rows (these become A8 acceptance items).

## Output
Report to `docs/plans/investigations/<task-id>_family2-whatsapp-plugin-only-truth-table.md` in the checkout. Must contain the complete truth table (markdown table), schema round-trip evidence, and the missing-test list. Final note: verdict TABLE-COMPLETE plus count of rows lacking tests.

## Constraints
- Read-only except the report file. No git operations.
- Run existing focused tests only if needed for evidence: `node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts`.
