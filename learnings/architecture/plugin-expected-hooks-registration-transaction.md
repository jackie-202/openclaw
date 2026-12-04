---
title: "Povinne plugin hooky uvnitr registracni transakce"
date: 2026-08-18
category: architecture
component: shared
tags: [openclaw, plugins, manifest, hooks, rollback, built-runtime]
file_type: decisions
---

# Required plugin hooks belong inside the registration transaction

When a plugin manifest declares hooks that must exist for safe operation, retain that declaration as control-plane metadata and compare it with `registry.typedHooks` only after synchronous full registration. Discovery, setup, validation, and tool-discovery modes are intentionally incomplete and must not enforce live activation requirements.

The completeness check must run before any post-registration publication and inside the existing loader `try` block. Throwing there lets `rollbackPluginGlobalSideEffects` remove typed hooks, commands, RPC handlers, and other partial contributions before `recordPluginError` publishes one register-phase error record. Error recording must also set `activated: false`; restoring the pre-registration record snapshot otherwise leaves a failed plugin looking active.

Use accepted typed registrations as the source of truth, not `PluginRecord.hookNames` or `hookCount`. Policy-blocked hooks never enter `registry.typedHooks`, duplicate registrations are harmless, and missing names should be emitted in manifest order. Strict manifest parsing and declaration-order deduplication keep diagnostics bounded by the closed canonical hook vocabulary.

For built smoke tests, the parent `--import tsx` process can make the synchronous plugin loader require ESM-only transitive packages. A plain `.mjs` child can load the actual built plugin through the built loader without changing production loader behavior. Keep both parent and child on isolated `OPENCLAW_STATE_DIR` and `OPENCLAW_CONFIG_PATH` values so smoke cleanup never inspects the operator's live config.
