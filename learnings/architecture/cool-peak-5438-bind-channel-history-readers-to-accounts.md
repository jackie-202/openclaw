---
title: "Bind channel history readers to accounts"
date: 2026-08-18
category: architecture
component: shared
tags: [plugin-sdk, runtime-context, account-scope, lifecycle]
---

Expose channel-history access through a lifecycle-fenced SDK capability whose readers are registered per account with their credentials and configuration already bound.

This prevents consumers such as Deliberation from importing provider internals or reconstructing account authority. It also keeps provider-specific authentication, configuration, and lifecycle ownership within the provider adapter.
