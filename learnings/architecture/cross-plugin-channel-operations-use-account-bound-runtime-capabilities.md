---
title: "Cross-plugin channel operations use account-bound runtime capabilities"
date: 2026-08-18
category: architecture
component: shared
tags: [plugin-sdk, channel-runtime-context, account-scope, lifecycle, discord, deliberation]
file_type: rules
---

# Cross-plugin channel operations belong in account-bound runtime capabilities

When a non-channel plugin needs an operation owned by a channel plugin, do not restore a channel-specific SDK facade or pass host config into the consumer. OpenClaw already has the supported process-local transport: `channel-runtime-context`, keyed by exact channel, account, and capability.

Define a narrow transport-neutral SDK contract over that registry. The channel account lifecycle registers a closure with credentials and provider config already bound; the consumer supplies only the target and bounded operation input. Resolve the current capability for every call rather than retaining another plugin's runtime object.

Lifecycle fencing is part of the capability contract, not just registry cleanup. A registered operation must reject before and after awaited work when the account aborts or its lease is disposed, so a copied closure cannot outlive plugin stop or replacement.

For Discord history reads, the Discord monitor is the producer because it owns the exact account, token, config, and abort signal. Deliberation remains the owner of configured-source authorization, v1/v2 pagination and normalization, provenance, and the generic gateway error. This preserves provider/account/channel separation without importing Discord internals or reconstructing authority from `OpenClawConfig`.
