---
title: "Family inventory plans need anchor and worktree separation"
date: 2026-08-18
category: tooling
component: general
tags: [upstream-sync, investigation, git, planning]
file_type: rules
---

# Family inventory plans need anchor and worktree separation

For upstream-sync investigations, capture the sync branch, retained baseline commit, pinned target version, and dirty worktree before planning the delta review. A retained baseline can coexist with unrelated family work; classifying that worktree state at the outset prevents treating concurrent edits as new source deltas.

Keep generated documentation and matrices separate from canonical plugin sources. The investigation should trace each contract through its plugin owner and shared integration seam, then classify projections as regeneration work only after the canonical source decision closes.
