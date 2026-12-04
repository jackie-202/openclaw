---
title: "Use Channel Runtime for Plugin History Reads"
date: 2026-08-18
category: patterns
component: shared
tags: [plugin-sdk, channel-runtime, history-read, account-routing]
---

Deliberation history reads should use the supported `readChannelHistory` runtime surface with the resolved channel ID and account ID, rather than importing Discord-specific read helpers. Registering the account-scoped `history.read` capability in tests verifies routing through the host runtime and keeps the extension aligned with the plugin SDK boundary.
