---
title: "Deliberation READY records need a runtime caller"
date: 2026-08-18
category: architecture
component: shared
tags: [deliberation, delivery, plugin-service, discord, sole-send]
file_type: rules
---

# Deliberation READY records need a runtime caller

The Deliberation plugin can look healthy while every reviewed `READY_TO_SEND`
record remains untouched. Manifest startup activation and `message_sending`
exported final-delivery adapter.

Diagnose this state by tracing the adapter's production callers before checking
KM state: if no runtime service or approved lifecycle trigger reaches
`ready -> reserve -> invoke -> provider -> complete`, KM will have no delivery
attempt row. Required-hook enforcement remains a separate fail-closed loading
invariant, not a delivery scheduler.

Do not compensate with a listener-side sender, direct Discord call, manual
spool change, or local retry. Any approved Deliberation delivery trigger must
use the public durable channel outbound API, preserve the KM reservation fence,
and map ambiguous provider outcomes to reconciliation rather than replaying a
possibly visible message.
