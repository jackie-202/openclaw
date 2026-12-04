# Family 13 Current Deliberation Inventory And Transfer Map

## 1. Executive Verdict And Confidence

**Verdict: BLOCKED for promotion, with a complete repository-local transfer inventory.** The
current sync target contains all 35 files under `extensions/deliberation/`, and 33 are
byte-equivalent to the latest trustworthy local production-fork tree. The two intentional target
adaptations move blank-message attachment detection from deprecated metadata aliases to current
typed `media` / `originalMedia` facts.

The retained tree is not operationally equivalent to the production-fork source, however:

1. The production source broadcasts `inbound_claim` to stateless/channel-scoped plugins before
   normal dispatch. The target only calls `inbound_claim` for a plugin-owned conversation binding.
   Deliberation is not binding-owned, so its independent `before_dispatch` hook can silence a
   configured source without the intake hook recording the message. This is the silent-failure
   stop condition and the unresolved Family 4 dependency.
2. `extensions/deliberation/src/history-read.ts:1-5` imports `readMessagesDiscord` and
   `DiscordHistoryMessage` from `openclaw/plugin-sdk/discord`, but the target SDK no longer exports
   them. `pnpm build` fails at this boundary.
3. The source loader enforced the manifest's four `expectedHooks`; the target manifest parser does
   not consume `expectedHooks`. The field remains in `extensions/deliberation/openclaw.plugin.json:5-10`
   but is inert in the target control plane.
4. The source root command `test:deliberation:km-integration` was not carried into the target
   `package.json`, despite `extensions/deliberation/README.md:3-18` documenting it.

**Confidence:** high for the two compared Git trees and their committed Family 13 contents; medium
for production currency. The local remote-tracking ref, local branch, and rollback tag all identify
the same production-fork tip, and no later reachable or unreachable Deliberation commit exists in
this object database. Network refresh was prohibited, so this report cannot prove that the external
production repository has not advanced since that ref was recorded.

Family 12 remains **FORK-ONLY, RETAIN AS-IS / PORT COMPLETE**. The older gate in
`plans/investigations/dark-cove-2012_family12-secretref-end-to-end-audit.md:139-141` is superseded by
the task's current operator decision and is not reopened here.

## 2. Exact Anchors And Limitations

| Role                                            | Ref/object                                    | Exact object                               | Evidence and interpretation                                                                                                |
| ----------------------------------------------- | --------------------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Current sync target                             | `sync/stable-v2026.8.1-beta.2`                | `1b08c54f1ca646c41965413d8cf2644cc4e5b922` | Checked-out `HEAD`; retained-baseline commit dated 2026-08-17.                                                             |
| Target upstream parent                          | `HEAD^`                                       | `8f382a202ff1e15833394b481615dcdda99b04d7` | Actual parent of the retained replay.                                                                                      |
| Advertised upstream tag object                  | `refs/tags/v2026.8.1-beta.2`                  | `b53e197f37cf1e42887c91a3003081bd74a17a34` | Annotated tag object.                                                                                                      |
| Advertised tag peeled commit                    | `v2026.8.1-beta.2^{commit}`                   | `8f382a202ff1e15833394b481615dcdda99b04d7` | Exactly equals the target's upstream parent.                                                                               |
| Initial retained replay                         | `sync/clean-upstream-20260809-180149`         | `ef747dde465a86f71334b6a88f82457b285f31ea` | Same retained subject, originally based on `4b85d834ed1586062f31bded2f358fc5192d1674`.                                     |
| Latest trustworthy local production-fork source | `origin/sync/stable-2026.6.5-20260611-220612` | `03639ab0774c8a7a47f5301457e6c76a0474c415` | Same object as local branch and `rollback/pre-upstream-sync-20260809-172217`; latest non-target Deliberation path commit.  |
| Source-target merge base                        | object                                        | `538d36eaaaa6349a6539a2ad3d13dac7ed4c1f1d` | Confirms divergent source and upstream histories; broad commit counts are not a useful Family 13 delta.                    |
| Family 4 source behavior                        | source commit                                 | `da1059a30450d2633635e8331a43ba5a4d890b8c` | `feat: broadcast inbound_claim hook in dispatch pipeline`; reachable from source, absent from target history and behavior. |

`package.json:3` identifies the target as `2026.8.1-beta.2`. The annotated tag's object id and its
peeled commit must not be conflated: the tag object is `b53e197...`, while both the peeled commit and
the retained commit's parent are `8f382a2...`.

### Source authentication

The old proposal anchor was not accepted by assumption. It was selected after these local checks:

- `git for-each-ref` showed local and `origin/` production-sync refs at `03639ab...`; `origin/main`
  is older (2026-07-20) and predates Deliberation, so it was rejected as the canonical source.
- `git log --all -- extensions/deliberation` found the six source commits ending at `03639ab...`,
  followed only by the two retained target replays.
- The unreachable-commit scan found no post-2026-08-09 production-fork or Deliberation commit.
- Both source and target contain the same 35 extension paths. Their direct extension diff changes
  only `src/intake.ts` and `src/hooks.test.ts`.

If production has advanced outside this local object database, synchronization must stop and obtain
one of the following before changing code: a refreshed canonical production remote-tracking ref,
or an exported Git bundle/ref containing the exact production tip and its ancestry. A free-floating
patch without the source commit and parent is insufficient because it cannot establish accumulated
path history.

### Retained-baseline distinction

`ef747dde...` was the initial retained replay on `4b85d834...`; `1b08c54...` is the current replay on
the tag's peeled commit `8f382a2...`. Their extension trees are equal, but shared host files differ
because upstream changed between the two bases. Therefore `1b08c54...`, not the earlier replay, is
the transfer target.

### Working-tree distinction

The checked-out worktree contains unrelated modified WhatsApp/config files, a modified `.gitignore`,
and untracked plans/investigations/learnings. None is part of either compared commit tree. No
Deliberation, plugin SDK, Discord, package, build, generated-doc, or SecretRef production file is
dirty. This investigation changes only its checkpoint/proof/report/learning artifacts.

## 3. Complete Artifact And Contract Inventory

### Repository surface across both trees

| Artifact/group                                                                                                | Canonical owner/source                                          | Kind                                | Production source versus target                                                      | Runtime status                                                            |
| ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `extensions/deliberation/index.ts`, `api.ts`, `package.json`, `tsconfig.json`                                 | Deliberation plugin                                             | Plugin source/build metadata        | Present in both; byte-equivalent                                                     | Startup-active registration; no sender service                            |
| `extensions/deliberation/openclaw.plugin.json`                                                                | Deliberation plugin control plane                               | Manifest contract                   | Present and byte-equivalent; target does not enforce `expectedHooks`                 | Startup activation requested; four hooks declared                         |
| `extensions/deliberation/src/config.ts` and `config.test.ts`                                                  | Deliberation plugin                                             | Source/test                         | Present and byte-equivalent                                                          | Active strict config, fail-closed only, Discord routes, SecretInput       |
| `extensions/deliberation/src/source-identity.ts`, test, and two identity contract files                       | KM-owned accepted grammar mirrored by Deliberation              | Source/test/contract fixture        | Present and byte-equivalent                                                          | Active `v1:<provider>:<account>:<channel>` identity                       |
| `extensions/deliberation/src/route-match.ts`, test, `guards.ts`, `sole-send.test.ts`                          | Deliberation plugin                                             | Source/test                         | Present and byte-equivalent                                                          | Active route agreement, source silence, restricted-session send guards    |
| `extensions/deliberation/src/intake.ts`, `hooks.test.ts`                                                      | Deliberation plugin plus host hook facts                        | Source/test                         | Present in both; target mechanically adapted typed media facts                       | Handler active if called; unbound broadcast caller missing in target      |
| `extensions/deliberation/src/km-client.ts`, test                                                              | Deliberation plugin consuming KM contract and SecretRef runtime | Source/test                         | Present and byte-equivalent                                                          | Active request client; bounded timeout/error stages; no local persistence |
| `extensions/deliberation/src/history-read.ts`, test, `contracts/history-read-v1.json`, `history-read-v2.json` | Deliberation gateway method over Discord history                | Source/test/contract                | Present and byte-equivalent; target SDK dependency removed                           | Registered method, but target build is broken                             |
| `extensions/deliberation/src/final-adapter.ts`, test                                                          | Deliberation plugin/KM delivery handshake                       | Exported source/test                | Present and byte-equivalent                                                          | Intentionally inactive; no registration or service instantiates it        |
| `extensions/deliberation/contracts/km-wire-v1.json`, `cutover-controls-v1.json`, `provenance.json`            | External KM owner files identified by `provenance.json`         | Mirrored accepted contract fixtures | Present and byte-equivalent with pinned hashes                                       | Contract evidence consumed by client/tests; not local authority to revise |
| `extensions/deliberation/scripts/intake-producer.ts`, test                                                    | Deliberation plugin                                             | Diagnostic producer/test            | Present and byte-equivalent                                                          | Evidence/tooling only                                                     |
| `extensions/deliberation/scripts/km-listener.cross-repo.ts`, `km-spool-probe.py`, `README.md`                 | Deliberation/KM integration test boundary                       | Cross-repo diagnostic tooling/docs  | Present and byte-equivalent; root package command omitted in target                  | Intentionally opt-in; not run in this no-external-repo investigation      |
| `src/hooks/message-hook-mappers.ts`, `src/plugins/hook-message.types.ts`                                      | Generic host/Plugin SDK hook boundary                           | Shared source contract              | Retained event provider/type/kind facts, then rebased over newer typed media APIs    | Active mapper; facts alone do not invoke unbound claim hooks              |
| `src/plugins/hooks.ts`, `wired-hooks-inbound-claim.test.ts`                                                   | Generic hook runner                                             | Shared source/test                  | Target has run/timeout/targeted claim APIs                                           | Active runner; target dispatch uses only targeted claim production call   |
| Source `src/auto-reply/reply/dispatch-from-config.ts` versus target split gather/prepare/choose modules       | Generic dispatch, Family 4 owner                                | Shared lifecycle source             | Source broadcasts unbound claims; target split omitted that stage                    | Blocking silent-failure gap                                               |
| `src/plugin-sdk/discord.ts`                                                                                   | Public/deprecated SDK facade                                    | Shared SDK contract                 | Source added history types/runtime facade; target removed it                         | Blocking build gap; no compliant replacement found                        |
| `extensions/discord/runtime-api.send.ts`, `runtime-api.ts`, `src/send.messages.ts`                            | Discord plugin                                                  | Plugin-owned runtime implementation | Target still implements/exports `readMessagesDiscord` inside Discord                 | Cannot be deep/cross-plugin imported by Deliberation                      |
| `src/plugins/source-checkout-runtime.test.ts`                                                                 | Plugin loader owner                                             | Shared integration test             | Target retained a SecretRef source-load test but dropped exact hook/broadcast proof  | Test-only evidence; insufficient for intake execution                     |
| Source expected-hook changes in loader/manifest/registry/status and built singleton smoke                     | Plugin loader owner                                             | Shared source/test/build proof      | Not represented in target; target manifest parser ignores `expectedHooks`            | Missing fail-closed activation invariant                                  |
| `scripts/lib/bundled-plugin-build-entries.mjs`, `tsdown.config.ts`                                            | Build tooling                                                   | Generic build source                | Target automatically discovers tracked bundled plugin entries                        | Upstream replacement for old plugin-specific build enumeration            |
| Source root `package.json` command                                                                            | Deliberation diagnostic entry point                             | Shared script wiring                | `test:deliberation:km-integration` source-only                                       | Missing evidence entry point, not production runtime behavior             |
| `pnpm-lock.yaml` importer                                                                                     | Package manager                                                 | Generated dependency projection     | Target has `extensions/deliberation` importer; broad version drift is upstream noise | Regenerate/check from canonical package sources; never copy wholesale     |
| `.github/labeler.yml` entry                                                                                   | Repository routing                                              | Maintainer metadata                 | Target contains Deliberation label routing; shared file differs broadly              | Retain by mechanical merge, not wholesale copy                            |
| `docs/plugins/reference/deliberation.md`, plugin inventory/reference index                                    | Manifest/inventory generator                                    | Generated docs projection           | Present in target; source/target bytes differ with generator evolution               | Regenerate after source closes                                            |
| SecretRef credential surface and JSON matrix                                                                  | Secret target registry plus manifest `configContracts`          | Generated docs/data projection      | Target contains exact Deliberation path                                              | Family 12 projection; regenerate, do not hand-copy                        |
| Historical `docs/investigations/**`, architecture reports, plans, acceptance checkpoints, learnings           | Historical tasks/decisions                                      | Evidence only                       | Many source-only artifacts were intentionally not replayed                           | Read for intent; not independent runtime changes                          |
| This task plan/checkpoint/report and Family 12 report                                                         | Current sync review                                             | Investigation evidence              | Dirty/untracked worktree only, excluded from tree delta                              | Evidence only                                                             |

### Nine Deliberation sub-contracts

| #   | Contract area                | Preserved behavior and intent                                                                                                                                                                                                                                                                                                                                          | Owner/caller/callee/test evidence                                                                                                    | Status                                                                          |
| --- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| 1   | History-read v1/v2           | Operator-scoped `deliberation.history.read` accepts closed requests only. V1 reads exactly 20 messages before a cursor and normalizes chronology/provenance. V2 captures one watermark, reads an exclusive-cutoff/inclusive-watermark window, caps at 50 messages/32 KiB, and marks truncation incomplete. Provider failure returns only `SOURCE_HISTORY_UNAVAILABLE`. | `index.ts:42-56`; `history-read.ts:9-220`; both JSON contracts; `history-read.test.ts:30-196`                                        | Intended active gateway method; build-blocked by removed SDK export             |
| 2   | Source identity              | Reject ambiguous/malformed provider/account/channel components, preserve account and channel separately, and emit exact versioned identity. Synthetic identities are restricted to diagnostic account.                                                                                                                                                                 | `source-identity.ts:7-38`; identity fixtures/provenance; `route-match.ts:47-108`                                                     | Active and exact in target                                                      |
| 3   | Route matching and guards    | Event/context facts must agree; only configured Discord `user_request` messages with stable message/sender ids are admitted. Processing/unmatched/malformed routes are rejected. Configured sources remain silent even when Deliberation work is disabled. Restricted sessions cannot use send-capable tools or send back to source without KM attempt.                | `config.ts:5-90`; `route-match.ts:30-114`; `guards.ts:4-39`; `hooks.test.ts:256-321,521-694`                                         | Active guards; intake caller gap remains                                        |
| 4   | Intake/admission             | Persist text or a metadata-only media placeholder once through KM, canonicalize timestamps to KM precision, claim only after successful durable intake, and log safe reason/stage/code facts without payloads. A KM failure returns unhandled, while independent dispatch silence prevents leakage.                                                                    | `intake.ts:16-97`; `hooks.test.ts:146-254,324-640`; Family 4 source broadcast block after plugin-binding handling                    | Handler code active but not reached for ordinary unbound source turns in target |
| 5   | Health and KM request client | Resolve credential only at use, apply configured timeout, send exact closed headers, parse closed v1 responses, classify credential/transport/JSON/HTTP/schema failures, preserve CAS/control-disabled outcomes, and expose read-only status/health. Deliberation writes no local runtime state.                                                                       | `index.ts:25-39,58-77`; `km-client.ts:75-123,126-183,560-818`; KM contract and `km-client.test.ts`                                   | Active; Family 12 retained as-is                                                |
| 6   | Final adapter                | KM owns ready/reserve/invoke/complete state and idempotency; exactly one injected provider call occurs after invocation. Provider failure is terminalized without an adapter retry. The adapter itself is non-durable.                                                                                                                                                 | `final-adapter.ts:3-102`; `final-adapter.test.ts:13-53`; export at `index.ts:8`                                                      | Intentionally inactive; exported but never registered/instantiated              |
| 7   | Sole-send/fallback           | No durable OpenClaw sender is activated. Restricted sessions and normal message delivery are blocked for source routes. CAS conflict/disabled reservation returns no send; provider failure completes `FAILED`. No speculative local fallback or second sender exists.                                                                                                 | `plugin.test.ts:5-54`; `sole-send.test.ts:6-17`; `guards.ts`; `final-adapter.ts:61-100`                                              | Active guards, inactive outbound adapter by operator design                     |
| 8   | Probes/listeners             | The real producer can target a random loopback KM listener with a temporary credential and isolated spool; path/sentinel guards prevent touching production state; duplicate/malformed/cleanup semantics are explicit.                                                                                                                                                 | `README.md`; `scripts/intake-producer.ts`; `scripts/km-listener.cross-repo.ts`; `scripts/km-spool-probe.py`                          | Evidence-only and opt-in; target root command missing                           |
| 9   | Diagnostics/observability    | Every non-intake outcome has a bounded reason; KM failures expose stage/status/code but not message/media/credential; gateway history errors are generic; health is operator-read; no content or credential persistence is introduced by the plugin.                                                                                                                   | `intake.ts:46-88`; `km-client.ts:96-107,570-622`; `hooks.test.ts:598-640`; `index.ts:25-56`; Family 12 source/runtime split evidence | Active where caller exists; no live/external telemetry proof in scope           |

## 4. Current Source-To-Target Delta

### Historical Deliberation source sequence, verified rather than assumed

| Commit                                     | Resulting Family 13 change                                                                                                      |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `120dc9059c0ba6416516390310188982eb15e598` | Added the v2 plugin, initial KM contracts, fail-closed hooks, client, tests, docs, and historical evidence.                     |
| `b734b8e3ee4683ffd46f9f291605ba612ac8dc53` | Hardened canonical Discord route normalization, media-only placeholders, and safe skip observability.                           |
| `9f6f2ad55200c82c52c9e9f9a0473fc32beb7458` | Routed Discord intake through host runtime facts and added loader-backed evidence.                                              |
| `28dacc24ebb3e24a455d839dd6ecff0d24ac9294` | Added accepted intake evidence, expected-hook activation checks, contract updates, producer, and built/runtime proof.           |
| `e7a0517245be14e94c90b1bc45643bcc070a4a6f` | Added history v1/v2, source identity, final adapter, probes/listener, diagnostics, SDK history facade, and integration command. |
| `03639ab0774c8a7a47f5301457e6c76a0474c415` | Refreshed KM client contract fixtures and is the current local production-fork tip.                                             |

The list is complete only for the authenticated local source ref because it was derived from path
history and tree comparison, not used as an input boundary. No Deliberation-related source commit
exists after `03639ab...` in reachable refs or unreachable commits. Thus there is no known local
post-baseline production delta to carry. If another production tip exists externally, it is an
explicit evidence gap subject to the refresh requirement in Section 2.

### What the retained baseline represents

`1b08c54...` squashes/replays the 35-file extension tree and selected shared projections/seams. It
also contains the target-specific typed-media adaptation:

- Source `intake.ts` reads deprecated `event.metadata.mediaType(s)/mediaPath(s)/mediaUrl(s)` aliases.
- Target `intake.ts:29-38` uses `event.media` or `event.originalMedia` according to
  `mediaStagingPending`, preserving only MIME/kind in the placeholder.
- The adjacent hook test uses typed media facts. Direct source-target extension diff: 14 insertions,
  28 deletions in two files.

### Source behavior omitted from the target

| Omitted source behavior/artifact                                                               | Consequence                                                                                                                               |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Family 4 broadcast block from source `dispatch-from-config.ts` after targeted binding handling | Deliberation intake does not run for ordinary source channels; later `before_dispatch` can still consume the turn, producing silent loss. |
| Source `src/plugin-sdk/discord.ts` history types and lazy runtime facade                       | Target build fails; Discord still owns the implementation, but no allowed Deliberation-facing seam exists.                                |
| Source manifest/loader/registry `expectedHooks` validation and rollback                        | Target accepts the manifest field but does not verify all four fail-closed hooks registered.                                              |
| Source root `test:deliberation:km-integration` command                                         | Documented isolated real-listener gate cannot be invoked through the named repository command.                                            |
| Source Deliberation-specific built singleton smoke changes                                     | Current target has generic bundled build discovery but lacks equivalent built runtime Deliberation hook proof.                            |

### Target-only/upstream adaptations

- Typed inbound media facts replace legacy metadata aliases and correctly withhold unstaged media
  while retaining `originalMedia`: `src/plugins/hook-message.types.ts:162-168` and
  `src/hooks/message-hook-mappers.ts:129-139,458-526`.
- Dispatch was decomposed into gather/prepare/choose modules with lifecycle admission, media staging,
  abort checks, binding authorization, dedupe, and visible fallback outcomes. The old broadcast
  block cannot be pasted at an arbitrary old line; it must be placed into this current lifecycle.
- Discord runtime ownership moved into plugin-local public artifacts. `readMessagesDiscord` exists
  at `extensions/discord/runtime-api.send.ts:6-75` and `src/send.messages.ts:125-153`, while the old
  core SDK facade was deliberately removed.
- Bundled plugin builds are discovered generically from tracked package metadata by
  `scripts/lib/bundled-plugin-build-entries.mjs:96-139,162-220`; no Deliberation-specific build list
  should be introduced.
- Upstream loader/manifest internals changed substantially. Any expected-hook enforcement must be
  planted in current generic owners, not copied as an old whole-file patch.

### Generated and historical delta

Differences in `pnpm-lock.yaml`, plugin inventory/reference docs, and SecretRef matrix/docs are
projections of current package/manifest/registry inputs. They are not independent behavior changes.
Old architecture reports, task plans, acceptance checkpoints, and learnings explain intent but are
not runtime payload and should not be bulk-replayed.

## 5. Transfer Classification

| Coherent group                                                                                                                            | Classification                      | Rationale and next handling                                                                                                                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deliberation package, config parser, manifest schema, startup registration, CLI/health methods                                            | **COPY/REPLAY AS-IS**               | The plugin-owned files are byte-equivalent and still use public Plugin SDK imports. Preserve startup activation and exactly four high-priority fail-closed hooks.                                                                                                                        |
| Expected-hook manifest enforcement and activation rollback proof                                                                          | **ADAPT MECHANICALLY**              | Preserve the source invariant, but implement it in current manifest/loader/registry owners and tests. Do not restore old loader files wholesale.                                                                                                                                         |
| History-read v1/v2 behavior and contracts                                                                                                 | **BLOCKED/UNKNOWN**                 | Behavior is fully specified, but the current target has no allowed public history-read capability. Cross-plugin deep imports violate the plugin boundary. SDK/Discord owners must select a generic closure-bound host seam or another compliant public capability before implementation. |
| Source identity grammar, fixtures, and exact account/channel provenance                                                                   | **COPY/REPLAY AS-IS**               | Source and target are byte-equivalent and pinned to accepted KM hashes. Do not revise grammar locally.                                                                                                                                                                                   |
| Route agreement, admission rejection, source/processing separation, and restricted-session guards                                         | **COPY/REPLAY AS-IS**               | Plugin-owned behavior is exact and current target APIs support it. Preserve safe silence and no guessed identity.                                                                                                                                                                        |
| Intake serializer plus Family 4 invocation                                                                                                | **ADAPT MECHANICALLY**              | Keep the target typed-media adaptation. Replant source broadcast semantics into the target split lifecycle after media staging and lifecycle admission, before command/agent dispatch, preserving targeted-binding precedence, abort/dedupe, and message-received observability.         |
| KM health/client, timeout/error/redaction, and Deliberation-owned SecretRef use                                                           | **COPY/REPLAY AS-IS**               | Source and target are exact. Family 12's current operator verdict requires retention as-is; do not reopen old hardening findings.                                                                                                                                                        |
| Dormant public final adapter                                                                                                              | **COPY/REPLAY AS-IS**               | Preserve the tested non-durable adapter export and its single-send handshake, but do not register or activate outbound delivery. Activation would be a new product decision.                                                                                                             |
| Sole-send guards, no local sender, conflict/disabled no-send, and provider failure completion                                             | **COPY/REPLAY AS-IS**               | This preserves the existing inbound-only/operator decision and prevents a second or fallback sender.                                                                                                                                                                                     |
| Producer, listener, spool probe, and root integration command                                                                             | **ADAPT MECHANICALLY**              | Script files copy exactly. Merge only the missing named package script into current `package.json`; retain isolation/sentinel/cleanup protections. External execution remains a later explicit gate.                                                                                     |
| Generic bundled discovery/build enumeration                                                                                               | **UPSTREAM EQUIVALENT/REPLACEMENT** | Use current metadata-driven bundled build collection instead of source-era plugin-specific enumeration. The current build still must pass after the history seam is repaired.                                                                                                            |
| Deliberation label routing in `.github/labeler.yml`                                                                                       | **ADAPT MECHANICALLY**              | Retain the two path globs by editing the current shared file; never overwrite newer labels from the source tree.                                                                                                                                                                         |
| Plugin inventory/reference docs, SecretRef matrix/docs, and lockfile                                                                      | **GENERATE AFTER SOURCE CLOSES**    | Regenerate/check from manifest/package/registry sources after all canonical changes land. Do not copy source projections.                                                                                                                                                                |
| Old source architecture reports, superseded task/checkpoint bulk, old built-singleton implementation, and stale whole-file loader patches | **DROP**                            | Keep relevant intent citations in this report, but do not transfer historical bulk or obsolete implementation shape. Current generic owners and gates replace the old file layout.                                                                                                       |
| Any production-fork Deliberation work after `03639ab...` not present in local objects                                                     | **BLOCKED/UNKNOWN**                 | No such local delta is known. If a refreshed canonical ref differs, rerun the full path/symbol comparison before implementation.                                                                                                                                                         |

### Superseding source classification (`90eeb86...`)

The canonical production ref advanced by one commit from `03639ab...` to
`90eeb86db1e74fc6048a641a5095cdd4b665d72c` (`feat: complete deliberation delivery
runtime`). The refreshed comparison covers 40 relevant Deliberation, Slack, SDK, build-smoke,
and generated-reference paths with 8,124 insertions and 499 deletions. This supersedes the
`BLOCKED/UNKNOWN` row above for that exact commit without rewriting the historical evidence.

| Coherent group                                                                                                                             | Superseding classification       | Rationale and next handling                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Current target global inbound claim, account-bound Discord history, expected-hook rollback, SecretRef use, and plain-ESM four-hook smoke   | **RETAIN TARGET REPAIRS**        | These close the original Family 13 prerequisites in current owners. The source-era history and built-smoke shapes are not replacements for the narrower target seams. |
| Unchanged root `test:deliberation:km-integration` command                                                                                  | **COPY/REPLAY AS-IS**            | Both production anchors use the same isolated listener command. Restore only this root script entry.                                                                  |
| Plugin inventory/reference docs, SecretRef projections, and lockfile                                                                       | **GENERATE/CHECK**               | Project current target manifests, packages, and registries; never copy source projections.                                                                            |
| Active `createFinalDeliveryService` / `deliberation-final-delivery` lifecycle, Discord/Slack delivery adapters, and delivery-target config | **BLOCK/DEFER**                  | This activates outbound delivery and changes product lifecycle behavior. Diagnostic closure does not authorize it.                                                    |
| Slack intake/history, event and durable thread identity, persistent plugin state, and Slack transport changes                              | **BLOCK/DEFER**                  | This adds a provider and stateful capability requiring separate plugin/channel ownership and lifecycle proof.                                                         |
| Expanded KM owner mirrors/protocol, delivery evidence, listener/probe delivery scenarios, and pilot material                               | **BLOCK/DEFER**                  | These change external-owner contracts and require separately authenticated KM authority plus rollout review.                                                          |
| Source-era `channel-runtime-context` history types and service-requiring built smoke                                                       | **DROP AS IMPLEMENTATION SHAPE** | The target uses a dedicated account-bound history subpath and a plain-ESM smoke that intentionally requires exactly four hooks and no delivery service.               |
| Historical reports, plans, checkpoints, and learnings added by the source commit                                                           | **DROP; EVIDENCE ONLY**          | They explain source intent but are not runtime transfer payload.                                                                                                      |

Promotion is anchored to `90eeb86db1e74fc6048a641a5095cdd4b665d72c`. Any later
production commit reopens the source-delta stop condition.

## 6. Cross-Family Dependencies And Stop Conditions

### Family 4 inbound claim

This is a hard stop. Source commit `da1059a...` records the invariant: conversation-bound plugins
use targeted claim first; then stateless/channel-scoped plugins receive a broadcast claim before
commands/agent dispatch. Source `03639ab...` contains the broadcast call. Target production code
contains `runInboundClaimForPluginOutcome` in
`src/auto-reply/reply/dispatch-from-config.prepare-operation.ts:204-221`, but no production call to
`runInboundClaim`. The generic runner remains at `src/plugins/hooks.ts:1047-1086`.

The target's current sequence builds canonical provider/type/kind facts and later runs global
`before_dispatch`. This asymmetry violates Deliberation's claim-after-durable-intake invariant. Do
not promote Family 13 until a boundary test proves, in real dispatch order:

1. media/facts are finalized;
2. configured Deliberation source intake succeeds;
3. the broadcast returns handled and skips command/agent dispatch;
4. failed intake remains source-silent through `before_dispatch` and records the bounded reason;
5. unrelated routes continue normally;
6. targeted plugin bindings retain precedence and are not double-invoked.

### Family 12 SecretRef

Family 12 is closed as **FORK-ONLY, RETAIN AS-IS / PORT COMPLETE**. Family 13 owns only its manifest
declaration, parser use, runtime resolution call, Authorization consumer, bounded credential-stage
failure, and no plugin persistence. Generated SecretRef docs/matrix remain Family 12 projections.
The earlier Family 12 report's P0/P1 hardening and gate are historical and out of scope.

### SDK/Discord ownership

History-read is blocked until an owner-approved public capability exists. Importing
`extensions/discord/src/**` or another plugin runtime directly is prohibited. Restoring a broad
provider-specific SDK convenience export without owner review would also conflict with current SDK
direction. The implementation task must identify the narrow host capability, its closure/lifecycle,
and its exact account-scoped Discord behavior before changing Deliberation.

### External KM authority

Repository-local accepted mirrors are pinned by `contracts/provenance.json`. This investigation did
not inspect KM, a live listener, credentials, or runtime state. If KM's canonical owner files have
changed since the pinned hashes, obtain the exact exported contract/fixture revision first; do not
invent or locally edit the wire contract.

### Promotion stop conditions

- A refreshed canonical production ref differs from `03639ab...`.
- Broadcast intake execution is not restored and order-proven.
- `pnpm build` still reports the history-read missing export.
- Manifest `expectedHooks` remains inert or incomplete registration can load successfully.
- Outbound final delivery is proposed for activation without an explicit operator/product decision.
- Accepted KM owner hashes differ without refreshed canonical fixtures.

## 7. Repeatable Synchronization Procedure

1. Record four immutable identities: canonical production ref/commit, upstream tag object and peeled
   commit, target retained commit, and source-target merge base. Record `git status` separately.
2. Authenticate source currency from named local refs, ancestry, Deliberation path history, symbol
   history, and unreachable commits. If the production ref moved, materialize its exact Git objects
   before continuing.
3. List both trees with `git ls-tree`, then direct-diff the extension and a maintained shared-seam
   path set: dispatch claim owner, hook types/mappers/runner, Plugin SDK history seam, Discord public
   runtime artifact, loader/manifest activation, root script, build collector, docs, labeler, lockfile.
4. Derive source changes from path/symbol history, not commit-subject grep alone. Use old commit lists
   only to explain intent after tree closure.
5. Classify canonical plugin source, accepted external mirrors, tests, shared host seams, generated
   projections, and historical evidence before transfer. Never count a generated file as a second
   behavior change.
6. Exact-replay only isolated plugin files whose target dependencies still exist and whose blobs are
   unchanged. For shared files, re-express the invariant in current upstream owners and preserve
   newer lifecycle, authorization, media, abort, and dedupe logic.
7. Record every intentional drop/replacement in the classification table with the current owner and
   proof. Do not use a whole-file checkout from the source tree for shared paths.
8. Close canonical source and shared seams first. Then run generators for plugin inventory/reference,
   SecretRef matrix/docs, and lockfile; review only the expected Deliberation projection.
9. Prove in increasing scope: contract/unit tests; loader and real dispatch-order boundary tests;
   extension package boundary/type checks; full build and bundled runtime smoke; isolated KM listener
   gate when the external checkout is explicitly available.
10. Immediately before promotion, repeat steps 1-4. If the source commit changed, discard the stale
    delta conclusion and classify the new source-to-old-source plus source-to-target changes.

## 8. Exact Follow-On Implementation Decomposition

No tasks are created by this investigation. The next implementation work should be decomposed as:

1. **Refresh and freeze anchors.** Confirm production still resolves to `03639ab...`; otherwise
   regenerate this inventory against the new exact commit.
2. **Restore Family 4 broadcast at the current dispatch owner.** Add a failing real-order regression,
   then adapt unbound claim execution into gather/prepare lifecycle with media staging, admission,
   abort, dedupe, targeted-binding precedence, and message-received observability.
3. **Define and implement the history-read host capability.** Obtain SDK/Discord owner agreement on
   the narrow account-scoped read seam; migrate `history-read.ts` without cross-plugin internals and
   retain v1/v2 closed schemas and bounds.
4. **Restore expected-hook activation enforcement.** Adapt manifest parsing, loader rollback/status,
   and source/built runtime tests to current plugin architecture; prove a missing declared hook cannot
   leave a configured fail-closed plugin loaded.
5. **Restore diagnostic command wiring.** Merge `test:deliberation:km-integration` into the current
   root scripts and keep the existing isolated listener/probe unchanged.
6. **Run canonical generation.** Refresh plugin inventory/reference, SecretRef projections, and
   lockfile only after source and shared contracts close. Preserve label routing through a minimal
   shared-file merge.
7. **Verify promotion behavior.** Run the focused Deliberation suite, real dispatch boundary,
   SecretRef retained gates, package boundary/type checks, `pnpm build`, built bundled runtime proof,
   and the isolated KM integration when its external owner checkout is explicitly authorized.
8. **Re-diff before promotion.** Repeat the source-ref/path/symbol scan and add any newly accumulated
   production commits to this classification before landing.

## 9. Verification Evidence And Commands

### Static two-tree proof

Commands were run from the repository root without checkout, reset, merge, cherry-pick, fetch, or
network access. Representative exact commands:

```text
git status --short --branch
git rev-parse HEAD
git for-each-ref --sort=-committerdate --format='%(refname) %(objectname) %(committerdate:iso8601) %(subject)' refs/heads refs/remotes/origin refs/remotes/upstream
git show-ref --verify refs/tags/v2026.8.1-beta.2
git rev-parse v2026.8.1-beta.2^{commit}
git rev-parse 1b08c54f1ca646c41965413d8cf2644cc4e5b922^
git merge-base 03639ab0774c8a7a47f5301457e6c76a0474c415 1b08c54f1ca646c41965413d8cf2644cc4e5b922
git log --all --date=iso-strict --format='%H %ad %d %s' -- extensions/deliberation
git log 03639ab0774c8a7a47f5301457e6c76a0474c415 --grep='broadcast inbound_claim'
git ls-tree -r --name-only 03639ab0774c8a7a47f5301457e6c76a0474c415 extensions/deliberation
git ls-tree -r --name-only 1b08c54f1ca646c41965413d8cf2644cc4e5b922 extensions/deliberation
git diff --name-status 03639ab0774c8a7a47f5301457e6c76a0474c415 1b08c54f1ca646c41965413d8cf2644cc4e5b922 -- extensions/deliberation
git diff --no-ext-diff --unified=80 03639ab0774c8a7a47f5301457e6c76a0474c415 1b08c54f1ca646c41965413d8cf2644cc4e5b922 -- extensions/deliberation/src/intake.ts extensions/deliberation/src/hooks.test.ts
git grep -n 'runInboundClaim' 03639ab0774c8a7a47f5301457e6c76a0474c415 -- 'src/**/*.ts' 'extensions/discord/**/*.ts'
git fsck --unreachable --no-reflogs --no-progress
```

Observed static outcomes:

- Source and target each contain 35 Deliberation extension files.
- Only two extension files differ; 33 are byte-equivalent.
- The source/target extension diff is 14 insertions and 28 deletions, wholly the typed-media
  adaptation and adjacent test.
- Source path history contains exactly the six verified Deliberation commits through `03639ab...`.
- No later Deliberation commit was found in named refs or unreachable commits.
- Source production dispatch calls both targeted and broadcast claim; target production dispatch
  calls only targeted claim.
- Source SDK exports the history facade; target SDK does not; target Discord plugin still owns the
  underlying runtime operation.
- `scripts/investigation-path.py` is absent, so the mandated deterministic report path was used.

### Focused tests

```text
node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts extensions/deliberation
```

Result: **PASS**, 23 files and 292 tests in 10.18 seconds. This proves the current selected unit and
extension tests, including the target typed-media adaptation. It does not prove the missing real
broadcast caller because the selected Deliberation tests invoke the handler directly. The included
WhatsApp tests passed despite unrelated dirty Family 3 work.

### Build

```text
pnpm build
```

Result: **FAIL**, exit 1 during `tsdown-unified`. The first actionable error is:

```text
[MISSING_EXPORT] "readMessagesDiscord" is not exported by "src/plugin-sdk/discord.ts".
extensions/deliberation/src/history-read.ts:2:3
```

This is a current Family 13 target failure, not an unrelated pre-existing failure. No fix was made,
as required by the investigation-only scope.

### Report format/lint

```text
node_modules/.bin/oxfmt --check plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md plans/checkpoints/bold-crag-0237.checkpoint.md plans/checkpoints/bold-crag-0237.red-green-proof.md
git diff --check
```

Result: **PASS**. Oxfmt reports all three task artifacts correctly formatted, and Git reports no
whitespace errors in tracked changes. The report-specific structure scans found all nine required
top-level sections, all nine sub-contract rows, all six allowed classification values, and no local
absolute path or credential material. `pnpm lint:docs` was not used because its `pnpm dlx`
implementation may require prohibited network access; the repository-local formatter was used
instead.

### Explicitly not run

- `pnpm test:deliberation:km-integration`: absent from target root scripts and requires a separate KM
  checkout prohibited by this task.
- Live Gateway, Discord, provider, credentials, network, deployment, migration, or runtime-state
  probes: prohibited.
- Full-suite and live-channel proof: unnecessary for this diagnostic report and blocked by the two
  static stop conditions above.
