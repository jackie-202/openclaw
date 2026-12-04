---
title: "Restore fork dispatch semantics at the current lifecycle owner"
date: 2026-08-18
category: architecture
component: shared
tags: [dispatch, plugin-hooks, inbound-claim, lifecycle, testing]
file_type: rules
---

# Restore fork dispatch semantics at the current lifecycle owner

When replaying a historical dispatch hook, preserve the semantic ordering but rebuild its terminal path from the current lifecycle primitives. The old global `inbound_claim` block returned immediately without today's dedupe commit, reply-operation completion, lifecycle admission, abort checks, memoized remote-media staging, or shared message observer.

For the current split dispatch, the safe insertion point is after targeted plugin-binding outcomes in `prepareDispatchOperation` and before the existing `emitMessageReceivedHooks()` call. Reuse `prepareHookMediaMetadata`, `runWithDispatchLifecycleAdmission`, the post-await abort check, `emitMessageReceivedHooks`, `commitInboundDedupeIfClaimed`, and `completeDispatchReplyOperation`; do not transplant the legacy block.

Keep proof split by owner. Core dispatch tests should model handled and unhandled hook outcomes and prove ordering, silence, passthrough, media, and lifecycle cleanup. Plugin-owned tests should prove Deliberation's KM intake, bounded diagnostics, and fail-closed `before_dispatch`. Importing core-only test helpers into a plugin test violates the repository test boundary, while importing plugin-private handlers into core tests couples the regression to one plugin instead of the generic hook contract.
