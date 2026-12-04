# Plan 2026-08-17: Remove obsolete root `Swabble/` ignore

Remove the ungenerated repository-root path while preserving active package build and Xcode ignores.

_Status: DRAFT_

## Progress

- [x] Resolve canonical plan path
- [x] Inspect source, evidence, and relevant guidance
- [x] Finalize implementation and verification steps

## Analysis

### Codebase Context

- `.gitignore:49` ignores `apps/swabble/Package.resolved`; `.gitignore:163` ignores `apps/swabble/build/`.
- `apps/swabble/.gitignore:5-9` retains local SwiftPM and Xcode artifact coverage.
- The obsolete root-only `Swabble/` line is `.gitignore:236`, separated from active rules by a blank line.

### Documentation and Evidence

- `plans/investigations/calm-crag-2866_family1-swabble-ignore-evidence.md:5-14` establishes that no current build, CI, runtime, or test writer resolves to root `Swabble/`; outputs use `apps/swabble/**`, temporary paths, or user-home locations.
- No product documentation or architecture diagram applies to this `.gitignore` cleanup.

### Knowledge Base

- `learnings/tooling/ignore-investigation-evidence-boundary.md`: keep exact root paths distinct from similarly named package paths and honor the no-Git-command boundary.
- `learnings/build-errors/wild-brook-0745-classify-build-failures-outside-the-changed-boundary.md`: use scoped validation; do not expand an unrelated build failure into this cleanup.
- Relevant skills: `recall-knowledge` for evidence discovery; `save-learning` for required session closeout.

## Implementation

1. Edit only `.gitignore`: remove the terminal `Swabble/` entry and its now-unneeded preceding blank line, restoring the prior file ending.
2. Leave `apps/swabble/Package.resolved`, `apps/swabble/build/`, and every entry in `apps/swabble/.gitignore` untouched.
3. Do not modify plans, investigation evidence, or unrelated files; do not run Git commands.

## Verification

1. Confirm `rg -n -- '^Swabble/$' .gitignore` produces no matches.
2. Confirm the active root rules remain with `rg -n -- '^apps/swabble/(Package\\.resolved|build/)$' .gitignore`.
3. Confirm package-local Swift/Xcode ignores remain with `rg -n -- '^/(\\.build|\\.swiftpm|DerivedData)$|^xcuserdata/$|^\\*\\.xcuserstate$' apps/swabble/.gitignore`.
4. Review the final `.gitignore` ending to ensure the removal leaves no extra blank line. The task prohibits Git operations, so treat restoring the specified tagged-upstream ending as an edit invariant rather than executing a tag diff.

## Files to Modify

| File         | Change                                                                             |
| ------------ | ---------------------------------------------------------------------------------- |
| `.gitignore` | Remove only the obsolete root `Swabble/` line and its adjacent surplus blank line. |

## TDD: skip

This is a one-line repository ignore cleanup with static content verification and no executable behavior to exercise through a test target.

## Dependencies

- The existing investigation verdict remains authoritative; no new dependency, generated artifact, or package change is needed.
