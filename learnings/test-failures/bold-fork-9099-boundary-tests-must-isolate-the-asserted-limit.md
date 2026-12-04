---
title: "Boundary tests must isolate the asserted limit"
date: 2026-08-18
category: test-failures
component: shared
tags: [deliberation, history, byte-limit, regression]
---

A history-read regression intended to cover the 32 KiB artifact cap used exactly 50 messages, so the message-count cap could make the result incomplete before byte trimming was exercised. Use fewer than the count limit with oversized payloads when testing byte limits, and assert both the serialized UTF-8 byte size and incompleteness.
