---
title: "Verify tagged parity without Git commands"
date: 2026-08-17
category: tooling
component: tooling
tags: [git, upstream-sync, diff, tagged-parity]
file_type: checklist
---

# Verify tagged parity without Git commands

When a scoped restoration forbids Git operations, fetch each exact tagged source file from `raw.githubusercontent.com` and compare it to the working file with `diff -u` and shell process substitution. This proves byte-level parity without creating a reference file or touching repository state.

Capture the comparison before editing to identify the approved delta, then repeat it afterward. If unrelated concurrent edits appear, preserve them and inspect residual hunks for the retired symbols instead of forcing the whole file to match the tag.
