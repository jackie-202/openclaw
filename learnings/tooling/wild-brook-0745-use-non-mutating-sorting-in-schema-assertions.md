---
title: "Use non-mutating sorting in schema assertions"
date: 2026-08-17
category: tooling
component: shared
tags: [oxlint, tests, arrays, typescript]
---

Repository lint rules reject `Array#sort()` in tests because it mutates the source array. Use `toSorted()` when normalizing schema property keys for assertions. This preserves the original generated-schema object and satisfies the `unicorn(no-array-sort)` rule.
