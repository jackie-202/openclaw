---
title: "Scoped changed-file checks can trigger inherited repository ratchets"
date: 2026-08-20
category: tooling
component: ci-cd
tags: [check-changed, lint-ratchet, inherited-debt, acceptance]
---

Running `node scripts/check-changed.mjs -- package.json` did not remain limited to package metadata. It also invoked repository-wide guards and failed on an existing local `isRecord` declaration in `extensions/deliberation/src/km-client.ts`. The acceptance-specific tests, projections, build, and diff checks were green, so broadening the repair to unrelated lint debt would have violated scope. Next time, expect changed-file orchestrators to include global ratchets; report inherited failures with the exact guard and location, and use focused checks to demonstrate whether the requested change itself is valid.
