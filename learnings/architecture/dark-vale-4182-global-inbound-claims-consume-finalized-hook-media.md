---
title: "Global inbound claims consume finalized hook media"
date: 2026-08-18
category: architecture
component: shared
tags: [dispatch, plugin-hooks, inbound-claim, media, lifecycle]
---

Global inbound claims must execute after targeted binding fallthrough and before normal dispatch. Reuse the existing lifecycle admission, abort fencing, memoized typed-media staging, dedupe commit, terminal cleanup, and single `message_received` observability path rather than creating a parallel hook path. This ensures claims see finalized media and preserves binding precedence and failed-intake silence.
