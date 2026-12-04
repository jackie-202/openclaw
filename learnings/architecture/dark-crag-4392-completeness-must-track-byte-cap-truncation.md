---
title: "Completeness Must Track Byte-Cap Truncation"
date: 2026-08-18
category: architecture
component: shared
tags: [deliberation, history, truncation, byte-limit]
---

For v2 Deliberation freshness evidence, `complete` must become `false` whenever final 32 KiB artifact enforcement removes any message. Earlier pagination-based truncation detection is insufficient because a result can fit the message-count limit yet exceed the serialized byte limit. Keep byte-bound trimming and completeness mutation together, and cover it with oversized-content regression data.
