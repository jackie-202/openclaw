---
title: "Acceptance follow-ups must prove task-scoped artifact delivery"
date: 2026-08-20
category: tooling
component: tooling
tags: [acceptance, task-evidence, git-provenance, planning]
file_type: rules
---

# Acceptance follow-ups must prove task-scoped artifact delivery

An acceptance monitor can correctly reject a completion claim even when the required content is visible in the shared worktree. A dirty `package.json` hunk or an untracked investigation file may have been preserved from the parent task but omitted from the implementation material supplied to acceptance.

Before planning a repair, inspect both content and Git provenance:

- verify the exact required value in the file;
- check whether the file is tracked, modified, or untracked;
- compare the task checkpoint with the actual task-scoped artifact set;
- preserve already-correct content instead of rewriting it to manufacture activity;
- explicitly include each required path and exact line/range in the follow-up evidence.

A checkpoint assertion is evidence about work, not a substitute for the required implementation artifact. For metadata-and-evidence follow-ups, keep Test Gate ownership separate and do not fabricate a behavioral RED merely to make the follow-up look test-driven.
