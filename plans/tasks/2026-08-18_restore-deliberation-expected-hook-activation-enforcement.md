---
title: Restore Deliberation expected hook activation enforcement
type: feature
---

# Restore Deliberation expected hook activation enforcement

## Objective

Adapt the production fork's `expectedHooks` fail-closed activation invariant to the current OpenClaw Next plugin manifest and loader architecture. A configured Deliberation plugin must not remain loaded if any hook declared as required by its manifest failed to register.

## Evidence

Use `plans/investigations/bold-crag-0237_family13-current-deliberation-inventory-and-transfer-map.md`. `extensions/deliberation/openclaw.plugin.json` still declares four `expectedHooks`, but the target manifest parser currently ignores the field.

## Requirements

- Decide the current canonical manifest/schema representation for required hooks and parse it through normal plugin metadata ownership.
- Validate actual registrations against declared required hooks after plugin registration.
- On mismatch, fail closed with bounded diagnostics and consistent loader/status state; do not leave a partially active Deliberation plugin.
- Preserve normal loading for plugins that do not declare required hooks.
- Avoid restoring obsolete whole-file loader patches or historical built-singleton implementation shapes.
- Keep the mechanism generic rather than Deliberation-specific.

## Verification

Add source-loader and built bundled-runtime tests proving all four hooks activate and a missing declared hook rolls back/fails closed. Add compatibility coverage for manifests without the declaration. Run focused plugin loader/manifest/Deliberation tests and the relevant built-runtime proof.
