---
title: "Scope Git ref enumeration for anchor investigations"
date: 2026-08-18
category: tooling
component: general
tags: [git, upstream-sync, investigation, planning]
file_type: rules
---

# Scope Git Ref Enumeration for Anchor Investigations

Do not dump every local tag with an unrestricted `git for-each-ref` during an upstream-sync anchor investigation. Large tag sets truncate tool output and hide the relevant heads and remotes.

Query branch and remote namespaces first, then inspect only the exact pinned upstream tag and candidate production-fork refs. Record full SHAs, dates, ancestry, and path history for those candidates. This keeps the evidence review bounded without weakening the requirement to authenticate the canonical source ref.
