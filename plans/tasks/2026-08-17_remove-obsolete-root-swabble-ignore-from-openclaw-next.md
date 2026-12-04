# Remove obsolete root `Swabble/` ignore from OpenClaw Next

## Decision and evidence

Proposal `proposal-20260809-165021-f994b3`, Family 1, is **DROP** based on investigation task `calm-crag-2866`.

The report at `plans/investigations/calm-crag-2866_family1-swabble-ignore-evidence.md` found that current source/build/CI/runtime paths use `apps/swabble/**`, package-local build outputs, temp files, or user-home locations. Nothing generates a repository-root `Swabble/` directory.

## Required change

In `/Users/michal/Projects/openclaw-upstream-sync-20260809-180149/.gitignore`, remove only the obsolete root entry:

```text
Swabble/
```

Also remove the extra blank line introduced with it if needed, restoring the tagged upstream ending. Preserve all active `apps/swabble/**` and package-local Swift/Xcode ignore rules. Do not modify investigation reports/plans or unrelated files.

## Verification

- Confirm root `.gitignore` no longer contains an exact `Swabble/` entry.
- Confirm the resulting `.gitignore` has no diff against `v2026.8.1-beta.2` attributable to Family 1.
- Confirm active package-local Swabble ignore rules remain present.

## Acceptance

Family 1 contributes no retained runtime or repository behavior to OpenClaw Next, while active package-local ignore coverage remains unchanged.

Do not perform git operations.
