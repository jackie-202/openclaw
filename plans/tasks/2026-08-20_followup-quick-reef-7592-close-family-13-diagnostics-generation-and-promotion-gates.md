# [acceptance-fix] Close Family 13 diagnostics generation and promotion gates: goal-001: Close Family 13 diagnostics generation and promotion gates

Auto-created by the monitor because the original task `bold-crag-7768` was accepted as done
but did not fully meet all acceptance goals.

## Primary goals (from original task)

- goal-001: Close Family 13 diagnostics generation and promotion gates

### [BLOCKING] finding-001 - required_implementation_missing / correctness

**Scope:** `goal-001`  
**Claim:** Family 13 diagnostics generation and promotion gates were not closed.

**Observed**
The checkpoint records that the production source anchor moved and that the task therefore stopped before adding the root diagnostic script, regenerating canonical artifacts, or running the repository-local promotion gates.

**Why this matters**
Stopping on the unclassified production delta satisfies the task's safety condition, but it leaves the task's objective and required deliverables incomplete rather than delivered.

**Required action**
Classify the new production Deliberation delta, refresh the Family 13 transfer plan, then complete the required diagnostic wiring, canonical regeneration checks, and repository-local promotion gates without silently promoting the delta.

**Evidence**

- file: `plans/tasks/2026-08-18_close-family13-diagnostics-generation-and-promotion-gates.md`
- plan: `plans/2026-08-20_bold-crag-7768_close-family-13-diagnostics-generation-and-promotion-gates.md`
- artifact: `plans/checkpoints/bold-crag-7768.checkpoint.md`

## Context

- Original task: `bold-crag-7768`
- Reason: `acceptance_incomplete`
- The original task's code changes are preserved. Continue from that state.

## Instructions

Use the concrete goals and findings above to repair the untrustworthy task outcome. Make the minimum implementation and test changes needed, and verify the repaired behavior.

## Important: do not repeat completed work

The previous attempt partially succeeded. Review what is already committed before making changes. Do NOT revert or redo completed work. If the previous approach caused the failure, try a different approach.

## Original plan

Read the original plan at `/Users/michal/Projects/openclaw-upstream-sync-20260809-180149/plans/2026-08-20_bold-crag-7768_close-family-13-diagnostics-generation-and-promotion-gates.md` for full context. Focus only on the unmet goals listed above.

## Recent learnings from previous attempt

### refresh-source-anchors-before-promotion-edits.md

```
---
title: "Refresh source anchors before promotion-side edits"
date: 2026-08-20
category: tooling
component: general
tags: [upstream-sync, source-anchor, promotion-gate, deliberation]
file_type: checklist
---

# Refresh source anchors before promotion-side edits

For fork-to-upstream promotion tasks, refresh the named canonical production ref before adding even a small diagnostic script or running generators. A previously authenticated source anchor can advance between investigation and implementation while the target worktree remains unchanged.

If the refreshed commit changes runtime owners
```

## Implementation session log excerpt (last 50 lines)

```
 ref moved from `03639ab…` to `90eeb86…` (`feat: complete deliberation delivery runtime`).
- Delta: 35 scoped files, +7,922/-498.
- It activates final delivery and adds Slack intake/history, delivery targets, durable thread state, contracts, and diagnostics.
- This invalidates the prior Family 13 classification, triggering `plans/2026-08-20_bold-crag-7768_close-family-13-diagnostics-generation-and-promotion-gates.md:147`.
- No diagnostic wiring, generated artifacts, Family 12 behavior, label routing, or existing worktree changes were modified.
- Tests/build/promotion gates and external KM/live operations were intentionally not run.
- Checkpoint updated: `plans/checkpoints/bold-crag-7768.checkpoint.md`.
- Learning saved: `learnings/tooling/refresh-source-anchors-before-promotion-edits.md`.

```

## TDD proof provenance for this acceptance fix

Do not create or fabricate a fake RED after the original implementation exists. Reuse and link the historical genuine RED from the parent or previous proof when applicable, then capture fresh GREEN verification under this follow-up task.
