---
title: "WhatsApp login error boundary redaction"
date: 2026-08-17
category: runtime-errors
component: shared
tags: [whatsapp, error-normalization, redaction]
file_type: rules
---

# WhatsApp login error boundaries

When investigating WhatsApp login failures, separate malformed fulfilled results from ordinary rejected values. `waitForWhatsAppLoginResult()` constructs a closed result union in normal operation, while `loginWeb()` deliberately treats the result as `unknown` and uses `buildLoginError()` to keep null, undefined, and hostile result accessors from crashing the CLI renderer.

That guard is not a secret redactor. Rejected objects pass through the WhatsApp-local `session-errors.formatError()`, which JSON-serializes payload fields into the typed result message. The CLI later prints that message. The shared `formatErrorMessage()` redactor exists but does not cover this path.

For evidence, trace the producer, local formatter, final renderer, and direct rejection bypasses independently. A test proving a safe `buildLoginError()` result does not prove that a rejected payload was redacted before it became a well-formed result message.
