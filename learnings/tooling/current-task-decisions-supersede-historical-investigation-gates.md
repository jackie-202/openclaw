---
title: "Current task decisions supersede historical investigation gates"
date: 2026-08-18
category: tooling
component: general
tags: [upstream-sync, investigation, planning, decision-precedence]
file_type: rules
---

# Current Task Decisions Supersede Historical Investigation Gates

When an investigation plan cites an older report whose stop condition conflicts with an explicit current task decision, preserve both pieces of evidence without treating them as co-equal policy. The current operator decision controls scope and classification; the older report remains useful for boundary tracing and must be labeled superseded where it conflicts.

For family-by-family upstream-sync reviews, this prevents a closed dependency from being silently reopened while still retaining its technical findings as historical evidence. Only newly discovered conflicts in the current family or an unresolved dependency not covered by the operator decision should become stop conditions.
