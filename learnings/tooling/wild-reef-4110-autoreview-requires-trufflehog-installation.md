---
title: "Autoreview requires TruffleHog installation"
date: 2026-08-17
category: tooling
component: tooling
tags: [autoreview, trufflehog, prerequisite, security]
---

The local autoreview command aborts before reviewing when TruffleHog is unavailable. Ensure TruffleHog is installed in the execution environment before treating autoreview as a required verification gate; otherwise record it explicitly as an unavailable check rather than implying review completed.
