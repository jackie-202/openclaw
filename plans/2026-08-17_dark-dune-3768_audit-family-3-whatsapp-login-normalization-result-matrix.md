# Plan 2026-08-17: WhatsApp login normalization result matrix audit

## Analysis

### Codebase Context

- `extensions/whatsapp/src/login.ts:147` accepts the controller result as `unknown`; `buildLoginError()` at `:39` reduces non-object, partial, and malformed result values to a stable `Error` message before the CLI log at `:197`.
- `extensions/whatsapp/src/connection-controller.ts:297` owns the declared `WhatsAppLoginWaitResult` producer, including connection waits, socket creation failures, persistence failures, status-based retry, and terminal failed/logged-out result construction.
- `extensions/whatsapp/src/session-errors.ts:77` is a WhatsApp-local formatter that serializes arbitrary objects and preserves nested message/status fields; it does not redact credentials.
- `packages/normalization-core/src/error-coercion.ts:75` and `src/plugin-sdk/error-runtime.ts:19` expose generic formatting/coercion, but the CLI login path does not import either. Its `formatErrorMessage()` relies on an owner-supplied redactor, so it cannot be credited without tracing the actual caller.
- `extensions/whatsapp/src/login-qr.ts:191` consumes the same controller result separately and stringifies rejected values at `:241`, `:256`, and `:416`; `extensions/whatsapp/src/setup-finalize.ts:436` stringifies `loginWeb()` failures at `:437`. Keep these out of the retained CLI-patch verdict unless they can receive the same result object at the same boundary.
- Existing baseline coverage is `extensions/whatsapp/src/login.coverage.test.ts:204` plus `:216`; it checks a generic `Error`, `undefined`, partial result, and a well-formed failure. The supplied focused command additionally selects WhatsApp monitor and deliberation tests.

### Documentation

- `docs/channels/whatsapp.md:52` documents the operator-visible QR login command and retry expectations; the report must evaluate surfaced login text against this path.
- `docs/reference/test.md:60` permits one/few focused tests; use the registered focused command only if dependencies are ready.
- No PlantUML diagrams apply.
- `scripts/investigation-path.py` is absent. Use the mandated deterministic fallback, not the conflicting `docs/plans/investigations/` narrative path.

### Knowledge Base

- `learnings/tooling/investigation-read-only-evidence-boundaries.md`: treat this checkout as the entire evidence boundary; do not use Git commands.
- `learnings/tooling/investigation-report-paths-and-unsupported-outcomes.md`: path helper first; absent helper falls back to the task’s canonical investigation directory. Label unimplemented paths as unsupported rather than assuming behavior.
- `learnings/tooling/whatsapp-plugin-only-matrix-audit.md`: separate producer, decision, and transport boundaries; adapt this discipline to producer, normalizer, renderer, and visible login outcome.

## Available Skills

- `openclaw-testing`: choose the existing focused Vitest command if reproduction needs executable proof.
- `test-audit`: use only if the investigation concludes that the retained regression coverage is inadequate and recommends a future test change.
- `save-learning`: record the investigation-path and evidence-boundary learning after the work is complete.

## Investigation Steps

1. **Reproduce**
   - Run the registered focused command: `node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts extensions/deliberation`.
   - Record the seven retained `login.coverage` cases and their observed terminal messages; do not edit fixtures, tests, or source.
   - Exercise the existing exported login-result formatter only through ephemeral commands or existing test facilities for six values: `Error`, string, plain object, `null`/`undefined`, circular or throwing-to-string value, and an object/message containing a synthetic credential marker. Never use real credentials.

2. **Trace**
   - Follow every `waitForWhatsAppLoginResult()` terminal producer in `extensions/whatsapp/src/connection-controller.ts` to both consumers: CLI `loginWeb()` and QR `attachLoginWaiter()`.
   - Map direct throw/rejection routes that bypass the result union: credential-persistence failure, socket creation, connection wait, and QR rendering/setup catches.
   - Trace each consumer through its renderer (`buildLoginError`, `formatError`, `String`, or `Error.message`) to its runtime log, return value, or rethrow. Cite exact file and line ranges.

3. **Diagnose**
   - Inspect `openclaw/plugin-sdk/error-runtime` and `packages/normalization-core` call sites to prove whether a shared normalizer is invoked on each traced login path; distinguish structural coercion from redaction.
   - Build a six-row matrix with columns: input type, producer/rejection route, behavior without retained `buildLoginError` guard, behavior with guard, renderer, synthetic-marker exposure, and source citations.
   - For every row, check direct `message` adoption, `formatError` serialization, `String(value)`, causes, nested payload fields, circular/object fallback, getters/proxies, and status-code formatting. Do not infer redaction from a utility that the route does not call.
   - Issue `NECESSARY` only if a row reaches the CLI result boundary where the retained guard prevents a crash, unsafe rendering, or payload leak not covered upstream; otherwise issue `OBSOLETE` and name the proven shared path covering every row.

4. **Write Report**
   - Before creating the report, run `python3 scripts/investigation-path.py --task-id dark-dune-3768 --project . --touch` when the helper exists.
   - Because the helper is currently absent, create `plans/investigations/` if necessary and write only `plans/investigations/dark-dune-3768_family3-login-normalization-matrix.md`.
   - Include the full matrix, leakage check and rendering path per row, exact source citations, focused-test outcome, the bounded evidence statement, and a final standalone `Verdict: NECESSARY` or `Verdict: OBSOLETE`.
   - Do not modify source, tests, configuration, or commits; the report is the sole investigation artifact.

## Files to Modify

| File                                                                        | Change                                                      |
| --------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `plans/investigations/dark-dune-3768_family3-login-normalization-matrix.md` | Create the cited diagnostic report after the investigation. |

## TDD: skip

This is a read-only diagnostic investigation; existing focused tests provide reproduction evidence, while the sole deliverable is a report.

## Dependencies

- Existing `node_modules` must support the registered Vitest command; if unavailable, report the first actionable dependency error without installing or altering dependencies.
- The report must use synthetic markers only and must not print credentials or payload secrets.

---

_Status: DRAFT_
