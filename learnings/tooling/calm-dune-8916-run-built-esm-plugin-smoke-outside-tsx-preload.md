---
title: "Run built ESM plugin smoke outside tsx preload"
date: 2026-08-18
category: tooling
component: tooling
tags: [build-smoke, esm, tsx, plugins, unicorn-magic]
---

The `pnpm test:build:singleton` process uses `--import tsx`; that preload caused synchronous resolution of ESM-only transitive dependencies to fail with `ERR_PACKAGE_PATH_NOT_EXPORTED` for `unicorn-magic`. The failure affected unrelated plugins such as `memory-core`, persisted after `pnpm install`, and was not a Deliberation implementation failure. Keep singleton and rollback checks in the existing smoke command, but execute built-runtime ESM plugin validation in a plain `.mjs` child process to test the production loading mode.
