---
title: "Separate advertised tags from retained baseline parents"
date: 2026-08-18
category: tooling
component: general
tags: [upstream-sync, git, investigation, anchors]
file_type: rules
---

# Separate Advertised Tags From Retained Baseline Parents

An upstream-sync branch name and commit message can advertise a pinned release while the retained baseline commit has a different actual parent and the release tag resolves to another object. A two-tree inventory must record all three independently: the checked-out retained commit, its parent/base, and the advertised tag object.

Do not use any one of those as the canonical production-fork source. Authenticate the source ref separately from local ref provenance, ancestry, dates, and path history; if no local ref is trustworthy, stop classification and request the exact ref refresh or exported diff.
