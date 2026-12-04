---
title: "Sandbox verification needs an explicit trusted fallback"
date: 2026-08-20
category: tooling
component: ci-cd
tags: [crabbox, blacksmith, fallback, build-verification]
---

The delegated Blacksmith Testbox build could not start because the local `blacksmith` executable was unavailable. Verification continued with a permitted trusted-source local `pnpm build`, which passed. For reproducible verification workflows, distinguish an infrastructure startup failure from a product build failure and document an approved fallback path instead of treating an unavailable sandbox provider as evidence that the code is broken.
