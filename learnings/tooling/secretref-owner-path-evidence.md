---
title: "Map SecretRef evidence through the owning plugin path"
date: 2026-08-17
category: tooling
component: shared
tags: [investigation, secretref, redaction, planning]
file_type: rules
---

# Investigation plans must separate generic guarantees from the owner path

For a SecretRef compatibility investigation, do not treat generic config redaction or resolver tests as proof for a plugin credential. Map the plugin field from its SDK schema through the actual resolution call, final consumer, error normalization, visible renderer, and persistence writers. A generic redactor may protect config snapshots while a plugin-specific error path still loses the original context or exposes a value.

For plan-only work, resolve the canonical plan path first. Defer the investigation report path until the final reporting step: use `scripts/investigation-path.py` when present, otherwise use the required deterministic `plans/investigations/` fallback. This avoids creating competing evidence files.
