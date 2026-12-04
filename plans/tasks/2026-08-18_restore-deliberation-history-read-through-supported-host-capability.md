---
title: Restore Deliberation history read through a supported host capability
type: feature
---

# Restore Deliberation history read through a supported host capability

## Objective

Repair the Family 13 history-read integration on OpenClaw Next without importing Discord plugin internals. Define and expose the narrow supported account-scoped host/plugin-SDK capability Deliberation needs, then migrate `extensions/deliberation/src/history-read.ts` to it while preserving the existing v1/v2 contracts exactly.

## Evidence

Use `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md`. The current build fails because `openclaw/plugin-sdk/discord` no longer exports `readMessagesDiscord` and `DiscordHistoryMessage`, while the Discord plugin still owns the underlying runtime operation.

## Requirements

- Establish the current architectural owner for account-scoped Discord history reads and expose the smallest stable host capability; do not deep-import `extensions/discord/**` from Deliberation.
- Preserve operator-only gateway method registration and closed request validation.
- Preserve v1: exactly 20 messages before cursor, normalized chronology/provenance.
- Preserve v2: one watermark, exclusive cutoff/inclusive watermark, 50-message and 32 KiB caps, incomplete truncation semantics.
- Preserve generic `SOURCE_HISTORY_UNAVAILABLE` failure behavior and avoid leaking provider details.
- Keep provider/account/channel identity separation and existing contract fixtures.

## Verification

Add capability-boundary and Deliberation history-read regression tests. Run focused Deliberation/Discord/plugin-SDK tests, package-boundary/type checks, and `pnpm build`; the build must no longer fail on the removed SDK exports.
