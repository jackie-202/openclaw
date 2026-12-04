---
title: "Do not recreate RED after an inherited fix"
date: 2026-08-18
category: patterns
component: shared
tags: [tdd, acceptance, regression, evidence]
---

When production code is already fixed by inherited changes, do not artificially revert it to manufacture a RED run. Record the historical RED provenance in the proof artifact, then add focused GREEN evidence for the missing acceptance boundary.
