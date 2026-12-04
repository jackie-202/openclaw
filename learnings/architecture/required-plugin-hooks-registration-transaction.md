---
title: "Required plugin hooks belong to the registration transaction"
date: 2026-08-18
category: architecture
component: shared
tags: [plugins, manifest, hooks, loader, rollback, status]
file_type: rules
---

# Required plugin hooks belong to the registration transaction

When a native plugin manifest declares hooks that are mandatory for safe activation, keep the declaration in manifest metadata but validate it against `registry.typedHooks` only after synchronous full registration completes.

The current registry already tags every contribution with its plugin owner and snapshots the mutable plugin record before registration. A missing required hook should therefore throw through the ordinary registration-failure path: `rollbackPluginGlobalSideEffects` removes typed hooks and every other partial contribution, and `recordPluginError` retains one visible non-activated error record.

Do not use `PluginRecord.hookNames` for this check. That array tracks legacy named hooks, while typed hook truth lives in `registry.typedHooks`; policy-blocked typed hooks never enter that registry and must remain unsatisfied.

Keep cold status honest: a manifest declaration is an expectation, not proof that runtime registration occurred. Enforce only full activation, not discovery, tool-discovery, setup, validate-only, or disabled paths.
