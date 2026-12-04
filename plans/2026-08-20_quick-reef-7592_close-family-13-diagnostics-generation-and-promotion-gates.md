# Plan 2026-08-20: Close Family 13 Diagnostics Generation And Promotion Gates

Classify the advanced production source, preserve completed target repairs, add the missing diagnostic entry point, and close canonical generation and repository-local promotion checks.

## Analysis

### Codebase Context

- Freeze `90eeb86db1e74fc6048a641a5095cdd4b665d72c` as the classified successor to `03639ab0774c8a7a47f5301457e6c76a0474c415`; any later production commit is a new stop condition.
- Retain completed target repairs: global `inbound_claim` lifecycle integration in `src/auto-reply/reply/dispatch-from-config.prepare-operation.ts`, account-bound history through `src/infra/channel-history-runtime.ts` and `src/plugin-sdk/channel-history-runtime.ts`, expected-hook rollback in `src/plugins/loader-runtime-candidate.ts`, and the current plain-ESM smoke scripts.
- Classify active final delivery, Slack intake/history, delivery targets, durable thread identity, and revised KM contracts/diagnostics from `90eeb86...` as deferred product/dependency work. Do not promote them through this acceptance fix.
- `package.json` still lacks `test:deliberation:km-integration`; both production anchors use `node --import tsx --test extensions/deliberation/scripts/km-listener.cross-repo.ts`.
- `.github/labeler.yml:362-366` already contains both Deliberation globs. Generated plugin docs and `pnpm-lock.yaml` should remain unchanged because the intended runtime diff is only one root script.

### Evidence And Rules

- Add a superseding `90eeb86...` classification to `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md`; do not rewrite its historical `03639ab...` evidence.
- Preserve the incomplete parent evidence at `plans/checkpoints/bold-crag-7768.checkpoint.md`; record fresh completion evidence under `quick-reef-7592`.
- Follow `learnings/tooling/refresh-source-anchors-before-promotion-edits.md`: classify exact commits and symbols before generation and repeat the scan immediately before promotion.
- Follow `learnings/architecture/deliberation-ready-records-need-runtime-caller.md`: delivery activation is a separate product decision, not diagnostic closure.
- Keep generated files generator-owned per `docs/AGENTS.md`; SecretRef projection remains check-only.

## Available Skills

- `task-evidence`: link genuine parent proof; do not fabricate a post-implementation RED.
- `openclaw-testing`: route focused proof locally and heavy build/type/check proof through Testbox/Crabbox.
- `test-audit`: confirm a package-string assertion would duplicate configuration rather than protect behavior.
- `technical-documentation`: regenerate/check plugin docs without hand edits.
- `validate-implementation` and `autoreview`: final architecture review and mandatory fresh uncommitted review.
- `save-learning`: mandatory last action of the implementation session.

## Implementation

1. Record `git status --short --branch`, target `HEAD`, production ref, merge base, and upstream tag identities. Fetch only `origin/sync/stable-2026.6.5-20260611-220612`, then stop if it no longer resolves to `90eeb86db1e74fc6048a641a5095cdd4b665d72c`.
2. Update the Family 13 transfer map with a superseding classification:
   - **RETAIN:** existing target inbound-claim, account-bound history, expected-hook, SecretRef, and built-smoke repairs.
   - **COPY:** only the unchanged root diagnostic script entry.
   - **GENERATE/CHECK:** plugin inventory/reference docs, SecretRef parity, and lockfile from target canonical inputs.
   - **BLOCK/DEFER:** active delivery service, Slack intake/history, delivery targets, thread state, expanded KM owner mirrors/protocol, expanded listener/probe, pilot docs, and source-era SDK/build-smoke shapes.
3. Add exactly this script to the existing `package.json` scripts object while preserving all concurrent exports and scripts:

   ```json
   "test:deliberation:km-integration": "node --import tsx --test extensions/deliberation/scripts/km-listener.cross-repo.ts"
   ```

4. Do not edit `.github/labeler.yml`, Deliberation runtime/listener/probe/README/manifest files, existing prerequisite repair files, SecretRef projections, or built-smoke scripts. Stop if the one-line package merge cannot preserve concurrent changes.
5. Run canonical projection checks:
   - `pnpm plugins:inventory:gen` then `pnpm plugins:inventory:check`; reject unexplained generated-doc changes.
   - `node scripts/run-vitest.mjs src/secrets/target-registry.docs.test.ts`; stop rather than hand-editing a failed projection.
   - `pnpm install` then `pnpm install --frozen-lockfile --prefer-offline --ignore-scripts`; reject unexplained lockfile movement.
6. Run focused and heavy promotion verification below. Use `task-evidence` for parent proof, `validate-implementation`, inspect production/test/generated LOC separately, and run `autoreview --mode uncommitted` until no actionable findings remain.
7. Repeat the production path/symbol scan for `createFinalDeliveryService`, `deliberation-final-delivery`, `readChannelHistory`, `runInboundClaim`, `expectedHooks`, and `test:deliberation:km-integration`. Stop on any source movement or unclassified delta.
8. Record external KM integration as `NOT RUN: external KM checkout/access not authorized` unless separately authorized. Do not start a Gateway, use provider/channel credentials, deploy, or touch external KM state.
9. Update `plans/checkpoints/quick-reef-7592.checkpoint.md` with classification, generated-artifact results, exact commands, production LOC delta, retained sibling proof, and remaining external gap. Invoke `save-learning` as the final action and save at least one learning.

## Files To Modify

| Path                                                                                              | Change                                                                           |
| ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md` | Append the superseding `90eeb86...` classification and revised promotion anchor. |
| `package.json`                                                                                    | Add the exact diagnostic script only.                                            |
| `plans/checkpoints/quick-reef-7592.checkpoint.md`                                                 | Record fresh GREEN and promotion evidence.                                       |
| `docs/plugins/plugin-inventory.md`, `docs/plugins/reference.md`, `docs/plugins/reference/*.md`    | Generator output only; expected no diff.                                         |
| `pnpm-lock.yaml`                                                                                  | Installer output only; expected no diff.                                         |

## TDD: skip

The remaining production change is package-script wiring, so a test asserting the same JSON string would duplicate configuration. Do not fabricate RED after the parent attempt; use `task-evidence` to link applicable historical proof and capture fresh GREEN from the existing diagnostic, dispatch, history, loader, generation, package, and built-runtime boundaries.

## Verification

Focused GREEN:

```bash
node scripts/run-vitest.mjs test/package-scripts.test.ts
node scripts/run-vitest.mjs src/auto-reply/reply/dispatch-from-config.test.ts src/plugins/wired-hooks-inbound-claim.test.ts src/hooks/message-hook-mappers.test.ts
node scripts/run-vitest.mjs extensions/deliberation/src/plugin.test.ts extensions/deliberation/src/history-read.test.ts src/infra/channel-history-runtime.test.ts extensions/discord/src/monitor/provider.history.test.ts
node scripts/run-vitest.mjs src/plugins/manifest-registry.test.ts src/plugins/loader.test.ts src/plugins/source-checkout-runtime.test.ts
node scripts/run-vitest.mjs src/plugins/contracts/plugin-sdk-subpaths.test.ts src/plugins/sdk-alias.test.ts src/plugins/contracts/extension-package-project-boundaries.test.ts
node scripts/run-vitest.mjs extensions/deliberation extensions/deliberation/scripts/intake-producer.test.ts
node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts extensions/deliberation
```

Heavy and promotion gates through `openclaw-testing`:

```bash
pnpm test:extensions:package-boundary
pnpm tsgo:extensions
pnpm tsgo:extensions:test
pnpm check:test-types
pnpm plugin-sdk:surface:check
pnpm build
pnpm test:build:singleton
node scripts/check-changed.mjs --dry-run -- package.json extensions/deliberation src/infra/channel-history-runtime.ts src/plugin-sdk/channel-history-runtime.ts extensions/discord/src/monitor src/plugins src/auto-reply/reply docs/plugins pnpm-lock.yaml
node scripts/check-changed.mjs -- package.json extensions/deliberation src/infra/channel-history-runtime.ts src/plugin-sdk/channel-history-runtime.ts extensions/discord/src/monitor src/plugins src/auto-reply/reply docs/plugins pnpm-lock.yaml
git diff --check
git diff --numstat
```

The built proof must retain exactly four Deliberation hooks and missing-hook rollback, with no `deliberation-final-delivery` service requirement.

## Dependencies

- Production ref `origin/sync/stable-2026.6.5-20260611-220612` remains available and fixed at `90eeb86...` during implementation.
- Existing dirty-worktree prerequisite repairs remain intact and reviewable.
- Active delivery, Slack support, changed KM contracts, external KM execution, and live operations remain outside this acceptance fix without separate approval.

---

_Status: DRAFT_
