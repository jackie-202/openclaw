---
title: "Generated projections without a current writer are check-only gates"
date: 2026-08-20
category: tooling
component: ci-cd
tags: [generated-artifacts, projection-drift, promotion-gates, secretref]
file_type: rules
---

# Generated projections without a current writer are check-only gates

When an upstream refactor keeps a canonical projection builder only in test support and removes the write script, do not revive an obsolete production-fork generator or hand-edit committed projections during a promotion task.

Run the current owner-backed parity test against canonical manifests and registries. A passing test proves the committed projection is current and needs no rewrite. A failing test is a generator-owner gap: stop promotion, report the exact drift, and obtain an owner-approved writer before changing generated JSON or marked Markdown blocks.

This distinction lets other projections with supported writers, such as plugin inventory docs and `pnpm-lock.yaml`, continue through their normal regenerate-and-check flow without treating every generated artifact as if it shared one generation mechanism.
