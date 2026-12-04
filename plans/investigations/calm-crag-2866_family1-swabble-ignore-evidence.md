# Family 1: Swabble Ignore Evidence

## Evidence

- The task's retained baseline is present in the current root ignore file, exactly at `.gitignore:236`: `Swabble/`.
- No other current root or nested `.gitignore` pattern covers that root path. The only Swabble-specific root patterns target the active package: `.gitignore:49` is `apps/swabble/Package.resolved` and `.gitignore:163` is `apps/swabble/build/`. The package-local ignore file similarly covers only its own SwiftPM/Xcode artifacts: `apps/swabble/.gitignore:5-9` contains `/.build`, `/.swiftpm`, `/DerivedData`, `xcuserdata/`, and `*.xcuserstate`.
- The active package is rooted at `apps/swabble`, not `Swabble`: its manifest assigns targets beneath `Sources/` at `apps/swabble/Package.swift:20-37`. Both consuming manifests resolve that same directory with relative paths, at `apps/macos/Package.swift:27-30` and `apps/ios/project.yml:13-17`.
- Current build and CI paths also remain outside root `Swabble/`. CI caches `apps/macos/.build` at `.github/workflows/ci.yml:3473-3480`, builds the macOS package with `--package-path apps/macos` at `.github/workflows/ci.yml:3540-3559`, and invokes the iOS project at `apps/ios/OpenClaw.xcodeproj` at `.github/workflows/ci.yml:3710-3724`. The Swabble README documents `swift build` from its package context and its `.build/swift-tools` location at `apps/swabble/README.md:14-19`; that is in-package output, not a root `Swabble/` directory.
- Every current concrete Swabble runtime/test write site resolves elsewhere: configuration is under the user's `.config/swabble/config.json` at `apps/swabble/Sources/SwabbleCore/Config/Config.swift:49-51` and is created there at `apps/swabble/Sources/SwabbleCore/Config/Config.swift:70-75`; transcript storage is under the user's `Library/Application Support/swabble` at `apps/swabble/Sources/SwabbleCore/Support/TranscriptsStore.swift:11-14` and written at `apps/swabble/Sources/SwabbleCore/Support/TranscriptsStore.swift:27-28`; the service command writes a user LaunchAgent plist at `apps/swabble/Sources/swabble/Commands/ServiceCommands.swift:7-25`; transcription writes only the caller-supplied `--output` path at `apps/swabble/Sources/swabble/Commands/TranscribeCommand.swift:14,55-60`; and the config test writes a temporary UUID-named JSON file at `apps/swabble/Tests/swabbleTests/ConfigTests.swift:6-13`.
- A static checkout search found no path-construction or write operation resolving to root `Swabble/`. The only current root-path source references are path-routing tests: `src/scripts/ci-changed-scope.test.ts:224-234` and `test/scripts/changed-lanes.test.ts:2002-2010`. The latter explicitly calls the input a legacy Swabble deletion, so it is compatibility coverage for changed-path classification, not an artifact generator.

## Verdict

**DROP.** No inspected current build script, CI workflow, runtime writer, or fixture generator resolves to root `Swabble/`. The active package and every observed generated/runtime output use distinct `apps/swabble/**`, `apps/macos/.build`, `apps/ios/**`, temporary, or user-home paths. Although no alternate pattern covers root `Swabble/`, that does not justify retaining an ignore entry for a path that current code does not generate.

## Exact ignore lines to keep/remove

Remove `.gitignore:236`:

```gitignore
Swabble/
```

Keep the distinct active-package artifact rules:

```gitignore
# .gitignore:49
apps/swabble/Package.resolved

# .gitignore:163
apps/swabble/build/

# apps/swabble/.gitignore:5-7
/.build
/.swiftpm
/DerivedData
```

Final verdict: DROP
