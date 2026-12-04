# Plan 2026-08-20: Close remaining Family 13 diagnostic artifacts

Deliver the two preserved but previously omitted artifacts as the explicit acceptance-fix change set.

## Analysis

### Codebase context

- `package.json:1783` already contains the exact required `test:deliberation:km-integration` command in the preserved dirty diff; keep its unrelated `channel-history-runtime` export hunk intact.
- `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md:218-238` is untracked and already contains the superseding `90eeb86...` classification, including explicit delivery, Slack, KM, and source-era-shape deferrals.
- The acceptance failure is delivery/provenance, not missing workspace content: both required artifacts must be included explicitly in this follow-up's task-scoped implementation evidence.

### Relevant documentation

- `plans/2026-08-20_quick-reef-7592_close-family-13-diagnostics-generation-and-promotion-gates.md` defines the exact script and transfer classification.
- `plans/checkpoints/quick-reef-7592.checkpoint.md` records prior verification but does not itself supply either implementation artifact.
- No PlantUML or product/API documentation change is required for this metadata-and-evidence repair.

### Knowledge base

- `learnings/tooling/classify-moved-source-anchors-by-capability.md`: copy only the unchanged diagnostic seam; retain target repairs; defer delivery, Slack, and expanded external contracts.
- `learnings/test-failures/acceptance-evidence-isolate-boundary.md`: do not fabricate a new RED or relabel unrelated proof for an evidence-only follow-up.
- Recall used the deterministic local backend because the QMD collection was unavailable; this is an allowed cache miss.

## Available Skills

- `task-evidence`: link the parent task's genuine historical proof without inventing a RED.
- `validate-implementation`: confirm the final task-scoped artifact set matches the acceptance finding.
- `save-learning`: mandatory final implementation-session action.

## Implementation

1. Re-read the preserved `package.json` diff and keep exactly this root script entry without duplicating it or disturbing concurrent script/export changes:

   ```json
   "test:deliberation:km-integration": "node --import tsx --test extensions/deliberation/scripts/km-listener.cross-repo.ts"
   ```

2. Re-read the transfer map's `Superseding source classification (90eeb86...)` section and retain its exact source anchor plus these decisions: keep current target repairs, copy only the unchanged diagnostic command, generate/check target-owned projections, and defer active delivery, Slack, expanded KM contracts, and obsolete source-era shapes.
3. Include `package.json` and `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md` explicitly in the follow-up's task-scoped implementation evidence. Do not rewrite already-correct content merely to manufacture a diff.
4. Create `plans/checkpoints/bright-dune-9399.checkpoint.md` naming both delivered paths and exact line/range evidence. Link genuine parent proof with `task-evidence`; state that test execution and gate interpretation are owned by Test Gate.
5. Inspect the task-specific delta separately from unrelated dirty-worktree changes. Record the acceptance-fix delta as one root tooling/config line plus evidence documentation, with zero runtime production LOC and no activation of deferred behavior.
6. Run `validate-implementation` against finding-001, then invoke `save-learning` as the final action and save at least one learning.

## Files to Modify

| Path                                                                                              | Change                                                                                            |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `package.json`                                                                                    | Preserve and deliver the exact named diagnostic script entry already present in the dirty diff.   |
| `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md` | Preserve and deliver the existing `90eeb86...` superseding classification and explicit deferrals. |
| `plans/checkpoints/bright-dune-9399.checkpoint.md`                                                | Record task-scoped artifact provenance and hand test-gate interpretation to Test Gate.            |

## TDD: skip

This repair supplies package metadata and investigation evidence that already exist in the preserved worktree; a duplicate string test or fabricated post-implementation RED would not protect runtime behavior.

## Verification

- Confirm `git diff -- package.json` contains the exact script hunk.
- Confirm the transfer map contains the full `90eeb86db1e74fc6048a641a5095cdd4b665d72c` anchor and every superseding classification row.
- Confirm `git status --short -- package.json plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md plans/checkpoints/bright-dune-9399.checkpoint.md` exposes all required task artifacts.
- Run `git diff --check -- package.json` and inspect the new Markdown files for conflict markers or malformed tables.
- Do not run or interpret repository tests, generation gates, KM integration, live Gateway, provider/channel credentials, or external KM state in this task; Test Gate owns those outcomes.

---

_Status: DRAFT_
