/** Verifies source-checkout plugin runtime resolution and dependency diagnostics. */
import path from "node:path";
import { describe, expect, it } from "vitest";
import { loadOpenClawPlugins } from "./loader.js";

describe("source checkout bundled plugin runtime", () => {
  it("loads enabled bundled plugins from source checkout", () => {
    const registry = loadOpenClawPlugins({
      cache: false,
      onlyPluginIds: ["tokenjuice"],
      config: {
        plugins: {
          entries: {
            tokenjuice: { enabled: true },
          },
        },
      },
    });

    const tokenjuice = registry.plugins.find((plugin) => plugin.id === "tokenjuice");
    expect(tokenjuice?.status).toBe("loaded");
    expect(tokenjuice?.origin).toBe("bundled");

    const expectedRuntime = `${path.sep}extensions${path.sep}tokenjuice${path.sep}index.ts`;
    const expectedRoot = `${path.sep}extensions${path.sep}tokenjuice`;

    expect(tokenjuice?.source).toContain(expectedRuntime);
    expect(tokenjuice?.rootDir).toContain(expectedRoot);
  });

  it("loads deliberation with a SecretRef credential from source checkout", () => {
    const registry = loadOpenClawPlugins({
      cache: false,
      onlyPluginIds: ["deliberation"],
      config: {
        plugins: {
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
                  credential: { source: "env", provider: "default", id: "DELIBERATION_KM_TOKEN" },
                  requestTimeoutMs: 100,
                },
                restrictedSessionKeys: ["agent:main:discord:channel:processing"],
              },
            },
          },
        },
      },
    });

    const deliberation = registry.plugins.find((plugin) => plugin.id === "deliberation");
    expect(deliberation?.status).toBe("loaded");
    expect(deliberation?.origin).toBe("bundled");
    expect(deliberation?.source).toContain(
      `${path.sep}extensions${path.sep}deliberation${path.sep}index.ts`,
    );
    expect(
      registry.typedHooks
        .filter((hook) => hook.pluginId === "deliberation")
        .map((hook) => hook.hookName),
    ).toEqual(["inbound_claim", "before_dispatch", "before_tool_call", "message_sending"]);
  });
});
