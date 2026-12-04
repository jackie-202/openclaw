---
title: "Do not execute cross-repository integration probes without authorized access"
date: 2026-08-20
category: patterns
component: tooling
tags: [cross-repo, integration-test, authorization, evidence]
---

The new KM integration script referenced an external checkout, but the integration was intentionally not executed because external repository access had not been authorized. Local contract wiring was still verified through an exact package-script assertion and package-script tests. Reuse this boundary: verify all local surfaces available to the task, clearly record the unexecuted external probe and its reason, and never imply end-to-end integration coverage when the required external environment was unavailable.
