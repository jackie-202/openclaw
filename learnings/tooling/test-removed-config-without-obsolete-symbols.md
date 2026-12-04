---
title: "Test removed strict config surfaces without retaining obsolete symbols"
date: 2026-08-17
category: tooling
component: shared
tags: [zod, config-schema, tdd, cleanup]
file_type: rules
---

# Test removed strict config surfaces without retaining obsolete symbols

When dropping a strict Zod config field whose task requires obsolete symbol strings to disappear from source and tests, a negative parse fixture would preserve those strings and conflict with the cleanup acceptance search.

Instead, assert the exact supported JSON-schema property footprint at every shared scope. For WhatsApp group config, root and account groups are built from the same strict `buildGroupEntrySchema`; comparing both generated property-key sets to the canonical supported controls fails before deletion because of the extra field and passes after deletion without retaining the removed key or enum value.

Before using this pattern, verify the JSON-schema path directly and apply the test-audit gate. Keep the footprint assertion only when it protects a public strict-schema contract rather than an incidental implementation shape.
