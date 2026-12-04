# Plan 2026-08-17: SecretRef End-to-End Compatibility Audit

Diagnose retained SecretRef behavior through the Deliberation KM credential path, using repository-local evidence only and making no product changes.

## Analysis

### Codebase Context

- `extensions/deliberation/src/config.ts` accepts `km.credential` through SDK `SecretInput`; the plugin config is strict and keeps `failClosed: true`.
- `extensions/deliberation/src/km-client.ts` resolves that field immediately before constructing the KM `Authorization` header and converts any resolution failure to `KmRequestError("credential")`.
- `src/plugin-sdk/secret-input.ts` exposes the canonical public schema and runtime helpers; `src/config/types.secrets.ts` defines literal/ref precedence and strict versus inspect resolution states.
- `src/secrets/ref-contract.ts` owns source/provider/id grammar; `src/secrets/resolve.ts` resolves `env`, `file`, `exec`, and `store`, including unavailable, policy-denied, malformed, and bounded provider failures.
- `src/config/redact-snapshot.ts` redacts sensitive snapshots and SecretRef ids. Do not infer KM-client error redaction from this module; trace the concrete producer-to-renderer path.
- `extensions/deliberation/src/config.test.ts`, `extensions/deliberation/src/km-client.test.ts`, `src/secrets/resolve.test.ts`, `src/config/types.secrets.resolution.test.ts`, and `src/secrets/runtime-*.test.ts` are the focused evidence candidates.

### Documentation And Contracts

- `docs/gateway/secrets.md` defines accepted forms, source grammar, precedence, activation, read-only diagnostics, redaction, and persistence expectations.
- `extensions/deliberation/openclaw.plugin.json` is the plugin’s committed config-schema/metadata projection; compare it with `extensions/deliberation/src/config.ts` and its fixture tests without regenerating anything.
- `src/config/schema.base.generated.test.ts` demonstrates the committed generated-schema parity checks for core SecretRef grammar.

### Investigation Constraints

- Work only in this checkout. Use synthetic values whose literal text is never emitted in terminal output or committed artifacts.
- Do not use Git commands, external configuration, real credentials, or exec providers outside safe test fixtures.
- Record source-proven behavior, missing coverage, defects, and external/runtime unknowns separately. Do not convert an unknown into a defect.

### Knowledge Applied

- `learnings/tooling/investigation-report-path-precedence.md`: resolve the report helper before trusting prose paths; trace the actual formatter/renderer rather than crediting a generic redactor.
- `learnings/runtime-errors/whatsapp-login-error-boundary-redaction.md`: prove producer, normalizer, and visible renderer independently; a safe helper result is not egress proof.
- `learnings/patterns/wild-brook-0745-protect-whatsapp-config-removal-at-both-schema-scopes.md`: compare source schema with every committed projection and scope, not just TypeScript types.

## Available Skills

- `compound-plan`: owns this plan and its canonical path.
- `recall-knowledge`: supplied repository learnings for the evidence model.
- `tdd`: not applicable because this investigation must not alter behavior or tests.
- `save-learning`: record the planning-path and evidence-boundary learning after the plan is complete.

## Investigation Steps

1. **Reproduce**
   - Read the full Deliberation config/KM-client tests and the focused SecretRef resolution, runtime, diagnostic, and redaction tests.
   - Run the smallest existing repository-local subsets first:
     `node scripts/run-vitest.mjs extensions/deliberation/src/config.test.ts extensions/deliberation/src/km-client.test.ts src/config/types.secrets.resolution.test.ts src/secrets/resolve.test.ts`.
   - If a path is untested, use a temporary, non-persisted synthetic probe only when existing tests cannot establish it; capture the command, exit result, and assertions without printing the sentinel.
   - Cover one literal credential and env/file/exec/store references where the current test harness can safely supply them; cover unresolved, malformed, unavailable, and policy-denied forms.

2. **Trace**
   - Create a source-to-runtime matrix for `plugins.entries.deliberation.config.km.credential`: accepted input, parser/manifest schema, precedence, resolver entry point, active owner, resolved-value consumer, and expected failure category.
   - Follow `resolveConfiguredSecretInputString` through its public SDK runtime seam to the shared resolver and verify whether Deliberation is registered for runtime activation or resolves only at request time.
   - Trace doctor/config validation separately from runtime: identify structural parsing, read-only/degraded resolution, and any Deliberation-specific validation. Mark no registered owner/doctor path as a bounded compatibility gap, not an assumption.
   - Trace every path that can surface the KM credential failure: thrown `KmRequestError`, plugin hooks/callers, logs, status/debug/doctor output, serialization, and config snapshots.
   - Trace persistence writers and generated surfaces reachable from the resolved credential. Verify source config retains the reference and test/process artifacts do not receive the synthetic resolved value.

3. **Diagnose**
   - Compare observed behavior with the deployed-contract claims encoded in `docs/gateway/secrets.md`, Deliberation’s manifest/config tests, and repository-local compatibility fixtures for target base `v2026.8.1-beta.2`.
   - Compare `extensions/deliberation/src/config.ts`, `extensions/deliberation/openclaw.plugin.json`, README/docs mentions, and committed schema/metadata fixtures; classify exact source, projection, or documentation drift without regeneration.
   - Complete the matrix with columns: representative input; source/schema acceptance; resolution/consumer; doctor behavior; surfaced-error/redaction proof; non-persistence proof; evidence reference; classification.
   - Apply verdict criteria strictly: `READY` only with direct redaction and non-persistence proof; `NEEDS ADAPTATION` for a bounded safe gap; `BLOCKED` for unresolved contract/safety proof. State whether Family 13 can proceed.

4. **Write Report**
   - Before reporting, run `python3 scripts/investigation-path.py --task-id dark-cove-2012 --project . --touch` when that helper exists.
   - If it is absent, create `plans/investigations/` if necessary and write only `plans/investigations/dark-cove-2012_a3-investigation-secretref-end-to-end-compatibility-audit-family-12.md`, using the required lowercase-ASCII title-derived fallback slug.
   - Write the executive verdict, complete matrix, exact commands/results, ranked promotion-impact findings, minimal follow-up tasks, and explicit Family 13 decision. Do not edit source, config, generated artifacts, or fixtures.

## Files To Inspect

| Path                                                                                               | Investigation purpose                                             |
| -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `extensions/deliberation/src/config.ts`                                                            | Deliberation SecretInput acceptance and validation.               |
| `extensions/deliberation/src/km-client.ts`                                                         | Resolution-to-KM-header consumer and error boundary.              |
| `extensions/deliberation/openclaw.plugin.json`                                                     | Committed plugin schema projection.                               |
| `extensions/deliberation/src/{config,km-client}.test.ts`                                           | Plugin-boundary behavior and failures.                            |
| `src/plugin-sdk/{secret-input.ts,secret-input-runtime.ts}`                                         | Public plugin seam and runtime resolver contract.                 |
| `src/config/{types.secrets.ts,redact-snapshot.ts}`                                                 | Input precedence, resolution states, and config-output redaction. |
| `src/secrets/{ref-contract.ts,resolve.ts,runtime.ts,runtime-prepare.runtime.ts,resolve-errors.ts}` | Grammar, resolution, owner activation, and safe diagnostics.      |
| `src/{config,cli,security}/**/*secret*.test.ts`                                                    | Doctor/config/status/audit evidence and redaction coverage.       |
| `docs/gateway/secrets.md`                                                                          | Deployed SecretRef contract and doctor/runtime distinction.       |

## TDD: skip

This is a plan-only diagnostic investigation: it must run existing tests/probes for evidence but must not add tests or alter implementation behavior.

## Dependencies

- Existing dependencies must already be installed; if a focused test cannot start because dependencies are missing, run `pnpm install` once and record the first actionable failure if it remains blocked.
- The investigation uses only repository-local synthetic environment/test fixtures. Any fact requiring a live secret provider or deployed configuration remains an explicit unknown.

---

_Status: DRAFT_
