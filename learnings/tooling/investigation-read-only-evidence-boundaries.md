---
title: "Investigation: honor read-only evidence boundaries"
date: 2026-08-17
category: tooling
component: general
tags: [investigation, evidence, gitignore, read-only]
file_type: rules
---

For investigation-only tasks that prohibit Git commands, treat the supplied checkout as the evidence boundary. Do not use ref, diff, status, or history commands to strengthen a verdict. Instead, distinguish an exact generated path from similarly named active package paths, and make the report's verdict conditional on current writer and ignore-pattern evidence.
