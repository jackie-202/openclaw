# openclaw-upstream-sync: Python 3.15 standard, deterministic parent and subprocess selection

User1563621612568322229 explicitly requests all our projects use3.15.0 consistently so agents cannot silently recreate mixed interpreters. Host has placed .python-version=3.15.0 at registered roots; this is a target declaration, NOT evidence old .venv migrated. Apple /usr/bin/python3 remains untouched. Existing active runtime envs must not be modified by worker.

## Deliver

Inspect repository instructions and actual Python tooling (including shell/Node/CI launchers). Make smallest project-owned source/config/test changes to standardize supported CPython3.15.0, use explicit project interpreter for parent and children, and fail clearly on mismatched project interpreter instead of silently falling back to /usr/bin/python3 or ambient PATH. Respect explicitly selected sandbox/foreign-origin negative tests and CLI portability; don't hardcode host absolute path into reusable package code. Prefer sys.executable for same-runtime children and established project bootstrap owner. No new parallel interpreter manager or generic wrapper. Preserve exact .python-version pin and adapt existing dependency metadata/lock where applicable with verified3.15 compatibility, no unrelated mass upgrades or global pip installs.

For scripts containing no Python invocations no artificial Python dependency is needed; characterize actual ownership rather than modifying Node runtime. Do not modify vendored upstream code to replace incidental illustrative snippets. Production Python runtime constraints must remain honest; any unsupported dependency is a blocker with exact evidence, not force-ignore-requires-python.

## Verify and handoff

Add hermetic tests proving3.15 selection/provenance and controlled child selection against an ambient mismatched python fixture; no actual system interpreter replacement. Use genuine task-scoped RED/GREEN per existing workflow where applicable, focused tests and unchanged registered full project gate. Existing tests under old env are not3.15 success. Worker may use synthetic disposable3.15 venv only for local tests with existing dependencies; do not replace project .venv, install/update global components or services. If preparation/dependencies unavailable, report precise host prerequisite and completed source changes honestly.
Write plans/checkpoints/python315-host-handoff.md with dependency/install commands supported by THIS project, required wheels/provenance and safe offline verification, all actual test versions/results, config/instruction references still needing host handling. Host owns final environment creation/cutover after dependency and test evidence. No runtime activation, deployment, restart, scheduler changes, real provider/model/message/replay, credentials/private profiles/state, destructive cleanup or sibling edits. Preserve historical outcomes and normal review/acceptance/TestGate. Any indispensable new source filename must be domain-qualified, not utils/helpers/state/common.

## Restricted Next role (overrides generic implementation wording)

This checkout is compatibility/porting only. Inspect and port completed fork Python3.15 tooling changes, if applicable; do not originate new source features or fixes here. If fork has no relevant Python invocation changes, report compatibility/no-op with actual inspection. No forced artificial Python runtime dependency. Primary implementation/testing belongs to fork.
