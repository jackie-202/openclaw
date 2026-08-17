# Audit: Family 1 — Swabble ignore evidence (Stage A1)

Investigation-only. No code changes, no commits. Project: openclaw-upstream-sync (isolated checkout `~/Projects/openclaw-upstream-sync-20260809-180149`, branch `sync/clean-upstream-20260809-180149`).

## Context
Proposal `proposal-20260809-165021-f994b3`, section `family-local-hygiene`. Fork commit `c387494b4769fd0d2ec94929262a9be4fbbc5b05` added a `.gitignore` entry for a locally generated `Swabble` artifact. Verdict BLOCKED: missing exact ignore evidence.

## Task
1. Determine whether the `Swabble` path is still generated on the current upstream base (search build scripts, plugin runtime, test fixtures in the checkout; check whether anything writes that path).
2. Check whether current upstream `.gitignore` (or nested ignore files) already covers the same artifact under another pattern.
3. Inspect the working tree: is the `Swabble` entry present in the modified `.gitignore` of the retained baseline? Quote the exact lines.
4. Verdict: RETAIN (keep ignore entry, cite generator evidence) or DROP (nothing generates it / upstream covers it), with exact file/line evidence for each claim.

## Output
Write the report to `docs/plans/investigations/<task-id>_family1-swabble-ignore-evidence.md` inside the checkout. Structure: Evidence, Verdict, Exact ignore lines to keep/remove. Final note must state verdict RETAIN or DROP explicitly.

## Constraints
- Read-only except the report file.
- No git operations.
