# Drop deferred WhatsApp login-normalization customization from OpenClaw Next

## Decision

Proposal `proposal-20260809-165021-f994b3`, Family 3, was approved as **DROP/DEFER** by Michal on 2026-08-17.

The audit report is already in this repository at `plans/investigations/dark-dune-3768_family3-login-normalization-matrix.md`. It found that the retained guard handles malformed fulfilled results, but WhatsApp is currently disconnected and the guard does not cover the more important sensitive rejected-payload leakage path. If WhatsApp is re-enabled, the complete login/QR error boundary and redaction must be redesigned against then-current upstream.

## Required change

Remove only the retained Family 3 delta from the current sync branch, restoring the tagged upstream behavior for these files:

- `extensions/whatsapp/src/login.ts`: remove `LoginResultLike`, `asLoginResultLike`, `formatLoginStatusCode`, exported `buildLoginError`, the `unknown` result/call-site adaptations, and the related guarded error construction introduced by the retained customization.
- `extensions/whatsapp/src/login.coverage.test.ts`: remove imports and tests added solely for `buildLoginError`.

Use the current tagged sync base (`v2026.8.1-beta.2`) as the behavioral reference, but preserve any unrelated concurrent changes if present. Do not remove investigation reports/plans.

Do not change the already-completed Family 2 removal, ordinary WhatsApp behavior beyond reverting this Family 3 delta, Deliberation, config metadata, or unrelated files.

## Scope boundary

Work only in `/Users/michal/Projects/openclaw-upstream-sync-20260809-180149`. Do not inspect or modify production checkout, workspace config, proposal state, or other repositories.

## Verification

- Confirm no `buildLoginError`, `LoginResultLike`, `asLoginResultLike`, or `formatLoginStatusCode` references remain in WhatsApp source/tests.
- Confirm the resulting diff for `login.ts` and `login.coverage.test.ts` against `v2026.8.1-beta.2` contains no Family 3 delta.
- Run focused WhatsApp login coverage and the registered WhatsApp monitor/login test command.
- Record exact commands/results in the final note.

## Acceptance

OpenClaw Next no longer retains the deferred Family 3 login-normalization customization; the investigation evidence remains available, Family 2 stays removed, and focused WhatsApp tests pass.

Do not perform git operations.
