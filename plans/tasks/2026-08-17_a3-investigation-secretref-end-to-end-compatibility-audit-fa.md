# A3 investigation: SecretRef end-to-end compatibility audit (Family 12)

## Objective

Determine whether the retained SecretRef implementation in OpenClaw Next preserves the currently deployed fork contract on target base `v2026.8.1-beta.2`, and issue a grounded verdict: `READY`, `NEEDS ADAPTATION`, or `BLOCKED`.

This is an investigation only. Do not implement production changes, modify source/config/generated artifacts, or broaden product behavior.

## Canonical context

- Proposal: `proposal-20260809-165021-f994b3`, Stage A3 / Family 12.
- Isolated checkout: `/Users/michal/Projects/openclaw-upstream-sync-20260809-180149`.
- The sync rule is compatibility-only: preserve deployed behavior and adapt representation/API only where target upstream requires it.
- Family 13 Deliberation remains blocked on this audit.

## Required audit chain

Trace representative SecretRef values through the complete repository-local lifecycle:

1. **Source/config acceptance**
   - Canonical credential/SecretRef schemas and registries.
   - Deliberation configuration fields using SecretRef.
   - Accepted literal/reference forms, precedence, and validation failures.
2. **Runtime resolution**
   - Resolution entry points and provider/source selection.
   - Missing, malformed, unavailable, and denied references.
   - Ensure resolved secret material is passed only to the intended runtime consumer.
3. **Doctor/config validation**
   - Behavior for valid references, unresolved references, malformed references, and unavailable providers.
   - Distinguish structural validation from live resolution where the deployed contract does.
4. **Redaction and surfaced errors**
   - Logs, thrown errors, doctor output, status/debug output, and serialization paths.
   - Use synthetic sentinel secret values only; prove sentinels do not appear in surfaced output.
5. **Non-persistence**
   - Verify resolved material is not written back into config, generated metadata, caches, task/session state, fixtures, snapshots, or other repository/runtime persistence surfaces covered by the implementation.
6. **Generated/docs consistency**
   - Compare canonical source schemas/registries with committed generated matrix/metadata/docs and source-checkout fixtures.
   - Classify drift precisely; do not regenerate artifacts in this task.

## Evidence expectations

- Build an explicit source → runtime → doctor → redaction → non-persistence matrix with file/symbol/test references.
- Inspect existing focused tests and run the smallest relevant repository-local test subsets or safe synthetic probes needed to validate claims.
- Never use real credentials or print secret values.
- Separate proven behavior, missing coverage, actual defect, and external/runtime unknown.
- If live external configuration would be required, record the unknown/follow-up instead of reading outside the allowed checkout.

## Scope boundary

Work only inside `/Users/michal/Projects/openclaw-upstream-sync-20260809-180149`. Do not inspect the production checkout, `~/.openclaw` config/credentials, workspace state, Mission Control, km-system, or any other repository. Do not mutate files except the final investigation report under `plans/investigations/`.

## Deliverable

Write `plans/investigations/<task-id>_family12-secretref-end-to-end-audit.md` containing:

- executive verdict: `READY`, `NEEDS ADAPTATION`, or `BLOCKED`;
- full compatibility matrix;
- exact evidence and commands/results;
- defects or missing tests, ranked by promotion impact;
- minimal follow-up implementation/test tasks if required;
- explicit statement whether Family 13 may proceed.

## Verdict criteria

- `READY`: full deployed contract is preserved on the target base, redaction/non-persistence are evidenced, and remaining gaps are non-blocking test polish.
- `NEEDS ADAPTATION`: a bounded implementation or coverage gap exists with a clear safe fix.
- `BLOCKED`: a contract/safety question cannot be resolved from repository-local evidence or secret exposure/non-persistence cannot be established safely.

Do not perform git operations.
