// Smoke-tests the built plugin loader singleton and bundled plugin runtime overlay.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { resolveRepoRoot } from "./lib/repo-root.mjs";
import { installProcessWarningFilter } from "./process-warning-filter.mts";
import { stageBundledPluginRuntime } from "./stage-bundled-plugin-runtime.mts";

installProcessWarningFilter();

const repoRoot = resolveRepoRoot(import.meta.url);
const smokeEntryPath = path.join(repoRoot, "dist", "plugins", "build-smoke-entry.js");
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "openclaw-build-smoke-"));
process.env.OPENCLAW_STATE_DIR = tempRoot;
process.env.OPENCLAW_CONFIG_PATH = path.join(tempRoot, "openclaw.json");
assert.ok(fs.existsSync(smokeEntryPath), `missing build output: ${smokeEntryPath}`);

const { clearPluginCommands, getPluginCommandSpecs, loadOpenClawPlugins, matchPluginCommand } =
  await import(pathToFileURL(smokeEntryPath).href);

assert.equal(typeof loadOpenClawPlugins, "function", "built loader export missing");
assert.equal(typeof clearPluginCommands, "function", "clearPluginCommands missing");
assert.equal(typeof getPluginCommandSpecs, "function", "getPluginCommandSpecs missing");
assert.equal(typeof matchPluginCommand, "function", "matchPluginCommand missing");

const pluginId = "build-smoke-plugin";
const missingHookPluginId = "build-smoke-missing-hook";
const distPluginDir = path.join(repoRoot, "dist", "extensions", pluginId);
const missingHookDistPluginDir = path.join(repoRoot, "dist", "extensions", missingHookPluginId);
const runtimePluginDir = path.join(repoRoot, "dist-runtime", "extensions", pluginId);
const missingHookRuntimePluginDir = path.join(
  repoRoot,
  "dist-runtime",
  "extensions",
  missingHookPluginId,
);

function cleanup() {
  clearPluginCommands();
  fs.rmSync(distPluginDir, { recursive: true, force: true });
  fs.rmSync(missingHookDistPluginDir, { recursive: true, force: true });
  fs.rmSync(runtimePluginDir, { recursive: true, force: true });
  fs.rmSync(missingHookRuntimePluginDir, { recursive: true, force: true });
  fs.rmSync(tempRoot, { recursive: true, force: true });
}

process.on("exit", cleanup);
process.on("SIGINT", () => {
  cleanup();
  process.exit(130);
});
process.on("SIGTERM", () => {
  cleanup();
  process.exit(143);
});

fs.mkdirSync(distPluginDir, { recursive: true });
fs.writeFileSync(
  path.join(distPluginDir, "package.json"),
  JSON.stringify(
    {
      name: "@openclaw/build-smoke-plugin",
      type: "module",
      openclaw: {
        extensions: ["./index.js"],
      },
    },
    null,
    2,
  ),
  "utf8",
);
fs.writeFileSync(
  path.join(distPluginDir, "openclaw.plugin.json"),
  JSON.stringify(
    {
      id: pluginId,
      configSchema: {
        type: "object",
        additionalProperties: false,
        properties: {},
      },
    },
    null,
    2,
  ),
  "utf8",
);
fs.writeFileSync(
  path.join(distPluginDir, "index.js"),
  [
    "import { emptyPluginConfigSchema } from 'openclaw/plugin-sdk/plugin-entry';",
    "",
    "export default {",
    `  id: ${JSON.stringify(pluginId)},`,
    "  configSchema: emptyPluginConfigSchema(),",
    "  register(api) {",
    "    api.registerCommand({",
    "      name: 'pair',",
    "      description: 'Pair a device',",
    "      acceptsArgs: true,",
    "      nativeNames: { telegram: 'pair', discord: 'pair' },",
    "      async handler({ args }) {",
    "        return { text: `paired:${args ?? ''}` };",
    "      },",
    "    });",
    "  },",
    "};",
    "",
  ].join("\n"),
  "utf8",
);

fs.mkdirSync(missingHookDistPluginDir, { recursive: true });
fs.writeFileSync(
  path.join(missingHookDistPluginDir, "package.json"),
  JSON.stringify(
    {
      name: "@openclaw/build-smoke-missing-hook",
      type: "module",
      openclaw: { extensions: ["./index.js"] },
    },
    null,
    2,
  ),
  "utf8",
);
fs.writeFileSync(
  path.join(missingHookDistPluginDir, "openclaw.plugin.json"),
  JSON.stringify(
    {
      id: missingHookPluginId,
      expectedHooks: ["inbound_claim", "before_dispatch"],
      configSchema: {
        type: "object",
        additionalProperties: false,
        properties: {},
      },
    },
    null,
    2,
  ),
  "utf8",
);
fs.writeFileSync(
  path.join(missingHookDistPluginDir, "index.js"),
  [
    "export default {",
    `  id: ${JSON.stringify(missingHookPluginId)},`,
    "  register(api) {",
    "    api.on('before_dispatch', () => ({ handled: false }));",
    "    api.registerCommand({",
    "      name: 'partial-command',",
    "      description: 'Must be rolled back',",
    "      async handler() { return { text: 'unexpected' }; },",
    "    });",
    "  },",
    "};",
    "",
  ].join("\n"),
  "utf8",
);

stageBundledPluginRuntime({ repoRoot });

const runtimeEntryPath = path.join(runtimePluginDir, "index.js");
assert.ok(fs.existsSync(runtimeEntryPath), "runtime overlay entry missing");
assert.equal(
  fs.existsSync(path.join(repoRoot, "dist-runtime", "plugins", "commands.js")),
  false,
  "dist-runtime must not stage a duplicate commands module",
);

clearPluginCommands();

const registry = loadOpenClawPlugins({
  cache: false,
  workspaceDir: tempRoot,
  env: {
    ...process.env,
    OPENCLAW_BUNDLED_PLUGINS_DIR: path.join(repoRoot, "dist-runtime", "extensions"),
  },
  config: {
    plugins: {
      enabled: true,
      allow: [pluginId],
      entries: {
        [pluginId]: { enabled: true },
      },
    },
  },
});

const record = registry.plugins.find((entry: { id: string }) => entry.id === pluginId);
assert.ok(record, "smoke plugin missing from registry");
assert.equal(record.status, "loaded", record.error ?? "smoke plugin failed to load");

assert.deepEqual(
  getPluginCommandSpecs().filter((command: { name: string }) => command.name === "pair"),
  [{ name: "pair", description: "Pair a device", acceptsArgs: true }],
);

const match = matchPluginCommand("/pair now");
assert.ok(match, "canonical built command registry did not receive the command");
assert.equal(match.args, "now");
const result = await match.command.handler({ args: match.args });
assert.deepEqual(result, { text: "paired:now" });

clearPluginCommands();
const failedRegistry = loadOpenClawPlugins({
  cache: false,
  workspaceDir: tempRoot,
  env: {
    ...process.env,
    OPENCLAW_BUNDLED_PLUGINS_DIR: path.join(repoRoot, "dist-runtime", "extensions"),
  },
  onlyPluginIds: [missingHookPluginId],
  config: {
    plugins: {
      enabled: true,
      allow: [missingHookPluginId],
      entries: {
        [missingHookPluginId]: { enabled: true },
      },
    },
  },
});
const failedRecord = failedRegistry.plugins.find(
  (entry: { id: string }) => entry.id === missingHookPluginId,
);
assert.ok(failedRecord, "missing-hook plugin missing from registry");
assert.equal(failedRecord.status, "error");
assert.equal(failedRecord.failurePhase, "register");
assert.equal(failedRecord.activated, false);
assert.match(failedRecord.error ?? "", /did not register expected hooks: inbound_claim/u);
assert.deepEqual(
  failedRegistry.typedHooks.filter(
    (hook: { pluginId: string }) => hook.pluginId === missingHookPluginId,
  ),
  [],
);
assert.deepEqual(
  getPluginCommandSpecs().filter((command: { name: string }) => command.name === "partial-command"),
  [],
);

const deliberationSmoke = spawnSync(
  process.execPath,
  [path.join(repoRoot, "scripts", "test-built-deliberation-runtime.mjs")],
  {
    cwd: repoRoot,
    env: process.env,
    encoding: "utf8",
  },
);
process.stdout.write(deliberationSmoke.stdout);
process.stderr.write(deliberationSmoke.stderr);
assert.equal(
  deliberationSmoke.status,
  0,
  `built Deliberation runtime smoke failed${deliberationSmoke.error ? `: ${deliberationSmoke.error.message}` : ""}`,
);

process.stdout.write("[build-smoke] built plugin singleton smoke passed\n");
