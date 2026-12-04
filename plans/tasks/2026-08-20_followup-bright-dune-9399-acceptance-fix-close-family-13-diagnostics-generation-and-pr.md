# [acceptance-fix] [acceptance-fix] Close Family 13 diagnostics generation and promotion gates: goal-001: Close Family 13 diagnostics gener: goal-001: [acceptance-fix] Close Family 13 diagnostics generation and promotion

Auto-created by the monitor because the original task `quick-reef-7592` was accepted as done
but did not fully meet all acceptance goals.

## Primary goals (from original task)

- goal-001: [acceptance-fix] Close Family 13 diagnostics generation and promotion gates: goal-001: Close Family 13 diagnostics gener

### [BLOCKING] finding-001 - required_implementation_missing / correctness

**Scope:** `goal-001`  
**Claim:** The required Family 13 diagnostic entry point and superseding production-delta classification were not delivered in the supplied task-scoped implementation.

**Observed**
The plan requires an exact package.json script named test:deliberation:km-integration and an appended 90eeb86 classification in the Family 13 transfer map, but the supplied task-scoped diff contains no package.json change and no plans/investigations transfer-map change. The checkpoint asserts completion without supplying either required implementation artifact.

**Why this matters**
The parent task stopped specifically because these deliverables were absent. A completion assertion cannot establish delivery when the supplied implementation material still omits both components, so goal-001 remains incomplete independently of any Test Gate outcome.

**Required action**
Supply the exact root diagnostic script entry and the superseding 90eeb86 Family 13 transfer-map classification while preserving the deferred production delta; leave test execution and gate interpretation to Test Gate.

**Evidence**

- plan: `plans/2026-08-20_quick-reef-7592_close-family-13-diagnostics-generation-and-promotion-gates.md`
- artifact: `plans/checkpoints/quick-reef-7592.checkpoint.md`
- file: `package.json`
- file: `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md`

## Context

- Original task: `quick-reef-7592`
- Reason: `acceptance_incomplete`
- The original task's code changes are preserved. Continue from that state.

## Instructions

Use the concrete goals and findings above to repair the untrustworthy task outcome. Make the minimum implementation and test changes needed, and verify the repaired behavior.

## Important: do not repeat completed work

The previous attempt partially succeeded. Review what is already committed before making changes. Do NOT revert or redo completed work. If the previous approach caused the failure, try a different approach.

## Original plan

Read the original plan at `/Users/michal/Projects/openclaw-upstream-sync-20260809-180149/plans/2026-08-20_quick-reef-7592_close-family-13-diagnostics-generation-and-promotion-gates.md` for full context. Focus only on the unmet goals listed above.

## Recent learnings from previous attempt

### classify-moved-source-anchors-by-capability.md

```
---
title: "Classify moved source anchors by capability"
date: 2026-08-20
category: tooling
component: general
tags: [upstream-sync, source-anchor, promotion-gates, deliberation]
file_type: checklist
---

# Classify a moved source anchor by capability, not by commit membership

When a canonical fork source advances after a transfer map was approved, do not treat the new commit as an all-or-nothing replay. Compare the exact old and new anchors, group changed symbols by capability and owner, then classify each group against the narrow task contract.

For Family 13, the successor commit combined
```

## Implementation session log excerpt (last 50 lines)

```
0m
Implemented Family 13 diagnostic closure:

- Added `test:deliberation:km-integration` to `package.json`.
- Classified source anchor `90eeb86…`, explicitly deferring delivery/Slack/KM expansion.
- Regenerated plugin inventory; lockfile and SecretRef projections are current.
- Build, type checks, package boundary, SDK surface, focused suites, built runtime smoke, formatting, and import cycles passed.
- Autoreview: clean, zero findings.
- Production/tooling delta: +1 line.

Inherited non-green gates remain documented in `plans/checkpoints/quick-reef-7592.checkpoint.md`: source-checkout timeout, environment-variable ratchet, and existing Deliberation lint debt. External KM integration was not authorized.

Learning saved at `learnings/tooling/classify-moved-source-anchors-by-capability.md`.

```

## TDD proof provenance for this acceptance fix

Do not create or fabricate a fake RED after the original implementation exists. Reuse and link the historical genuine RED from the parent or previous proof when applicable, then capture fresh GREEN verification under this follow-up task.
