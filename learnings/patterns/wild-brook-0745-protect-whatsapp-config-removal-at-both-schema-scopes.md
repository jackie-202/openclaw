---
title: "Protect WhatsApp config removal at both schema scopes"
date: 2026-08-17
category: patterns
component: shared
tags: [whatsapp, config, zod, json-schema, tdd]
---

When removing a WhatsApp-specific group configuration option, assert the exact allowed group-property footprint in both root-level and account-level generated JSON Schema. Shared schema construction can leave an obsolete property exposed in one scope even when runtime behavior has been removed. A strict property-list regression test produced a meaningful RED failure for the lingering `deliveryPolicy` field and protects the public configuration contract.
