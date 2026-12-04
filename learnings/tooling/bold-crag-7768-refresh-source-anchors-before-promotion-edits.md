---
title: "Refresh source anchors before promotion edits"
date: 2026-08-20
category: tooling
component: general
tags: [upstream-sync, source-anchor, promotion-gate, scope-drift]
---

Before changing promotion wiring or regenerating derived artifacts, verify that the production source ref still matches the commit used during planning. Here, the source moved from `03639ab...` to `90eeb86...`, introducing 35 scoped-file changes and activating final delivery, Slack intake/history, durable thread identity, and delivery-target contracts. Those changes invalidated the previous classification and its no-outbound-delivery boundary.

The source-anchor gate correctly stopped work before edits, generators, builds, or external integration commands could apply a stale promotion inventory. Reuse this fail-closed checkpoint whenever promotion work depends on an upstream commit: compare refs, inspect the scoped diff, reclassify behavioral boundaries, and update the plan before proceeding. Do not run artifact generation or promotion verification against a knowingly stale source model.
