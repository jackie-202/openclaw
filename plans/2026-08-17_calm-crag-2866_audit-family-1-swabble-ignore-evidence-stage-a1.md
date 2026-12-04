# Plan 2026-08-17: Audit Family 1 Swabble Ignore Evidence (Stage A1)

Establish a source-backed RETAIN or DROP verdict for the root `Swabble/` ignore entry without changing product code or repository metadata.

## Analysis

### Context from the checkout

- `.gitignore:236` is the retained-baseline entry to assess: `Swabble/`.
- `apps/swabble/` is the active Swift package; its `Package.swift`, scripts, runtime sources, and tests are the first generator candidates.
- Repository build and CI scripts contain Swift/Xcode invocations, so inspect their output paths as well as the Swabble package itself.
- `plans/tasks/2026-08-17_audit-family-1-swabble-ignore-evidence-stage-a1.md` is task input only; do not modify it.

### Documentation and knowledge

- `VISION.md:21-23` prioritizes safe defaults, bug fixes, and stability; keep the verdict evidence-based and scoped.
- `recall-knowledge` returned no applicable learning files (`backend: local`; collection unavailable), so use the task constraints and repository guidance directly.
- Relevant available skills: `recall-knowledge` for planning research; `save-learning` for the required post-task learning capture.

## Approach

Use the supplied checkout as the current upstream-base evidence. The task forbids Git commands, so do not establish or compare refs, diffs, status, or history. Classify every candidate as one of: writes root `Swabble/`, writes a different path, or only references the name/path.

## Investigation Steps

1. **Reproduce**
   - Read the root `.gitignore` around line 236 and enumerate every root and nested `.gitignore` file.
   - Search the checkout for exact `Swabble/`, path construction targeting a root `Swabble` directory, and build-output mechanisms (`xcodebuild`, `swift build`, file-write APIs, fixture setup).
   - Do not execute builds, tests, fixtures, or runtime commands; record only static evidence.

2. **Trace**
   - Read each positive build-script, CI, plugin/runtime, and fixture candidate in full enough context to identify its resolved output path.
   - Separate active `apps/swabble/**` paths from the root `Swabble/` directory being ignored; package-name references do not prove root-directory generation.
   - For every ignore pattern, determine whether it covers root `Swabble/` or only nested build outputs such as `.build` and `DerivedData`.

3. **Diagnose**
   - Quote the exact root `.gitignore` line(s) containing `Swabble/` and identify any duplicate or broader matching ignore pattern with file and line references.
   - Decide **RETAIN** only if an inspected current writer/generator resolves to root `Swabble/` and no existing pattern already covers it.
   - Decide **DROP** if no current writer/generator resolves there or an existing pattern already covers it; cite the exhaustive search scope and every relevant ignore pattern.

4. **Write Report**
   - Before writing, run `python3 scripts/investigation-path.py --task-id calm-crag-2866 --project . --touch` when the helper exists, then write only to its returned path.
   - The helper is absent in this checkout. Create `plans/investigations/` if needed and use the required deterministic fallback: `plans/investigations/calm-crag-2866_family1-swabble-ignore-evidence.md`.
   - Do not use the task-input location `docs/plans/investigations/`; the investigation-specific rules make `plans/investigations/` canonical.
   - Structure the report as `## Evidence`, `## Verdict`, and `## Exact ignore lines to keep/remove`; cite exact `path:line` evidence and end with `Final verdict: RETAIN` or `Final verdict: DROP`.
   - Leave all files unchanged except this final report.

## Files to Modify

| File                                                                     | Change                                                                                                                                                       |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `plans/investigations/calm-crag-2866_family1-swabble-ignore-evidence.md` | Create the read-only investigation report, unless `scripts/investigation-path.py` exists when the investigation runs and returns a different canonical path. |

## TDD: skip

This is a static, read-only evidence investigation whose sole output is a report; no product behavior or automated test target changes.

## Constraints

- No code changes, commits, Git commands, builds, test runs, or runtime execution.
- Do not infer generation from names, imports, dependency declarations, or historical changelog text; cite a current write/output site or record its absence.
- Save at least one learning through `skill:save-learning` after the investigation work is complete.

---

_Created: 2026-08-17_
_Status: DRAFT_
