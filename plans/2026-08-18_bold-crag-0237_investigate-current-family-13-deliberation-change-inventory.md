# Plan 2026-08-18: Investigate current Family 13 Deliberation change inventory and transfer map

Create one repository-local investigation report without changing runtime, tests, metadata, configuration, or generated outputs.

## Problem

The retained Deliberation baseline may lag the current production fork, while shared upstream APIs and unrelated dirty work coexist in the target checkout. The investigation must authenticate both Git trees before it can classify any transfer.

## Analysis

- Start from `sync/stable-v2026.8.1-beta.2` at `1b08c54f1ca`; record the advertised `v2026.8.1-beta.2` tag and the retained commit's actual parent separately. Authenticate the current production-fork ref from local ancestry/history before making any source-delta claim; do not assume `main` or the old `03639ab` anchor. Preserve concurrent dirty WhatsApp work as unrelated evidence.
- Treat `extensions/deliberation/` as a bundled-plugin boundary: inventory its public manifest, package metadata, `api.ts`, extension entry point, contracts, scripts, source, and tests alongside core/plugin-SDK/Discord integration points.
- Treat the task's current Family 12 decision, `FORK-ONLY, RETAIN AS-IS / PORT COMPLETE`, as authoritative. Read `plans/investigations/dark-cove-2012_family12-secretref-end-to-end-audit.md` only to identify SecretRef boundaries and label its older Family 13 gate as superseded; do not reopen its hardening findings.
- Treat `docs/plugins/reference/deliberation.md`, the SecretRef matrix, and generated inventories as projections; identify their canonical generator/source rather than proposing direct edits.

## Applicable Knowledge

- `learnings/tooling/investigation-report-path-precedence.md`: resolve the final report path with the helper when available; otherwise use the mandated `plans/investigations/` fallback and avoid duplicate reports.
- `learnings/patterns/secretref-manifest-renderer-runtime-parity.md`: trace Deliberation-owned credential references from manifest/schema through resolver, consumer, failure renderer, and persistence separately, but classify pre-existing Family 12 hardening as out of scope.
- `learnings/build-errors/wild-brook-0745-classify-build-failures-outside-the-changed-boundary.md`: record the known Deliberation SDK export build failure if reproduced; do not fold it into unrelated family conclusions.
- `learnings/tooling/family-inventory-anchor-worktree-separation.md`: separate target baseline, source ref, and dirty worktree before classifying deltas; classify generated projections only after their canonical source.
- The Git-restricted investigation learnings returned by recall are inapplicable: this task expressly requires local Git object/ref comparison and prohibits network fallback.
- The recall helper used its deterministic local fallback because its QMD collection was absent; this does not weaken the repository-local learning evidence.

## Available Skills

- `compound-plan`: maintain this canonical plan and investigation-only structure.
- `recall-knowledge`: apply repository learnings about anchors, generated projections, and decision precedence.
- `task-evidence`: recover exact commands/results from prior Family 12 checkpoints when the report cites them.
- `save-learning`: record any reusable synchronization or evidence-boundary finding after the investigation report is complete.

## Solutions

Use one read-only, anchor-first two-tree comparison. Reject target-only inspection and stop with `BLOCKED/UNKNOWN` wherever the canonical production-fork ref cannot be authenticated locally.

## Implementation

### 1. Reproduce

1. Record repository-local identity before analysis: branch, `HEAD`, retained commit parent, advertised upstream tag object, `package.json` version, local refs/tags, `git status --short`, and the exact dirty-file classification.
2. Resolve candidate production-fork refs from local objects; prove the canonical choice using ref provenance, ancestry, date, and Deliberation path history. If no candidate is trustworthy, stop source-to-target classification and state the exact ref refresh or exported diff required.
3. Use source/target/base merge-base and range queries plus Deliberation path and integration-symbol history to enumerate baseline and post-baseline changes; use commit-message searches only as a supplement so the historical six-commit list cannot bound the result.
4. Compare canonical source tree, retained target baseline, current target `HEAD`, and working tree separately. Label each item as committed source, test/fixture, generated projection, historical evidence, target-only adaptation, or dirty artifact; exclude unrelated WhatsApp changes.
5. After static evidence closes, run the registered focused proof command exactly as supplied: `node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts extensions/deliberation`. Separate Deliberation results from unrelated WhatsApp failures and record command, exit status, and test count without repairing code.

### 2. Trace

1. Build an artifact inventory that includes `extensions/deliberation/{index.ts,api.ts,openclaw.plugin.json,package.json,README.md,contracts/**,scripts/**,src/**}`, package/build/loader wiring, Plugin SDK exports, Discord channel mapping/history seams, SecretRef registration/resolution, and generated docs/matrices.
2. Map the nine contract areas to owner files, callers, callees, tests, fixtures, and observable state: history-read v1/v2; source identity; route matching and guards; intake/admission; health and KM request client; final adapter; sole-send/fallback; probes/listeners; diagnostics/observability.
3. For every area, read the implementation and its adjacent tests/contracts completely, then trace shared integration points: inbound claim, hook registration, message/history types, plugin discovery/build exports, Discord-specific runtime access, and configuration/SecretRef lifecycle.
4. Capture intent only from repository-local commits, contracts, tests, proposal/checkpoint evidence, and existing reports. Mark active, intentionally inactive outbound, and evidence-only paths explicitly.

### 3. Diagnose

1. Produce one decision-table row per coherent contract group using exactly `DROP`, `COPY/REPLAY AS-IS`, `ADAPT MECHANICALLY`, `UPSTREAM EQUIVALENT/REPLACEMENT`, `GENERATE AFTER SOURCE CLOSES`, or `BLOCKED/UNKNOWN`; require direct source/target contract evidence before assigning an upstream replacement.
2. State preserved behavior, original/retained intent, owner, evidence, source-vs-projection status, and exact transfer rationale for each row. Do not create a new product decision where proposal evidence is incomplete.
3. Identify cross-family dependencies: trace Family 4 inbound claim behavior and consume Family 12's closed SecretRef contract without reopening it. Make only unresolved Family 4 or newly discovered Family 13 ownership conflicts stop conditions; record the older Family 12 report gate as superseded historical evidence.
4. Separate unknown newer fork deltas unavailable from repository-local refs/history from known local changes. For each unknown, name the minimum future evidence required without leaving this checkout or using a network source.
5. Derive a repeatable transfer sequence: record source/target anchors; rescan path and symbol deltas; classify source versus generated projections; replay only isolated unchanged contracts; adapt shared-file/lifecycle changes against current upstream owners; regenerate projections only after canonical source closes; re-run contract/build gates; repeat the anchor-and-diff pass if Deliberation changes before promotion.

### 4. Write Report

1. Before writing, prefer `python3 scripts/investigation-path.py --task-id bold-crag-0237 --project . --touch` when `scripts/investigation-path.py` exists.
2. If the helper is absent, create `plans/investigations/` as needed and write `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md`.
3. Write only one report at that resolved canonical location containing: executive verdict/confidence; anchors/limitations; complete artifact and nine-contract inventory; baseline/later/dirty/generated/external-unknown delta split; classification table; cross-family dependencies and stop conditions; repeatable procedure; exact follow-on implementation-task decomposition; commands and outcomes.
4. Verify the report does not claim external or live proof, contains no credentials, preserves existing operator decisions, and is the only non-plan artifact created.

## Files to Modify

| Path                                                                                                                                                                                  | Change                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md`                                                                                     | Create the final report only after applying the helper/fallback path rule. |
| `extensions/deliberation/**`, `src/plugin-sdk/**`, `src/plugins/**`, `src/channels/discord/**`, `src/secrets/**`                                                                      | Read-only source, contract, integration, and test evidence; do not modify. |
| `docs/plugins/reference/deliberation.md`, `docs/reference/secretref-*`                                                                                                                | Read-only generated/documentation projections; do not modify.              |
| `plans/tasks/2026-08-18_investigate-current-family13-deliberation-change-inventory-and-transfer-map.md`, `plans/investigations/dark-cove-2012_family12-secretref-end-to-end-audit.md` | Read-only requirements and historical evidence.                            |

## TDD: skip

The deliverable is a diagnostic report; it must not alter executable behavior or add tests.

## Dependencies

- Repository-local history, files, tests, contracts, docs, and generated metadata only. No network, external checkout, provider, credentials, deployment, Gateway operation, or implementation changes.
- Preserve unrelated worktree changes and report them only as excluded dirty artifacts.
- Do not hand-edit generated metadata or docs; classify their source ownership and regeneration gate.
- A trustworthy local production-fork ref/object is required for non-blocked source-to-target classifications; absence is a reportable hard evidence gap, not permission to use the stale proposal anchor.

---

_Status: DRAFT_
