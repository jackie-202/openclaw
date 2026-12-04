---
title: "SecretRef audit: sledovat manifest, renderer a runtime oddelene"
date: 2026-08-17
category: patterns
component: shared
tags: [secretref, redaction, manifest-validation, plugin-runtime]
file_type: rules
---

# SecretRef compatibility audits need three independent proofs

A SecretRef field is not compatible merely because the parser accepts it and the resolver can materialize it. Trace three separate boundaries:

1. Manifest/control plane: the manifest JSON Schema must reject every value the runtime parser rejects. Otherwise config validation can persist an invalid field and plugin registration can fail after the Gateway has accepted the config.
2. Runtime/egress: follow the resolved value to its final consumer and verify every failure renderer, rather than assuming a generic resolver redactor protects the plugin boundary.
3. Projection/persistence: build the actual plugin UI hints and pass both a literal and a structured ref through config redaction. Shared SDK sensitivity does not reach manifest-backed schemas unless the manifest exports matching sensitivity metadata.

Use a synthetic value but emit only boolean assertions. Verify the source config retains the ref, the runtime clone alone receives the resolved value, and distinguish process-local snapshots from durable stores. A target registry or docs matrix can be perfectly aligned while manifest grammar and redaction metadata still drift.
