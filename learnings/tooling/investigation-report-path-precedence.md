---
title: "Investigation report path precedence"
date: 2026-08-17
category: tooling
component: general
tags: [investigation, planning, evidence, report-paths]
file_type: rules
---

# Investigation report path precedence

For plan-only investigations, resolve report destinations with
`scripts/investigation-path.py` before trusting a prose output path. When the
helper is absent, use the task's mandated `plans/investigations/` fallback and
record the conflict rather than creating duplicate reports.

Keep the evidence boundary intact: a plan can map the producer, normalizer,
renderer, and visible outcome without Git history or source edits. Generic
error coercion and credential redaction are separate claims; trace the actual
renderer before crediting either behavior to a shared utility.
