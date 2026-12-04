# Plan 2026-08-17: Drop deferred WhatsApp login-normalization customization

_Status: DRAFT_

## Progress

- [x] Initialize canonical plan path
- [x] Validate current source, audit evidence, scoped guidance, and tagged behavior
- [x] Define the bounded removal and verification sequence

## Analysis

### Codebase Context

- `extensions/whatsapp/src/connection-controller.ts:247` defines the closed `WhatsAppLoginWaitResult` union returned by `waitForWhatsAppLoginResult()`; `login.ts` can consume it directly without the Family 3 `unknown` adapter.
- `extensions/whatsapp/src/login.ts:17` contains the complete Family 3 production delta: four helper symbols plus guarded call-site handling at `login.ts:147` and `login.ts:171`.
- `extensions/whatsapp/src/login.coverage.test.ts:8` imports `buildLoginError`; its sole direct coverage is the three-case block at `login.coverage.test.ts:216`.
- Raw tagged files at `v2026.8.1-beta.2` confirm the target shape: direct `result.outcome` branches, direct `Error` construction with `result.error` as cause, and only the four existing `loginWeb` flow tests.

### Evidence And Rules

- `plans/investigations/dark-dune-3768_family3-login-normalization-matrix.md` must remain unchanged; it proves the guard covers malformed fulfilled values but not the sensitive rejected-payload route.
- `extensions/AGENTS.md` keeps this private login behavior within the WhatsApp plugin boundary; no SDK, docs, metadata, or dependency surface changes are needed.
- `learnings/runtime-errors/defer-whatsapp-login-boundary-redesign.md` requires deleting the partial guard and its test-only export while retaining the audit for a future complete redesign.
- `learnings/runtime-errors/whatsapp-login-error-boundary-redaction.md` requires treating typed fulfilled results and rejected-payload redaction as separate concerns; do not add replacement normalization or redaction in this removal.
- `learnings/build-errors/wild-brook-0745-classify-build-failures-outside-the-changed-boundary.md` keeps unrelated Deliberation failures outside this patch while retaining the registered cross-surface test command.
- Knowledge search used the local fallback because collection `openclaw-upstream-sync-20260809-180149-learnings` was unavailable.

## Available Skills

- `compound-plan`: owns this plan document and canonical path.
- `recall-knowledge`: supplies the removal and verification constraints above.
- `save-learning`: records the planning-session learning after this plan is finalized.
- `tdd`: intentionally skipped below because the approved change deletes a private seam and its sole direct tests.

## Implementation

1. Capture non-Git reference diffs for both target files before editing with `diff -u <(curl -fsSL 'https://raw.githubusercontent.com/openclaw/openclaw/v2026.8.1-beta.2/extensions/whatsapp/src/login.ts') extensions/whatsapp/src/login.ts` and the equivalent `login.coverage.test.ts` URL/path; use only the identified Family 3 hunks as the edit boundary.
2. In `extensions/whatsapp/src/login.ts`, delete `LoginResultLike`, `asLoginResultLike`, `formatLoginStatusCode`, and exported `buildLoginError`; remove the explicit `unknown` result annotation and `shapedResult`; restore direct branching on `result.outcome`, `result.restarted`, `result.message`, and `result.error` exactly as the tagged file does.
3. Preserve credential-persistence rethrowing, socket replacement, QR rendering, success/logged-out messages, and deferred socket close. Restore only the tagged logged-out `Error` and generic failure `Error` construction; do not redesign rejection formatting or redaction.
4. In `extensions/whatsapp/src/login.coverage.test.ts`, remove only `buildLoginError` from the import and delete the three-case `describe("buildLoginError")` block. Keep all four `loginWeb coverage` cases unchanged.
5. Run `rg -n 'buildLoginError|LoginResultLike|asLoginResultLike|formatLoginStatusCode' extensions/whatsapp/src`; require no matches.
6. Repeat both raw-tag `diff -u` commands. The currently inspected files should match exactly; if concurrent unrelated edits appear during implementation, retain them and verify that no residual hunk contains Family 3 symbols or adaptations.
7. Run `node scripts/run-vitest.mjs extensions/whatsapp/src/login.coverage.test.ts` and then the registered command `node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts extensions/deliberation`.
8. Record each symbol search, tag comparison, and test command with its exit status/result in the final note. Do not run Git commands or alter investigation reports, Family 2 removal, Deliberation, config metadata, or unrelated files.

## Files To Modify

| File                                             | Change                                                                                          |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `extensions/whatsapp/src/login.ts`               | Remove the Family 3 normalization/error-builder layer and restore tagged typed-result handling. |
| `extensions/whatsapp/src/login.coverage.test.ts` | Remove the helper import and three helper-only tests.                                           |

## TDD: skip

This is a tagged-upstream parity restoration that deletes a private test-only seam and its sole direct tests; a new RED test would retain or redefine the deferred behavior. Use the existing four boundary-level login tests as regression proof.

## Dependencies

- The raw `v2026.8.1-beta.2` GitHub files remain the non-Git behavioral reference.
- Existing dependencies must support both focused Vitest commands; no install, schema, config, docs, or generated-artifact work is planned.
