---
title: "Scoped changed checks can expose inherited global lint debt"
date: 2026-08-20
category: tooling
component: ci-cd
tags: [openclaw, check-changed, lint, acceptance]
file_type: checklist
---

# Scoped changed checks can still expose inherited global lint debt

Passing a narrow path such as `package.json` to `node scripts/check-changed.mjs -- package.json` limits lane classification, but individual repository guards may still scan broader source ownership. In this task, the release-metadata lane reached the coercion-helper declaration guard, which reported an inherited `isRecord` declaration in `extensions/deliberation/src/km-client.ts` even though the acceptance repair changed only script wiring and evidence.

When this happens:

- preserve and report the first exact guard failure;
- verify the requested artifact with a direct, closed assertion;
- run focused tests, generation checks, build, and diff integrity independently;
- do not broaden a bounded acceptance repair to fix unrelated inherited lint debt;
- distinguish a non-green aggregate gate from failure of the repaired behavior.

This keeps gate reporting honest without turning a narrow follow-up into an unrelated refactor.
