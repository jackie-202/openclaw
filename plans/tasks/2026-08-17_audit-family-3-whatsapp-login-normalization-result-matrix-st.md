# Audit: Family 3 — WhatsApp login normalization result matrix (Stage A1)

Investigation-only. No code changes beyond the report file, no commits. Project: openclaw-upstream-sync (isolated checkout `~/Projects/openclaw-upstream-sync-20260809-180149`).

## Context
Proposal `proposal-20260809-165021-f994b3`, section `family-whatsapp-login`. Fork commit `1d066c8d2c5f` added defensive normalization of login failure results. Verdict BLOCKED: missing malformed/sensitive-result matrix. Retained baseline lives in `extensions/whatsapp/src/login.ts` + `login.coverage.test.ts` (7 tests passing).

## Task
1. Trace the current upstream login flow in the checkout: which call sites can surface a non-`Error` or malformed rejection to the boundary the fork patch guards?
2. Check whether a current upstream generic error normalizer already covers those paths (search for shared error normalization utilities used on login/connection failures).
3. Build the matrix: input result type (`Error`, plain string, plain object, null/undefined, unserializable value, value containing credentials/sensitive payload) × boundary behavior with and without the retained patch. Cite file/line for each.
4. Confirm no credential or payload leakage in surfaced error text for each row (quote the rendering path).
5. Verdict: NECESSARY (patch still required; list rows only it covers) or OBSOLETE (upstream normalizer covers all rows; patch can be dropped).

## Output
Report to `docs/plans/investigations/<task-id>_family3-login-normalization-matrix.md` in the checkout. Must contain the matrix and the leakage check per row. Final note: verdict NECESSARY or OBSOLETE.

## Constraints
- Read-only except the report file. No git operations.
