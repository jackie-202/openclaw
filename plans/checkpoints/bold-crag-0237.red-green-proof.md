# RED/GREEN Proof: bold-crag-0237

## RED Phase

Recorded before substantive investigation report work and before any production-code change.

- Deliverable under test: a repository-local report comparing the current canonical production-fork Deliberation tree with the checked-out upstream-sync target.
- Initial failing state: `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md` does not yet exist, so the required inventory, transfer classifications, anchors, and command evidence are absent.
- Expected verification: the final report exists at the canonical path, covers all nine Deliberation contract areas across both Git trees, uses only the six allowed transfer classifications, and records focused repository-local proof.
- Scope guard: this investigation will not change production code, tests, generated metadata, configuration, runtime state, or live services.

## GREEN Phase

The deliverable now exists at `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md`.

- Structure proof: all nine required top-level report sections and all nine named Deliberation contract rows are present.
- Classification proof: the transfer table uses all and only the six allowed classifications.
- Two-tree proof: exact source `03639ab0774c8a7a47f5301457e6c76a0474c415`, target `1b08c54f1ca646c41965413d8cf2644cc4e5b922`, upstream tag object/peeled commit, retained replay, merge base, path histories, and direct tree differences are recorded.
- Focused test proof: the required Vitest command passed 292 tests across 23 files.
- Diagnostic build proof: `pnpm build` reproduced the report's `readMessagesDiscord` missing-export stop condition and was intentionally not repaired.
- Format/scope proof: Oxfmt passes for all three task artifacts; no production, test, generated, config, or runtime file was modified by this task.
