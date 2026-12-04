---
title: "Odstranění WhatsApp konfigurace vyžaduje důkaz obou schémat"
date: 2026-08-17
category: tooling
component: shared
tags: [whatsapp, config, zod, json-schema, metadata, tdd]
file_type: checklist
---

# Removing WhatsApp-only config requires two-scope schema proof

When deleting a WhatsApp group configuration field, checking the TypeScript type or Zod source alone is insufficient. The same group-entry schema feeds both `channels.whatsapp.groups` and `channels.whatsapp.accounts.*.groups`, while committed bundled-channel metadata can be independently stale.

Use a JSON Schema footprint test that asserts the exact supported property names at both root and account scopes. This gives a genuine RED before deletion when the obsolete field is still exposed and protects strict parsing from accidentally reintroducing it later.

After the schema deletion, remove the runtime resolver, transport suppression branch, and tests that exist only for the retired policy. Keep adjacent admission, mention, account resolution, ordinary delivery, and unrelated login-normalization tests intact. Verify generated metadata with the read-only check instead of broadly regenerating artifacts.

For this repository, focused validation should include:

```text
node scripts/run-vitest.mjs src/config/zod-schema.providers-whatsapp.test.ts extensions/whatsapp/src/config-schema.test.ts
node scripts/run-vitest.mjs extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts
pnpm config:channels:check
```
