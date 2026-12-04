---
title: "Classify build failures outside the changed boundary"
date: 2026-08-17
category: build-errors
component: ci-cd
tags: [build, tsdown, plugin-sdk, deliberation]
---

`pnpm build` can fail during unified bundling for an unrelated extension boundary mismatch: Deliberation imported `readMessagesDiscord` from `src/plugin-sdk/discord.ts`, but that module did not export it. For a scoped WhatsApp policy-removal task, retain the failure evidence and do not broaden the patch into an unrelated extension repair; rely on focused tests, lint, metadata validation, and scoped symbol searches for task-local verification.
