---
title: "Refresh source anchors before promotion-side edits"
date: 2026-08-20
category: tooling
component: general
tags: [upstream-sync, source-anchor, promotion-gate, deliberation]
file_type: checklist
---

# Refresh source anchors before promotion-side edits

For fork-to-upstream promotion tasks, refresh the named canonical production ref before adding even a small diagnostic script or running generators. A previously authenticated source anchor can advance between investigation and implementation while the target worktree remains unchanged.

If the refreshed commit changes runtime ownership or product behavior, stop before generation and verification. Report the exact old and new commits, scoped paths, and key symbols instead of treating generated docs, lockfiles, or diagnostics as independently promotable. In Family 13, the source moved from `03639ab0774c8a7a47f5301457e6c76a0474c415` to `90eeb86db1e74fc6048a641a5095cdd4b665d72c`; the new commit activated final delivery and added Slack intake/history and durable thread state, invalidating the prior dormant-delivery classification.

Keep the committed target anchor separate from concurrent worktree prerequisites. Refreshing the source ref classifies source currency; `git status` and untracked-file enumeration classify what is actually under review in the target checkout.
