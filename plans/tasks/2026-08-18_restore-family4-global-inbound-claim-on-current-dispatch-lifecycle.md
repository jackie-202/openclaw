---
title: Restore Family 4 global inbound claim on current dispatch lifecycle
type: feature
---

# Restore Family 4 global inbound claim on current dispatch lifecycle

## Objective

Preserve the production fork's inbound-claim contract on the current OpenClaw Next dispatch architecture. After any plugin-owned conversation binding gets first claim opportunity, stateless/channel-scoped plugins such as Deliberation must receive the global `inbound_claim` before commands or agent dispatch.

Use the current split gather/prepare/choose lifecycle; do not copy the old dispatch file wholesale.

## Evidence

Use `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md`, especially sections 1, 4, 6, and 8. The production source behavior is represented by commit `da1059a30450d2633635e8331a43ba5a4d890b8c`; current target anchor was `1b08c54f1ca646c41965413d8cf2644cc4e5b922`. Refresh anchors before editing and preserve any newer target changes.

## Requirements

- Integrate global/unbound claim at the current lifecycle owner after canonical provider/type/kind and typed media facts are finalized, but before commands/agent dispatch.
- Preserve targeted plugin-binding precedence.
- A successful Deliberation intake claim must stop downstream dispatch exactly once.
- Failed intake remains unhandled at the claim hook while existing Deliberation fail-closed `before_dispatch` keeps configured sources silent and emits bounded diagnostics.
- Unrelated routes continue through normal dispatch.
- Avoid duplicate invocation, duplicate message-received observability, media-staging races, and abort/timeout regressions.
- Keep the hook generic; do not hard-code Deliberation into core dispatch.

## Verification

Add real dispatch-boundary regression coverage proving execution order, successful claim short-circuit, failed-intake silence, unrelated-route passthrough, targeted-binding precedence, no double invocation, and typed-media visibility. Run focused hook/dispatch/Deliberation tests plus the registered project test command.
