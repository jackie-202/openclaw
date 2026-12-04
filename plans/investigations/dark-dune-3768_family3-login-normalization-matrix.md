# WhatsApp Login Normalization Result Matrix

## Scope And Evidence

This is a read-only investigation of the checked-out source. No Git history or
external checkout was used. `scripts/investigation-path.py` is absent, so this
report uses the task-plan fallback path.

The registered focused command passed on 2026-08-17:

```text
node_modules/.bin/vitest run extensions/whatsapp/src/auto-reply/monitor extensions/whatsapp/src/login.coverage.test.ts extensions/deliberation
23 files passed; 298 tests passed
```

`login.coverage.test.ts` supplies the seven retained cases: 515 restart and
success (`extensions/whatsapp/src/login.coverage.test.ts:124-142`), QR output
on initial/restart sockets (`:144-181`), logged-out recovery (`:183-202`), a
generic formatted failure (`:204-214`), and `buildLoginError()` handling of
`undefined`, a partial result, and a well-formed failure (`:216-244`). Its
asserted terminal strings include `WhatsApp login failed: unknown`, the
preserved `formatted disconnect`, and `WhatsApp Web connection ended before
fully opening. formatted:Error: boom`.

Synthetic probes used `SYNTHETIC_CREDENTIAL_MARKER` only; no credential was
read or emitted.

## Flow Trace

1. The CLI channel login entry dynamically loads `loginWeb()` and awaits it
   (`extensions/whatsapp/src/channel.ts:203-212`; `extensions/whatsapp/src/channel.runtime.ts:96-98`).
   Setup also calls it and reports any thrown value with `String(error)`
   (`extensions/whatsapp/src/setup-finalize.ts:436-469`).
2. `loginWeb()` creates a socket before its result-handling `try` block
   (`extensions/whatsapp/src/login.ts:139-146`), then awaits
   `waitForWhatsAppLoginResult()` into an intentionally `unknown` variable
   (`:147-167`). Credential-persistence failure is rethrown raw at `:168-170`.
   Therefore socket creation, backup restore (`:70-72`), credential
   persistence, and a controller rejection bypass `buildLoginError()`.
3. In normal completion, the controller's declared producer is a closed union:
   `connected`, `logged-out`, or `failed`
   (`extensions/whatsapp/src/connection-controller.ts:247-264`). It constructs
   every failure result itself for socket recreation (`:322-346`), auth-state
   checks (`:349-378`, `:415-430`), logged-out state (`:399-406`), and generic
   connection failures (`:379-445`). No current non-test caller can return a
   malformed _fulfilled_ result: the only runtime consumers are CLI
   `loginWeb()` and QR `attachLoginWaiter()`
   (`extensions/whatsapp/src/login.ts:147-167`,
   `extensions/whatsapp/src/login-qr.ts:191-243`).
4. A non-`Error` rejection can enter the controller through its injected or
   default connection waiter. The default `waitForWaConnection()` uses
   `toErrorObject()` for a close event (`extensions/whatsapp/src/session.ts:525-569`),
   and that helper makes strings/errors into `Error` values but copies arbitrary
   object fields without redaction
   (`packages/normalization-core/src/error-coercion.ts:117-129`). An injected
   waiter can reject any runtime value. The controller catches ordinary
   rejections and stores `formatError(err)` as the typed result's `message`
   (`extensions/whatsapp/src/connection-controller.ts:379-445`).
5. `buildLoginError()` is the retained result-boundary guard. It accepts only a
   non-null object shape, reads a non-empty string `message` or a primitive
   status, and catches accessor/proxy failures to return a stable fallback
   (`extensions/whatsapp/src/login.ts:17-55`). CLI rendering uses only the
   resulting `error.message` in `runtime.error(danger(...))`, then throws that
   Error (`:196-198`).
6. QR is a separate consumer. It assumes the declared union in its success
   handler, but stringifies direct rejections (`extensions/whatsapp/src/login-qr.ts:223-243`)
   and uses `String(err)` in QR-start and QR-render catches (`:412-417`,
   `:490-494`). Those paths are outside the retained CLI result guard.

## Shared Normalizer Check

The generic shared normalizer exists: core's `formatErrorMessage()` calls
`formatSharedErrorMessage()` with `redactSensitiveText`
(`src/infra/errors.ts:1-3`, `:57-59`), and the Plugin SDK re-exports it
(`src/plugin-sdk/error-runtime.ts:19-30`). The shared formatter structurally
coerces values and invokes its supplied redactor
(`packages/normalization-core/src/error-coercion.ts:74-110`).

The CLI login path imports neither of those modules. It instead imports the
WhatsApp-local `formatError()` through `session.ts`
(`extensions/whatsapp/src/connection-controller.ts:18-27`,
`extensions/whatsapp/src/session.ts:37-49`). That formatter returns Error and
string messages directly, and otherwise serializes arbitrary objects via
`safeStringify()` (`extensions/whatsapp/src/session-errors.ts:4-35`, `:77-127`).
It has no redaction step. The current shared normalizer therefore does not cover
the CLI login or QR failure renderers.

## Matrix

"Without guard" is the direct-property behavior that the retained
`buildLoginError()` guard replaces: reading `result.message` for the error
constructor. It was probed ephemerally alongside the actual helper. It is a
counterfactual for malformed fulfilled results: current in-repo production
producers return the declared union, but the CLI boundary expressly accepts
`unknown`.

| Input at the login-result boundary       | Current producer or rejection route                                                                                                                                                                                                                                                                 | Without retained guard                                                                                               | With retained guard                                                                                                                                                                          | Renderer and leakage check                                                                                                                                                                                                                                                                                                         |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Error("ordinary error")`                | Default socket-close wait preserves an Error; an injected waiter may also reject one. The controller returns `failed` with `formatError(err)` (`session.ts:550-555`; `connection-controller.ts:440-445`).                                                                                           | Direct `.message` is `ordinary error`; no crash.                                                                     | Preserves an Error result's string `message` (`login.ts:45-52`). Probe: `ordinary error`.                                                                                                    | CLI renders `error.message` only (`login.ts:196-198`). The probe had no marker, so no payload leak. A credential placed in an Error's message is not redacted by this route.                                                                                                                                                       |
| Plain string                             | Default close normalization converts a string to `Error`; an injected waiter can reject a raw string (`error-coercion.ts:117-124`; `connection-controller.ts:379-445`). A malformed fulfilled string is not object-shaped.                                                                          | `"plain string".message` becomes `undefined`, producing an empty Error message.                                      | Stable `WhatsApp login failed: unknown`. Probe contained no marker.                                                                                                                          | The actual rejected-string path reaches CLI as a well-formed `failed.message` and is preserved. The direct malformed-result path is safely rendered by `login.ts:44-55`; no marker was emitted.                                                                                                                                    |
| Plain object without a string `message`  | An injected waiter rejection reaches local `formatError()`, which JSON-serializes it into a typed failed result (`session-errors.ts:84-127`; `connection-controller.ts:440-445`). Default close normalization instead wraps it with `toErrorObject()` (`error-coercion.ts:124-128`).                | Missing direct `.message` produces an empty Error message.                                                           | Stable `WhatsApp login failed: unknown` for a malformed fulfilled object. Probe: `{ detail: "plain object" }` became the stable fallback.                                                    | `buildLoginError()` never renders its `error` field into `message` (`login.ts:45-52`), so a direct nested payload is not shown. See the sensitive row for the actual rejected-object route.                                                                                                                                        |
| `null` or `undefined`                    | An injected waiter can reject either; the controller normally turns each into a typed `failed` result using `formatError()` (`connection-controller.ts:379-445`; `session-errors.ts:84-86`). Neither is a current fulfilled producer result.                                                        | Direct property access throws `TypeError`.                                                                           | Stable `WhatsApp login failed: unknown`; this exact `undefined` behavior is retained by test (`login.coverage.test.ts:217-223`).                                                             | CLI uses the stable message (`login.ts:196-198`); the null and undefined probes had no marker. This is a row uniquely protected from a malformed-result crash by the guard.                                                                                                                                                        |
| Circular or unserializable/hostile value | Circular rejected objects are made printable as `[Circular]` by `safeStringify()` (`session-errors.ts:4-35`). A value whose JSON and string conversion both throw makes `formatError()` throw, so the controller rejects before it can produce a result (`connection-controller.ts:379-445`).       | A circular plain object has an empty direct message; a throwing `message` getter throws.                             | Circular and throwing-getter fulfilled values both return stable `WhatsApp login failed: unknown` because the guard catches property access (`login.ts:44-55`).                              | For malformed fulfilled values, CLI sees only the stable message. For an actual serializer rejection, this guard is not reached; setup later uses `String(error)` (`setup-finalize.ts:436-469`). The synthetic circular/getter probes leaked no marker.                                                                            |
| Object containing a credential/payload   | An injected waiter rejecting `{ token, nested: { credential } }` is serialized by local `formatError()` then returned as a _well-formed_ failed result (`session-errors.ts:4-35`, `:124-127`; `connection-controller.ts:440-445`). A direct fulfilled `{ error: { token } }` has no string message. | Direct nested-payload object gives an empty message; a direct object whose **message** contains a secret exposes it. | Direct nested payload falls back to `WhatsApp login failed: unknown`, so its `error` cause is not rendered by the CLI. But a typed failed result's string message is deliberately preserved. | **Leak found for the real rejected-object route.** The probe's `SYNTHETIC_CREDENTIAL_MARKER` appeared in the controller result message and therefore reaches `runtime.error(danger(...error.message))` (`login.ts:196-198`). A marker in a direct result's `message` also appears unchanged. The retained guard is not a redactor. |

## Leak Result

There is no leak for the non-sensitive Error, string, plain-object, null/
undefined, circular, and throwing-getter probes when they are supplied directly
to `buildLoginError()`: its rendered text is either the explicit message or its
stable fallback. A nested payload on a direct result is retained only as the
Error `cause`, not in the CLI-rendered `message` (`extensions/whatsapp/src/login.ts:45-55`, `:196-198`).

The sensitive-result row is not clean. The controller's real rejection path
serializes arbitrary payload fields without redaction, stores that text as
`failed.message`, and the CLI preserves it. The generic redacting normalizer
would redact only if the path called it; it does not. This report records the
gap only and makes no code change.

## Verdict

**Verdict: NECESSARY**

The retained guard remains the only normalization at the CLI result boundary;
the upstream shared redacting normalizer is not invoked there. Rows it alone
covers are malformed fulfilled `null`/`undefined` (prevents `TypeError`) and
hostile result accessors/proxies (prevents their property access from escaping).
It also replaces empty direct-message output with a stable fallback for plain
strings, plain objects, and circular values. It does **not** solve the separate
credential-leak path from `session-errors.formatError()` into a well-formed
controller result, so this verdict does not claim that the retained patch is a
complete sensitive-error redactor.
