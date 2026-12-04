# Checkpoint: dark-dune-3768

## Steps

- ✅ Step 1: Read the investigation plan and applicable WhatsApp guidance.
- ✅ Step 2: Trace login failure boundaries and shared normalization behavior.
- ✅ Step 3: Build the malformed and sensitive-result matrix with leakage evidence.
- ✅ Step 4: Write the required investigation report and save a learning.

## Last completed

Completed the source-cited matrix report and saved `learnings/runtime-errors/whatsapp-login-error-boundary-redaction.md`.

## Context for resume

COMPLETE. The report identifies a separate sensitive-payload leak in the actual controller rejection path: local `session-errors.formatError()` serializes it into `failed.message`, which `loginWeb` renders unchanged. The retained guard is still needed for malformed fulfilled results, not as a redactor.
