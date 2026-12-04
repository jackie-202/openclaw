---
title: "Acceptance evidence must match byte-only regression"
date: 2026-08-18
category: test-failures
component: shared
tags: [deliberation, history, truncation, tdd, evidence]
file_type: rules
---

# Acceptance evidence must match the asserted regression

A passing `complete: false` assertion does not prove byte-only completeness if the fixture also reaches the 50-message cap. Use fewer than 50 oversized messages and assert that returned messages were removed as well as that the serialized payload fits the byte limit.

For an evidence-only follow-up, do not relabel a RED from a different feature as regression provenance. If preserved output does not exercise the exact assertion, document the gap and escalate rather than fabricate a post-fix RED.
