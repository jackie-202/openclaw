# Plan 2026-08-20: Close Family 13 Diagnostics Generation And Promotion Gates

Restore the missing diagnostic command, refresh canonical projections, and promote only after the repaired Family 13 boundaries and source delta are proven together.

_Status: DRAFT_

## Progress

- [x] Phase 0: Config + init
- [x] Phase 1: Research
- [x] Phase 2: Knowledge
- [x] Phase 3: Synthesis

## Analysis

### Codebase Context

- `package.json` lacks the documented root entry point; production source `03639ab0774c8a7a47f5301457e6c76a0474c415` supplies exactly `node --import tsx --test extensions/deliberation/scripts/km-listener.cross-repo.ts`.
- `.github/labeler.yml:362-366` already routes `extensions/deliberation/**` and `docs/plugins/reference/deliberation.md`; verify and leave it untouched unless a minimal merge is required.
- `scripts/generate-plugin-inventory-doc.mts` projects manifests/packages into `docs/plugins/plugin-inventory.md`, `docs/plugins/reference.md`, and `docs/plugins/reference/**`; use `pnpm plugins:inventory:gen` then `pnpm plugins:inventory:check`.
- `extensions/deliberation/openclaw.plugin.json` is the canonical Deliberation SecretRef input. `src/secrets/target-registry.docs.test.ts` is the current canonical projection drift gate; no supported writer exists, so never hand-edit its JSON/Markdown outputs.
- `extensions/deliberation/package.json` and workspace manifests own the `pnpm-lock.yaml` projection; regenerate with `pnpm install`, then prove frozen parity.
- The inbound-claim, account-bound history-read, and expected-hook repairs are already present in the worktree and have focused boundary tests. This task verifies them; it does not reopen their owners.
- `scripts/test-built-plugin-singleton.mts` and `scripts/test-built-deliberation-runtime.mjs` provide plain-ESM bundled runtime proof after `pnpm build`.

### Relevant Documentation

- `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md:198-323` defines transfer classifications, stop conditions, regeneration order, and promotion gates.
- `extensions/deliberation/README.md:3-18` defines the isolated external KM diagnostic and its safety constraints.
- `docs/plugins/manifest.md:24-41,135-143` defines `expectedHooks` as fail-closed activation metadata.
- `docs/plugins/sdk-testing.md:175-189` requires loader-backed registration proof rather than direct mock-only tests.
- `docs/reference/secretref-credential-surface.md:17-18,47` marks the Deliberation SecretRef entry as generated and non-editable.
- `docs/reference/test.md:11-75` routes focused trusted tests locally and build/type/check fan-out to Testbox/Crabbox.

### Knowledge Base

- `learnings/architecture/dark-vale-4182-global-inbound-claims-consume-finalized-hook-media.md`: verify claims after targeted fallthrough and finalized media, before normal dispatch, with shared lifecycle/observability.
- `learnings/architecture/account-bound-channel-history-capabilities.md`: preserve account-bound, lifecycle-fenced history capability ownership and byte-cap completeness.
- `learnings/architecture/calm-dune-8916-enforce-required-hooks-inside-registration-rollback.md`: missing expected hooks must fail inside loader rollback and leave `activated: false`.
- `learnings/architecture/deliberation-ready-records-need-runtime-caller.md`: do not activate deferred outbound delivery or confuse required-hook proof with a delivery scheduler.
- Recall used deterministic local fallback because the QMD collection was absent; this is an allowed cache miss.

## Available Skills

- `compound-plan`: maintain this plan at the canonical task path.
- `openclaw-testing`: route focused proof locally and build/type/check fan-out through Testbox/Crabbox.
- `test-audit`: avoid a duplicate package-script string test; prove the named command and existing owner boundaries directly.
- `technical-documentation`: regenerate generated docs from canonical inputs and validate drift; never hand-edit projections.
- `tdd`: not applicable because the only deterministic source edit is package-script wiring and existing boundary tests own runtime behavior.
- `validate-implementation`: final consistency check after generation and promotion proof.
- `autoreview`: mandatory fresh uncommitted review before handoff.

## Implementation

1. Freeze and refresh source evidence before editing.
   - Record `git status --short --branch`, target `git rev-parse HEAD`, source `git rev-parse origin/sync/stable-2026.6.5-20260611-220612`, upstream tag object/peeled commit, and source-target merge base.
   - Fetch only the canonical production branch into its remote-tracking ref, then resolve it again. Keep `03639ab0774c8a7a47f5301457e6c76a0474c415` as the accepted old source anchor, not an assumed current tip.
   - If the refreshed source moved, compare old source to new source across `extensions/deliberation`, the dispatch/hook/loader/SDK/Discord seams, `package.json`, `.github/labeler.yml`, generated docs, and lockfile. Stop with the exact unclassified commits/paths/symbols; do not promote.
   - If unchanged, repeat the Section 7/9 tree, path-history, symbol-history, and unreachable-object scan from `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md`. Include untracked prerequisite files via `git status` and `git ls-files --others`; do not mistake the committed target anchor for the full worktree.
2. Confirm prerequisite closure without editing those owners.
   - Run the real dispatch-order test and hook/mapper/Deliberation proofs for global claims.
   - Run the account-bound history capability, Discord producer, Deliberation gateway, SDK subpath, alias, and extension-boundary proofs.
   - Run manifest/loader/source-checkout tests plus the built rollback smoke for expected hooks.
   - Stop if any prerequisite remains behaviorally incomplete, if current recorded checkpoint blockers are silently bypassed, or if the worktree no longer matches the reviewed prerequisite plans.
3. Add only the missing `package.json` script to the current scripts object:
   - Key: `test:deliberation:km-integration`.
   - Value: `node --import tsx --test extensions/deliberation/scripts/km-listener.cross-repo.ts`.
   - Preserve all concurrent root-package edits and do not modify the listener, producer, Python probe, README, or KM contract fixtures.
4. Preserve `.github/labeler.yml` mechanically.
   - Verify the current `extensions: deliberation` entry still contains only `extensions/deliberation/**` and `docs/plugins/reference/deliberation.md`.
   - Leave the file untouched when those globs are present. If absent after prerequisite integration, add only the missing entry/glob lines without replacing or reordering newer shared content.
5. Refresh derived artifacts from current canonical inputs.
   - Run `pnpm plugins:inventory:gen`, review only generator-owned plugin inventory/reference outputs, then run `pnpm plugins:inventory:check`.
   - Run `node scripts/run-vitest.mjs src/secrets/target-registry.docs.test.ts` to compute SecretRef parity from the source-tree registry and Deliberation manifest. Current upstream has no supported writer; if this gate reports drift, stop and report the generator-owner gap instead of hand-editing projections or restoring the obsolete production-fork generator.
   - Run `pnpm install` to project current workspace manifests into `pnpm-lock.yaml`, inspect the Deliberation importer and unrelated lockfile movement, then prove frozen parity with `pnpm install --frozen-lockfile --prefer-offline --ignore-scripts`.
   - Reject generated changes without an identified canonical manifest/package/registry input.
6. Run the promotion matrix in increasing scope using `openclaw-testing`.
   - Run focused Vitest locally only while bounded and dependencies are ready.
   - Lazily acquire one Blacksmith Testbox for package/type/check fan-out, build, and bundled runtime proof; sync the exact current checkout for every command and stop the lease after proof.
   - Run `validate-implementation`, inspect `git diff --numstat` with production/tooling, tests, generated docs, and lockfile classified separately, then run fresh `autoreview --mode uncommitted` until no accepted/actionable findings remain.
7. Repeat the refreshed source/path/symbol scan immediately before promotion. Stop on any new production Deliberation delta or changed source anchor.
8. Keep external operations out of scope.
   - Run the local producer test and static/package/build proofs for the diagnostic surface.
   - Run `OPENCLAW_DELIBERATION_KM_ROOT=... pnpm test:deliberation:km-integration` only when an authorized, available KM checkout is explicitly in scope; otherwise record it as `NOT RUN: external KM checkout/access not authorized`.
   - Do not start a Gateway, use Discord/provider credentials, deploy, or touch live/external KM state.

## Files To Modify

| Path                                     | Change                                                                              |
| ---------------------------------------- | ----------------------------------------------------------------------------------- |
| `package.json`                           | Add the exact diagnostic script key/value; preserve concurrent script/export edits. |
| `.github/labeler.yml`                    | Conditional only: add missing Deliberation routing lines; otherwise no diff.        |
| `docs/plugins/plugin-inventory.md`       | Generator output only if canonical inventory changed.                               |
| `docs/plugins/reference.md`              | Generator output only if canonical inventory changed.                               |
| `docs/plugins/reference/deliberation.md` | Generator output only; never hand-edit.                                             |
| `docs/plugins/reference/*.md`            | Accept only explained generator-wide changes from current canonical inputs.         |
| `pnpm-lock.yaml`                         | `pnpm install` output only; review Deliberation importer and unrelated drift.       |

Do not modify SecretRef JSON/Markdown projections unless a current canonical writer is first established by their owner; parity failure is a stop condition for this task.

## TDD: skip

The sole deterministic source edit is package-script wiring; existing dispatch, capability, loader, generated-artifact, package, build, and diagnostic boundary tests provide stronger proof than a duplicate package-string test.

## Verification

Focused runtime and retained Family 12 proof:

```bash
node scripts/run-vitest.mjs src/auto-reply/reply/dispatch-from-config.test.ts
node scripts/run-vitest.mjs src/plugins/wired-hooks-inbound-claim.test.ts src/hooks/message-hook-mappers.test.ts extensions/deliberation/src/hooks.test.ts extensions/deliberation/src/plugin.test.ts
node scripts/run-vitest.mjs extensions/deliberation/src/plugin.test.ts extensions/deliberation/src/history-read.test.ts src/infra/channel-history-runtime.test.ts extensions/discord/src/monitor/provider.history.test.ts
node scripts/run-vitest.mjs src/plugins/manifest-registry.test.ts src/plugins/loader.test.ts src/plugins/source-checkout-runtime.test.ts extensions/deliberation/src/plugin.test.ts
node scripts/run-vitest.mjs src/plugins/contracts/plugin-sdk-subpaths.test.ts src/plugins/sdk-alias.test.ts src/plugins/contracts/extension-package-project-boundaries.test.ts
node scripts/run-vitest.mjs extensions/deliberation
node scripts/run-vitest.mjs extensions/deliberation/src/config.test.ts extensions/deliberation/src/km-client.test.ts extensions/deliberation/src/hooks.test.ts src/config/redact-snapshot.test.ts src/secrets/runtime.test.ts src/secrets/target-registry.docs.test.ts src/secrets/audit.test.ts
node scripts/run-vitest.mjs src/secrets/runtime.coverage.test.ts
node scripts/run-vitest.mjs extensions/deliberation/scripts/intake-producer.test.ts
node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts extensions/deliberation
```

Generation, package, and heavy promotion proof:

```bash
pnpm plugins:inventory:gen
pnpm plugins:inventory:check
pnpm install
pnpm install --frozen-lockfile --prefer-offline --ignore-scripts
pnpm test:extensions:package-boundary
pnpm tsgo:extensions
pnpm tsgo:extensions:test
pnpm check:test-types
pnpm plugin-sdk:surface:check
pnpm build
pnpm test:build:singleton
node scripts/check-changed.mjs --dry-run -- package.json .github/labeler.yml extensions/deliberation src/infra/channel-history-runtime.ts src/plugin-sdk/channel-history-runtime.ts extensions/discord/src/monitor src/plugins src/auto-reply/reply docs/plugins pnpm-lock.yaml
node scripts/check-changed.mjs -- package.json .github/labeler.yml extensions/deliberation src/infra/channel-history-runtime.ts src/plugin-sdk/channel-history-runtime.ts extensions/discord/src/monitor src/plugins src/auto-reply/reply docs/plugins pnpm-lock.yaml
pnpm format:check -- <changed-paths...>
git diff --check
git diff --numstat
```

Built proof must show Deliberation loads from plain ESM with exactly `inbound_claim`, `before_dispatch`, `before_tool_call`, and `message_sending`, while the synthetic missing-hook case rolls back all contributions.

## Stop Conditions

- Refreshed production source differs from `03639ab0774c8a7a47f5301457e6c76a0474c415`, or a new path/symbol delta is not classified.
- Any global-claim order, history capability/account fence, expected-hook rollback, SecretRef retained gate, package/type check, build, or bundled runtime proof fails.
- Generated artifacts drift without a canonical input change, SecretRef parity needs hand editing, or lockfile changes contain unexplained unrelated movement.
- Deliberation label routing would require replacing shared labeler content.
- Family 12 hardening, outbound delivery activation, live Gateway/channel/provider work, credentials, deployment, or external KM state enters the diff or proof.

## Dependencies

- Global inbound-claim, supported history-read capability, and expected-hook activation repairs are complete in the same reviewed worktree before this task starts.
- Family 12 remains `RETAIN AS-IS / PORT COMPLETE`; its deferred hardening is excluded.
- The production remote branch is fetchable for anchor refresh. A moved source tip blocks promotion pending reclassification.
- External KM integration remains optional and requires separate checkout/access authorization.
