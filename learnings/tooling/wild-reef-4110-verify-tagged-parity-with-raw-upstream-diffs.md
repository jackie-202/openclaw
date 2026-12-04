---
title: "Verify tagged parity with raw upstream diffs"
date: 2026-08-17
category: tooling
component: tooling
tags: [upstream-sync, tag, diff, parity]
---

For a targeted reversal intended to restore exact upstream behavior, compare each affected file directly against the tag's GitHub raw URL using `diff -u`. This proves byte-level source parity without relying on local Git comparison commands. Pair it with focused tests and static checks; a full build is unnecessary when the approved scope is a narrow tagged-parity restoration.
