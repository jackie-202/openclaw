---
title: "WhatsApp plugin-only matrix audits need cross-boundary proof"
date: 2026-08-17
category: tooling
component: shared
tags: [whatsapp, plugin-hooks, delivery-policy, schema-validation]
file_type: checklist
---

# WhatsApp Plugin-Only Matrix Audits Need Cross-Boundary Proof

When auditing WhatsApp `deliveryPolicy: "plugin-only"`, keep four decisions
separate: account-map resolution, exact/wildcard field resolution, targeted
`inbound_claim` outcome, and the transport delivery boundary.

`plugin-only` is not a claim gate. The targeted bound-plugin handler can still
run and select its fallback outcome, but every nonempty group payload routed
through the WhatsApp reply plan is suppressed before the native sender.

Existing unit tests can independently prove policy resolution, native delivery
suppression, and generic claim outcomes without proving the product behavior.
A meaningful regression test must combine an admitted WhatsApp group, an active
plugin-owned binding, the selected claim result, and an assertion on native
delivery.

Schema investigations must also inspect the generated channel metadata, not
only the Zod source. The WhatsApp Zod/type schema included `deliveryPolicy`,
while the committed bundled metadata did not, so fallback validation could not
be treated as a verified round-trip.
