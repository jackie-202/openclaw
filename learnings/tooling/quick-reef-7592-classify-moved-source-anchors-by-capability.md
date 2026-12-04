---
title: "Classify moved source anchors by capability"
date: 2026-08-20
category: tooling
component: general
tags: [upstream-sync, source-anchor, scope-control, promotion-gates]
---

When an upstream source anchor moved to a later commit, that commit also contained broader delivery, Slack, and KM expansion unrelated to the target repair. The safe approach was to compare the relevant paths and capabilities against the refreshed commit, retain only the required diagnostic command and existing repairs, and explicitly defer the unrelated product expansion. Reuse capability-level classification instead of treating a moved commit hash as an instruction to inherit every later change.
