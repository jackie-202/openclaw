---
title: "Defer WhatsApp login-boundary redesign as a complete unit"
date: 2026-08-17
category: runtime-errors
component: shared
tags: [whatsapp, login, error-normalization, redaction, defer]
file_type: rules
---

# Defer WhatsApp login-boundary redesign as a complete unit

When a WhatsApp login guard only normalizes malformed fulfilled results while the
real rejected-payload path can still expose serialized sensitive fields, do not
retain or expand the guard as a partial security repair. If the product decision
is to defer the work, restore the typed controller-result contract, delete the
test-only guard export and its direct tests, and keep the investigation report
as the evidence for redesigning the complete producer-to-renderer boundary when
the channel is re-enabled.
