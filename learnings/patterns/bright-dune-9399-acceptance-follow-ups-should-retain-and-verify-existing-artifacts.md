---
title: "Acceptance follow-ups should retain and verify existing artifacts"
date: 2026-08-20
category: patterns
component: general
tags: [acceptance, artifact-retention, verification, scope-control]
---

The acceptance follow-up found that the required package script and investigation classification were already present in the preserved worktree, although earlier evidence had omitted them. Instead of duplicating or rewriting those artifacts, the repair retained them and produced fresh, task-scoped evidence. Reuse this approach for follow-ups: inspect the current worktree first, preserve correct existing work, and close the acceptance gap with targeted verification rather than unnecessary implementation changes.
