---
title: "Configured Skill Utilities May Not Exist in Repositories"
date: 2026-08-18
category: tooling
component: tooling
tags: [skills, learning, path-resolution]
---

Do not assume a skill helper exists at a repository-relative `.claude/skills/...` path. In this run, the local `add-frontmatter.py` path was absent; using the installed OpenCode skill path succeeded. Resolve skill tooling from its configured installation location when the repository does not vendor it.
