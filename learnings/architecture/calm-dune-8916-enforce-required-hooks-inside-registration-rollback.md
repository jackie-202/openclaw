---
title: "Enforce required hooks inside registration rollback"
date: 2026-08-18
category: architecture
component: shared
tags: [plugins, manifest, hooks, rollback, activation]
---

When a plugin manifest declares `expectedHooks`, validate the hooks registered in the typed-hook registry immediately after plugin registration, while the loader transaction is still active. If any declared hook is absent, throw from registration so the existing rollback removes partial hooks, commands, and other contributions. Also mark the plugin record `activated: false` on errors. This fails closed for policy-blocked hooks as well as hooks the plugin omitted.
