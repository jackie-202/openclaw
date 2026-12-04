---
title: "Global inbound claims consume finalized hook media"
date: 2026-08-18
category: architecture
component: shared
tags: [dispatch, plugin-hooks, inbound-claim, media-staging, lifecycle]
file_type: rules
---

# Global inbound claims consume finalized hook media, not the resolver context

The dispatch gather phase deliberately keeps two media views. `prepareHookMediaMetadata()` stages remote media into the hook projection and memoizes that work, while the original resolver context remains unchanged for its normal staging owner. A global `inbound_claim` must therefore await this helper and read the refreshed `state.hookState` pair instead of using the initial event or mutating `ctx` directly.

When a global claim handles the turn, use the shared `emitMessageReceivedHooks()` path exactly once before terminal cleanup. This preserves both plugin and internal observation without duplicating the observer on unhandled fallthrough. After an awaited claim, recheck the pre-dispatch abort state before observing, resolving, or delivering; lifecycle admission alone prevents mutation from committing early but does not make an abort-insensitive hook stop itself.

Boundary proof should verify all three views together: the claim sees staged typed media, the resolver still sees the original remote media after an unhandled claim, and the staging helper runs once. This catches eager staging, stale hook projections, and duplicate hook invocation with one operator-visible contract.
