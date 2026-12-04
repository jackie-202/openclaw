# [acceptance-fix] [acceptance-fix] Restore Deliberation history read through a supported host capability: goal-001: Restore Deliberation h: goal-001: [acceptance-fix] Restore Deliberation history read through a supported

Auto-created by the monitor because the original task `dark-crag-4392` was accepted as done
but did not fully meet all acceptance goals.

## Primary goals (from original task)

- goal-001: [acceptance-fix] Restore Deliberation history read through a supported host capability: goal-001: Restore Deliberation h

### [BLOCKING] finding-001 - required_tdd_proof_missing / evidence

**Scope:** `goal-001`  
**Claim:** The required TDD proof does not establish byte-only truncation completeness.

**Observed**
The supplied regression fixture contains 50 oversized messages. The v2 handler marks a 50-message result incomplete before byte trimming, so its passing assertion of complete: false cannot demonstrate that final 32 KiB trimming independently changes completeness. The proof supplies no genuine RED for a fewer-than-50 byte-only fixture.

**Why this matters**
The canonical acceptance repair explicitly requires coverage where byte enforcement removes messages without the 50-message cap already making the result incomplete. With tddRequired true, the supplied proof is invalid for that required behavioral regression.

**Required action**
Add a fewer-than-50 oversized-message regression that proves byte trimming occurs and reports complete: false, and record valid RED provenance plus fresh GREEN evidence for that case.

**Evidence**

- file: `extensions/deliberation/src/history-read.test.ts:216`
- artifact: `plans/checkpoints/dark-crag-4392.red-green-proof.md`
- plan: `plans/2026-08-18_dark-crag-4392_restore-deliberation-history-read-through-a-supported-host.md`

## Context

- Original task: `dark-crag-4392`
- Reason: `acceptance_incomplete`
- The original task's code changes are preserved. Continue from that state.

## Instructions

Treat this as an evidence-only follow-up. Production-code changes are forbidden by default. You must inspect the parent implementation and evidence first, then supply only the missing acceptance evidence. Escalate only if that inspection lets you document a real implementation defect; in that case, make only the minimal fix with tests.

## Important: do not repeat completed work

The previous attempt partially succeeded. Review what is already committed before making changes. Do NOT revert or redo completed work. If the previous approach caused the failure, try a different approach.

## Original plan

Read the original plan at `/Users/michal/Projects/openclaw-upstream-sync-20260809-180149/plans/2026-08-18_dark-crag-4392_restore-deliberation-history-read-through-a-supported-host.md` for full context. Focus only on the unmet goals listed above.

## Recent learnings from previous attempt

### deliberation-v2-byte-cap-completeness.md

```
---
title: "V2 byte-cap completeness follows message removal"
date: 2026-08-18
category: architecture
component: shared
tags: [deliberation, history, byte-limit, truncation]
file_type: rules
---

# V2 byte-cap completeness belongs at the truncation point

Deliberation v2 builds a bounded history artifact under both message-count and serialized-byte limits. The page accumulator may detect an oversized response first, but the final byte-enforcement loop is the only owner that knows a message was actually discarded from the returned artifact.

Set `complete = false` in that loop immediately after
```

## Implementation session log excerpt (last 50 lines)

```
ge removal" --category "architecture" --component "shared" --tags "deliberation,history,byte-limit,truncation" --file-type "rules" --content-file tmp/dark-crag-4392-learning.md --output learnings/architecture/deliberation-v2-byte-cap-completeness.md
✓ Learning saved to learnings/architecture/deliberation-v2-byte-cap-completeness.md
[0m
Fixed v2 history completeness: final 32 KiB trimming now sets `complete: false` whenever it removes a message.

Verification passed:
- `node scripts/run-vitest.mjs extensions/deliberation/src/history-read.test.ts` (11 tests)
- `pnpm format extensions/deliberation/src/history-read.ts`
- `git diff --check`

Required proof: `plans/checkpoints/dark-crag-4392.red-green-proof.md`
Learning saved: `learnings/architecture/deliberation-v2-byte-cap-completeness.md`

```

## TDD proof provenance for this acceptance fix

Do not create or fabricate a fake RED after the original implementation exists. Reuse and link the historical genuine RED from the parent or previous proof when applicable, then capture fresh GREEN verification under this follow-up task.
