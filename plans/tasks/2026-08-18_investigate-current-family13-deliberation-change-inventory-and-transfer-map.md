---
title: Investigate current Family 13 Deliberation change inventory and transfer map
type: investigation
---

# Investigate current Family 13 Deliberation change inventory and transfer map

## Objective

Create a repository-local, current-state inventory of **Family 13: Deliberation extension** for the OpenClaw upstream-sync compatibility review. Determine what Deliberation-related behavior and files exist in the isolated sync checkout now, which pieces came from the retained fork baseline, which pieces have changed or accumulated since the baseline was prepared, and how each current change should be handled in the next synchronization step.

This is not an implementation task. Do not modify production code, tests, generated metadata, configuration, or runtime state. Produce analysis under `plans/investigations/` only.

## Context

- Proposal: `proposal-20260809-165021-f994b3` — _OpenClaw upstream sync compatibility review_.
- Proposal section: `family-deliberation`.
- Comparison workspace: the registered repository `openclaw-upstream-sync`, pinned to upstream `v2026.8.1-beta.2` with the retained baseline already replayed.
- Canonical source of our current behavior: the production `openclaw-fork` line, represented by repository-local Git refs/objects in this clone. Resolve and record the current canonical fork ref/commit before comparison; do not assume the proposal's older `03639ab...` anchor is still current.
- Target of the transfer: the new upstream-based sync line in this checkout.
- Family 12 SecretRef is now classified `FORK-ONLY, RETAIN AS-IS / PORT COMPLETE`; its pre-existing hardening opportunities are out of scope for this sync.
- The broader purpose of the family-by-family review is to establish a repeatable method for future fork-to-upstream synchronization: inventory current deltas, recover their intent, decide what to carry, choose a safe transfer strategy, and define proof.
- Family 13 is the next concrete case. Deliberation continues to evolve while this sync is in progress, so the report must use the repository's current evidence rather than treating the six historical commits listed in the proposal as a complete snapshot.

## Scope boundary and two-tree comparison model

Work only inside the registered `openclaw-upstream-sync` repository, but compare **two Git trees available in that repository**:

1. the latest canonical production-fork source tree/ref available locally — the authoritative statement of what our OpenClaw currently contains and what has accumulated since the retained baseline; and
2. the new upstream-based sync target tree currently checked out in this workspace.

Use Git object/ref reads (`git show`, `git diff`, `git log`, merge-base/range queries, path history) to inspect both trees without switching, resetting, merging, cherry-picking, or mutating either line. The investigation must not restrict itself to files currently checked out in OpenClaw Next: that would only audit the target and would miss newer changes from our production fork.

Do not inspect or modify the separate production working directory, workspace configuration, KM repository, live Gateway, credentials, sessions, or unrelated repositories. If the latest production-fork commit is not represented by a trustworthy local ref/object in this clone, record that as a hard evidence gap and specify the exact ref refresh or exported diff needed before a transfer decision. Do not silently fall back to the old proposal anchor.

No network access, provider calls, real credentials, npm link, Gateway restart, live migration, push, or deployment.

## Investigation questions

### 1. Define the complete current Family 13 surface

Inventory every repository-local artifact whose purpose or behavior belongs to Deliberation, not only `extensions/deliberation/**`. Include, where applicable:

- extension implementation, manifest, package/build entries, scripts, contracts, fixtures, tests, and docs;
- core/plugin-SDK hooks, message mapping/types, loader/export/build wiring, and host-runtime bridges required by Deliberation;
- Discord-specific facts or lifecycle integration used by Deliberation;
- history-read v1/v2, source identity, routing, guards, intake, health, KM client, final adapter, sole-send/fallback, probes/listeners, and diagnostics;
- SecretRef references owned by Family 13 while respecting the closed Family 12 decision;
- generated inventory/reference/matrix entries that are projections rather than canonical source;
- proposal/checkpoint/investigation evidence that remains relevant to intent.

For each artifact or coherent group, identify its canonical owner/source and whether it is source, test, contract fixture, generated projection, or historical evidence.

### 2. Recover behavior and intent

For each coherent contract area, state:

- the user/runtime behavior being preserved;
- why the fork introduced or retained it;
- dependencies on other families, especially Family 4 inbound claim and Family 12 SecretRef;
- failure, timeout, fallback, redaction, authorization, identity, observability, and non-persistence semantics where relevant;
- whether the behavior is currently active, intentionally inactive (notably outbound Deliberation), or evidence/tooling only.

Do not infer intent from filenames alone. Cite commits, tests, contracts, proposal sections, or existing reports.

### 3. Establish the current source-to-target synchronization delta

Using repository-local refs and history, identify:

- the latest trustworthy canonical production-fork source ref and commit;
- the pinned upstream base;
- the retained baseline point currently on the sync branch;
- Deliberation-related changes represented in that baseline;
- every Deliberation-related source commit after the baseline/source anchor and the resulting tree delta between current production fork and current sync target;
- target-only adaptations or upstream changes that affect how the source behavior must be planted into the new environment;
- ambiguous or unavailable source deltas that require a ref refresh or separately materialized evidence before implementation.

Distinguish committed source deltas from dirty working-tree artifacts and investigation documents. Do not treat generated outputs or old plans as independent behavior changes.

### 4. Classify what should happen next

Produce a decision table for every coherent change/contract group using exactly these classifications:

- **DROP** — obsolete or consciously excluded;
- **COPY/REPLAY AS-IS** — current target APIs and ownership allow an exact semantic transfer;
- **ADAPT MECHANICALLY** — preserve behavior, but map it onto changed upstream APIs/lifecycle;
- **UPSTREAM EQUIVALENT/REPLACEMENT** — do not carry the fork implementation; prove the upstream contract is equal or stronger;
- **GENERATE AFTER SOURCE CLOSES** — derived metadata/docs that must not be copied directly;
- **BLOCKED/UNKNOWN** — evidence is insufficient or a cross-family decision is still required.

This report recommends classifications; it does not silently make new product decisions. Preserve the proposal's existing operator decisions unless repository evidence proves them impossible or unsafe.

### 5. Recommend a repeatable transfer procedure

Derive a concrete synchronization procedure that can be reused for Family 13 on later upstream updates and can inform the other families. It must specify:

- source and target anchors to record;
- how to discover the delta without relying only on an old commit list;
- how to separate canonical source from generated projections;
- when exact replay is safe versus when adaptation is required;
- how to avoid overwriting newer upstream content in shared files;
- how to record intentional drops/replacements;
- the contract-test/build gates that prove preserved behavior;
- how to repeat the comparison when Deliberation changes again before promotion.

Keep the procedure evidence-driven and small enough to execute, not an abstract architecture essay.

## Required output

Write one report to:

`plans/investigations/<task-id>_family13-current-deliberation-inventory-and-transfer-map.md`

The report must contain:

1. Executive verdict and confidence.
2. Exact canonical production-source and upstream-target anchors, plus limitations.
3. Complete Family 13 artifact/contract inventory across both Git trees.
4. Current source-to-target delta, including changes accumulated after the retained baseline and explicit unknowns.
5. Per-group transfer classification and rationale.
6. Cross-family dependencies and stop conditions.
7. Recommended repeatable synchronization procedure.
8. Exact implementation-task decomposition that should follow, but do not create tasks.
9. Verification evidence and exact repository-local commands used.

## Acceptance criteria

- The inventory extends beyond `extensions/deliberation/**` and covers all nine Family 13 sub-contracts from the proposal.
- Historical commit lists are checked but not assumed to represent the current complete state.
- The canonical production-fork source, current upstream-based target, retained baseline, later source deltas, target adaptations, dirty artifacts, generated projections, and unavailable evidence are clearly separated.
- The report proves that it compared both source and target Git trees; a target-only inventory is not an acceptable result.
- Every coherent group receives one required transfer classification with evidence.
- Existing operator decisions are preserved; any newly discovered conflict is surfaced rather than decided implicitly.
- The report provides a repeatable synchronization method and task-ready next decomposition.
- No production code, tests, generated metadata, config, runtime, external repository, or live service is changed.
