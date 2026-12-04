---
title: "Autoreview fails closed without TruffleHog"
date: 2026-08-20
category: tooling
component: ci-cd
tags: [autoreview, trufflehog, secret-scanning, prerequisites]
---

The mandatory autoreview stopped before model invocation because `trufflehog` was unavailable. Installing the official Homebrew formula and rerunning the unchanged review restored the intended security gate; the scan then completed cleanly and both review passes reported no findings. Do not bypass this failure or interpret it as a code-review result. Provision TruffleHog in developer and CI environments before invoking autoreview.
