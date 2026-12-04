---
title: "Enforce provider pagination constraints centrally"
date: 2026-08-18
category: patterns
component: backend
tags: [discord, pagination, validation, cursors, response-size]
---

A generic history-query capability must encode constraints imposed by its providers, not leave them to adapter convention. Discord rejects requests containing both pagination cursors, so cursor exclusivity was added to both the public TypeScript contract and runtime validation.

Validate boundary rules in the shared capability and cover them with adapter tests. Mock-only tests did not expose this provider request-shape constraint. The implementation also needed to enforce the actual 32 KiB v2 response cap rather than rely on approximate behavior.
