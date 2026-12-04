---
title: "V2 byte-cap completeness follows message removal"
date: 2026-08-18
category: architecture
component: shared
tags: [deliberation, history, byte-limit, truncation]
file_type: rules
---

# V2 byte-cap completeness belongs at the truncation point

Deliberation v2 builds a bounded history artifact under both message-count and serialized-byte limits. The page accumulator may detect an oversized response first, but the final byte-enforcement loop is the only owner that knows a message was actually discarded from the returned artifact.

Set `complete = false` in that loop immediately after removing a message. This keeps the result truthful if pagination or earlier bounds change: a 32 KiB-only truncation can never be reported as complete.

Keep the regression at the history-read boundary with fewer than the count cap of oversized messages. It should assert both `complete: false` and a serialized result at or below 32 KiB.
