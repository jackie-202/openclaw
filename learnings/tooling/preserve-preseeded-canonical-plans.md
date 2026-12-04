---
title: "Preserve pre-seeded canonical plans"
date: 2026-08-18
category: tooling
component: general
tags: [compound-plan, upstream-sync, investigation]
file_type: rules
---

# Preserve Pre-Seeded Canonical Plans

The compound-plan path helper can reserve a plan file that already contains a
task-specific draft. Read that file before initializing a WIP template. Extend
the existing structure and remove any accidental duplicate scaffold rather than
replacing the draft or creating a second plan path.

For upstream-sync investigation plans, state the two-tree comparison explicitly:
resolve the current production-fork ref from local Git objects, compare it to the
checked-out sync target without switching branches, and classify dirty worktree
edits separately from committed source deltas.
