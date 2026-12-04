# Plan 2026-08-18: Prove Deliberation byte-only truncation completeness

Add the missing below-count-cap boundary regression and fresh evidence while preserving the completed host-capability repair and current production behavior.

## Analysis

### Codebase Context

- `extensions/deliberation/src/history-read.ts:196` enforces both the 50-message and 32 KiB response bounds; its byte-trimming loop at `:201` removes oldest messages and sets `complete = false` at `:206`.
- `extensions/deliberation/src/history-read.test.ts:215` currently uses exactly 50 oversized messages. Its `complete: false` assertion cannot distinguish byte trimming from the count bound.
- Keep the regression at this handler boundary, using the registered `history.read` runtime capability already established by `createHandler`; do not touch the SDK, Discord producer, gateway registration, or production handler.

### Evidence Context

- `plans/checkpoints/dark-crag-4392.red-green-proof.md` records only a GREEN run for the insufficient 50-message case.
- `plans/checkpoints/cool-peak-5438.red-green-proof.md` contains a genuine RED, but for the earlier missing supported-host capability and not the byte-only completeness regression. Do not cite it as matching RED provenance.
- The first implementation step must search preserved task artifacts and Git history for a real pre-fix byte-only failure. If none exists, document that evidence gap and escalate it; never recreate a RED after the repair or label an unrelated failure as applicable.

### Knowledge Base

- `learnings/architecture/deliberation-v2-byte-cap-completeness.md` requires a fewer-than-50 oversized fixture that asserts both truncation/incompleteness and the serialized 32 KiB cap.
- `learnings/architecture/account-bound-channel-history-capabilities.md` keeps Deliberation responsible for v2 bounds while the account-bound host capability remains unchanged.
- Knowledge search used local fallback because the `openclaw-upstream-sync-20260809-180149-learnings` collection is absent.

## Available Skills

- `tdd`: record only genuine historical RED provenance and new GREEN output in the follow-up checkpoint.
- `test-audit`: extend the existing handler-boundary case rather than adding a duplicate seam.
- `openclaw-testing`: run focused trusted-checkout proof.

## Approach

Replace the 50-message fixture with fewer than 50 oversized messages. Assert that the returned list is shorter than the source list, `complete` is `false`, and serialized messages fit within 32 KiB. This proves byte trimming occurs without count-cap incompleteness.

## Implementation Steps

1. Re-read `history-read.ts`, the complete test file, and both parent checkpoints. Search retained task evidence and Git history for a genuine pre-fix run of the byte-only assertion; preserve the command, exit code, and failing assertion if found.
2. Update only `extensions/deliberation/src/history-read.test.ts`: change the byte-cap fixture to 49 oversized messages and add a length assertion proving message removal.
3. Run the focused test and record its fresh GREEN output in `plans/checkpoints/bold-fork-9099.red-green-proof.md`, with the fixture size, byte-size assertion, and exact command.
4. In the checkpoint, link a matching historical RED only when its source proves the same fewer-than-50 byte-only assertion. If unavailable, record the non-applicability of `cool-peak-5438` and escalate the acceptance evidence requirement instead of fabricating provenance.
5. Run formatting for the changed test, `git diff --check`, and inspect `git diff --numstat`; production delta must remain zero.

## Files to Modify

| File                                                  | Change                                                                                     |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `extensions/deliberation/src/history-read.test.ts`    | Replace the count-bound fixture with a 49-message byte-only truncation regression.         |
| `plans/checkpoints/bold-fork-9099.red-green-proof.md` | Record matching historical RED provenance when available and fresh focused GREEN evidence. |

## TDD

Implement the evidence cycle with `skill:tdd`. Do not manufacture a RED against already-repaired source. Historical RED is valid only if it exercises this assertion; the parent capability RED is explicitly non-applicable.

**Test file:** `extensions/deliberation/src/history-read.test.ts`

**Run command:** `node scripts/run-vitest.mjs extensions/deliberation/src/history-read.test.ts`

**Edit location:** Replace `it("trims incomplete evidence to the artifact byte bound", ...)` at `extensions/deliberation/src/history-read.test.ts:215`.

```ts
const messages = Array.from({ length: 49 }, (_, index) => ({
  id: String(149 - index),
  content: "x".repeat(1000),
  timestamp: `2026-08-07T12:00:${String(index % 60).padStart(2, "0")}Z`,
  author: { id: "u" },
}));
const result = await createHandler(readMessages)({
  schemaVersion: 2,
  sourceTarget: "v1:discord:acct-b:channel-1",
  after: "100",
});

expect(result.messages.length).toBeLessThan(messages.length);
expect(result.complete).toBe(false);
expect(Buffer.byteLength(JSON.stringify(result.messages), "utf8")).toBeLessThanOrEqual(32 * 1024);
```

| Regression            | Historical RED                                                                                         | Fresh GREEN                                                                        |
| --------------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| 49 oversized messages | Only preserved output that fails the above assertions is valid; otherwise escalate missing provenance. | Returned messages are fewer than 49, marked incomplete, and no larger than 32 KiB. |

## Verification

1. `node scripts/run-vitest.mjs extensions/deliberation/src/history-read.test.ts`
2. `pnpm format extensions/deliberation/src/history-read.test.ts`
3. `git diff --check`
4. `git diff --numstat`

## Dependencies

- No new dependency, configuration, SDK contract, documentation, or production-code change.

---

_Created: 2026-08-18_
_Status: DRAFT_
