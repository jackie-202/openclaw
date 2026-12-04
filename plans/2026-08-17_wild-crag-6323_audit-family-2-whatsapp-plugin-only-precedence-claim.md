# Plan 2026-08-17: WhatsApp Plugin-Only Policy Truth Table Audit

Produce a read-only evidence report that establishes policy precedence, claim outcomes, fallback behavior, schema round-trip behavior, and missing coverage for the retained WhatsApp baseline.

_Created: 2026-08-17_

---

## Progress

- [x] Phase 0: Config + Init
- [x] Phase 1: Research
- [x] Phase 2: Knowledge
- [x] Phase 3: Synthesis

## Problem

Establish an evidence-backed truth table for `deliveryPolicy: plugin-only` without modifying runtime code, tests, configuration, or Git state.

## Analysis

### Codebase Context

- `extensions/whatsapp/src/auto-reply/monitor/group-activation.ts` resolves explicit group entry, then wildcard/default entry, then `auto-reply`.
- `extensions/whatsapp/src/inbound-policy.ts` resolves the account and passes its effective group map through the SDK group-policy resolver.
- `extensions/whatsapp/src/auto-reply/monitor/inbound-dispatch.ts` suppresses native group delivery when the resolved policy is `plugin-only`; the report must trace the dispatch and hook paths that occur before this guard.
- `extensions/whatsapp/src/auto-reply/monitor/group-activation.test.ts` covers explicit-over-wildcard and wildcard/default policy cases. `inbound-dispatch.test.ts` contains the delivery-suppression case.
- `src/config/types.whatsapp.ts` declares `deliveryPolicy`; `src/config/zod-schema.providers-whatsapp.ts` validates it for each group entry. Existing schema tests do not yet name `deliveryPolicy`.

### Relevant Documentation

- `docs/channels/whatsapp.md` documents group map/account replacement behavior, group admission order, and delivery acceptance semantics; it does not document `deliveryPolicy`.
- `extensions/AGENTS.md` requires plugin-owned behavior to remain on public Plugin SDK boundaries. No WhatsApp-scoped `AGENTS.md` exists.

### Knowledge Base

- `learnings/tooling/investigation-read-only-evidence-boundaries.md`: use the checkout as the evidence boundary; do not use Git state/history to support the verdict.
- Recall backend: local; collection unavailable; returned the same two investigation-boundary rules.

## Available Skills

- `openclaw-testing`: select and run the permitted focused Vitest command only when static evidence needs runtime confirmation.
- `test-audit`: classify materially distinct uncovered rows as future acceptance coverage, not tests to add during this investigation.
- `save-learning`: record the planning/investigation constraint as required by the task after the plan is finalized.

## Solution

Trace the canonical account merge, group-policy lookup, inbound event path, hook execution, and native delivery boundary. Report only observed outcomes; classify any requested outcome that has no implementation path as unsupported rather than infer a fallback.

## Implementation

1. Reproduce the retained baseline with static source/test evidence. If runtime confirmation is required, run only `node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts`; record the exact result without changing files.
2. Trace configuration resolution from `extensions/whatsapp/src/account-config.ts` and `extensions/whatsapp/src/accounts.ts` through `extensions/whatsapp/src/inbound-policy.ts`, then through the SDK group-policy contract. Record account-map replacement versus group-specific/wildcard/default lookup and cite the owning line for each precedence rule.
3. Trace the admitted group message through `on-message.ts`, `process-message.ts`, `runChannelInboundEvent`, `createWhatsAppReplyPlan`, and `inbound-dispatch.ts`. Separately trace plugin-hook dispatch and its bounded error/timeout behavior from the installed Plugin SDK sources; distinguish hooks that merely observe from any API that can claim delivery.
4. Diagnose each requested claim outcome: plugin handled, unhandled, handler error, handler timeout, plugin missing/not loaded, and delivery denied. For each, name the producer, whether host reply dispatch runs, whether WhatsApp native delivery runs, and the visible/logged error surface. Mark absent paths as unsupported with source evidence.
5. Build a markdown truth table with policy source rows for account-specific group config, root group config, wildcard/default group config, and implicit `auto-reply`; cross each with every claim outcome. Each row must state host reply, silent drop, or error surface plus implementing `path:line` and covering test or `NO-TEST`.
6. Verify schema round-trip by tracing `WhatsAppConfigSchema.safeParse`, the generated JSON-schema serialization call, and TypeScript config shape. Compare the observed accepted shape with the stated production-fork shape only from supplied task evidence; flag any unprovable migration concern rather than inspecting Git history.
7. Use `test-audit` criteria to reduce uncovered rows to materially distinct proposed A8 acceptance items. Do not write tests.
8. Write the investigation report. Before doing so, prefer `python3 scripts/investigation-path.py --task-id wild-crag-6323 --project . --touch` when that helper exists. If it is absent, create `plans/investigations/` and write `plans/investigations/wild-crag-6323_family2-whatsapp-plugin-only-truth-table.md`. `plans/investigations/` is canonical even though the task narrative names `docs/plans/investigations/`. Include the complete table, schema evidence, missing-test list, `TABLE-COMPLETE`, and the count of rows lacking tests.

## Files to Modify

| File                                                                              | Change                                                                                         |
| --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `plans/investigations/wild-crag-6323_family2-whatsapp-plugin-only-truth-table.md` | Create the final evidence report at the helper-returned canonical path, or this fallback path. |

## TDD: skip

The only execution artifact is a read-only investigation report; no runtime behavior or tests are changed.

## Dependencies

- Read-only checkout access and the existing `node_modules/.bin/vitest` binary if runtime confirmation becomes necessary.
- No Git commands, commits, source changes, test changes, or configuration changes.

---

_Status: DRAFT_
