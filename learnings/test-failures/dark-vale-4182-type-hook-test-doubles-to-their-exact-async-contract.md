---
title: "Type hook test doubles to their exact async contract"
date: 2026-08-18
category: test-failures
component: shared
tags: [typescript, test-utils, async-hooks, mocks, tsgo]
---

Dispatch test utilities are compiled by `tsgo:core`; loosely shaped async mocks can fail even when runtime tests pass. A handler declared as `() => Promise<undefined>` must not return `{ handled: true }`, and callback signatures must include the expected event parameter with an explicit type. Run the core typecheck after extending lifecycle test utilities, not only Vitest.
