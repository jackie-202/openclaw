// Loads the built Deliberation ESM without the TypeScript preload used by the parent smoke.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { resolveRepoRoot } from "./lib/repo-root.mjs";

const repoRoot = resolveRepoRoot(import.meta.url);
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "openclaw-deliberation-build-smoke-"));
process.env.OPENCLAW_STATE_DIR = tempRoot;
process.env.OPENCLAW_CONFIG_PATH = path.join(tempRoot, "openclaw.json");

try {
  const smokeEntryPath = path.join(repoRoot, "dist", "plugins", "build-smoke-entry.js");
  assert.ok(fs.existsSync(smokeEntryPath), `missing build output: ${smokeEntryPath}`);
  const { loadOpenClawPlugins } = await import(pathToFileURL(smokeEntryPath).href);
  const expectedHooks = ["inbound_claim", "before_dispatch", "before_tool_call", "message_sending"];
  const registry = loadOpenClawPlugins({
    cache: false,
    workspaceDir: tempRoot,
    env: {
      ...process.env,
      OPENCLAW_BUNDLED_PLUGINS_DIR: path.join(repoRoot, "dist-runtime", "extensions"),
    },
    onlyPluginIds: ["deliberation"],
    config: {
      plugins: {
        enabled: true,
        allow: ["deliberation"],
        entries: {
          deliberation: {
            enabled: true,
            config: {
              enabled: false,
              failClosed: true,
              sources: [{ channel: "discord", accountId: "default", target: "source" }],
              processingSource: {
                channel: "discord",
                accountId: "default",
                target: "processing",
              },
              km: {
                endpoint: "http://127.0.0.1:1",
                credential: {
                  source: "env",
                  provider: "default",
                  id: "DELIBERATION_KM_TOKEN",
                },
                requestTimeoutMs: 100,
              },
              restrictedSessionKeys: ["agent:main:discord:channel:processing"],
            },
          },
        },
      },
    },
  });
  const record = registry.plugins.find((entry) => entry.id === "deliberation");
  assert.ok(record, "Deliberation plugin missing from registry");
  assert.equal(record.status, "loaded", record.error ?? "Deliberation plugin failed to load");
  assert.deepEqual(
    registry.typedHooks
      .filter((hook) => hook.pluginId === "deliberation")
      .map((hook) => hook.hookName),
    expectedHooks,
  );
  process.stdout.write("[build-smoke] built Deliberation hooks passed\n");
} finally {
  fs.rmSync(tempRoot, { recursive: true, force: true });
}
