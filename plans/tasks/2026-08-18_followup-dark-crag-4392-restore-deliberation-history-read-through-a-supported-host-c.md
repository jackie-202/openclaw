# [acceptance-fix] Restore Deliberation history read through a supported host capability: goal-001: Restore Deliberation history read through a supported host capability

Auto-created by the monitor because the original task `cool-peak-5438` was accepted as done
but did not fully meet all acceptance goals.

## Primary goals (from original task)

- goal-001: Restore Deliberation history read through a supported host capability

### [BLOCKING] finding-001 - implemented_behavior_incorrect / correctness

**Scope:** `goal-001`  
**Claim:** A v2 history result truncated to the 32 KiB cap must report incomplete evidence.

**Observed**
The v2 handler removes oldest messages while the serialized message list exceeds 32 KiB, but that loop never sets complete to false; a response with fewer than 50 oversized messages can therefore be truncated while reporting complete: true.

**Why this matters**
This conflicts with the required v2 incomplete truncation semantics and can cause consumers to treat partial history as complete.

**Required action**
Set complete to false whenever byte-bound enforcement removes one or more messages, and cover byte-only truncation where the 50-message cap has not already made the result incomplete.

**Evidence**

- file: `extensions/deliberation/src/history-read.ts`

## Context

- Original task: `cool-peak-5438`
- Reason: `acceptance_incomplete`
- The original task's code changes are preserved. Continue from that state.

## Instructions

Use the concrete goals and findings above to repair the untrustworthy task outcome. Make the minimum implementation and test changes needed, and verify the repaired behavior.

## Important: do not repeat completed work

The previous attempt partially succeeded. Review what is already committed before making changes. Do NOT revert or redo completed work. If the previous approach caused the failure, try a different approach.

## Original plan

Read the original plan at `/Users/michal/Projects/openclaw-upstream-sync-20260809-180149/plans/2026-08-18_cool-peak-5438_restore-deliberation-history-read-through-a-supported-host.md` for full context. Focus only on the unmet goals listed above.

## Recent learnings from previous attempt

### account-bound-channel-history-capabilities.md

```
---
title: "Account-bound channel history capabilities"
date: 2026-08-18
category: architecture
component: shared
tags: [plugin-sdk, runtime-context, discord, lifecycle, pagination]
file_type: decisions
---

# Cross-plugin channel operations belong in account-bound runtime capabilities

When a non-channel plugin needs an operation owned by a channel plugin, do not restore a channel-specific SDK facade or pass host config into the consumer. OpenClaw already has the supported process-local transport: `channel-runtime-context`, keyed by exact channel, account, and capability.

Define a narrow tra
```

## Implementation session log excerpt (last 50 lines)

```
 passed.
- Targeted lint and docs MDX: passed.
- `pnpm plugin-sdk:surface:check`: passed.
- `pnpm build`: passed; removed Discord export failure is gone.
- Discord entrypoint profile: passed at 442.8 MB.
- RED/GREEN proof verified at `plans/checkpoints/cool-peak-5438.red-green-proof.md`.
- Learning saved at `learnings/architecture/account-bound-channel-history-capabilities.md`.

Blacksmith was unavailable because its CLI is missing, so heavy proof ran locally. The full changed gate stops on an unrelated pre-existing environment-variable budget failure (`505 > 503`). Autoreview could not launch because TruffleHog is not installed; an independent scoped review converged with no remaining findings. No live Discord credentialed round-trip was run.

https://docs.openclaw.ai/plugins/sdk-runtime

```

## TDD proof provenance for this acceptance fix

Do not create or fabricate a fake RED after the original implementation exists. Reuse and link the historical genuine RED from the parent or previous proof when applicable, then capture fresh GREEN verification under this follow-up task.
