---
title: "Use installed skill paths when project-local helpers are absent"
date: 2026-08-18
category: tooling
component: tooling
tags: [skills, save-learning, path-resolution]
---

The repository-local `.claude/skills/save-learning` helper was unavailable. The equivalent installed helper under `~/.config/opencode/skills/save-learning` successfully generated the learning frontmatter. Check the project-local path first, then use the configured global skill location rather than assuming repositories vendor every skill script.
