import { createPluginRuntimeMock } from "openclaw/plugin-sdk/channel-test-helpers";
import type { OpenClawPluginApi } from "openclaw/plugin-sdk/plugin-entry";
import { createTestPluginApi } from "openclaw/plugin-sdk/plugin-test-api";
import { describe, expect, it, vi } from "vitest";
import plugin from "../index.js";

type GatewayHandler = Parameters<OpenClawPluginApi["registerGatewayMethod"]>[1];

describe("deliberation plugin boundary", () => {
  it("registers fail-closed hooks and read-only KM health without a sender", () => {
    const on = vi.fn();
    const registerService = vi.fn();
    const registerGatewayMethod = vi.fn();

    plugin.register(
      createTestPluginApi({
        pluginConfig: {
          enabled: true,
          failClosed: true,
          sources: [{ channel: "discord", accountId: "acct-1", target: "source-1" }],
          processingSource: { channel: "discord", accountId: "acct-1", target: "process-1" },
          km: {
            endpoint: "https://km.invalid",
            credential: { source: "env", provider: "default", id: "KM_TOKEN" },
            requestTimeoutMs: 1000,
          },
          restrictedSessionKeys: ["agent:reviewer"],
        },
        on,
        registerService,
        registerGatewayMethod,
      }),
    );

    expect(on.mock.calls.map((call) => call[0])).toEqual([
      "inbound_claim",
      "before_dispatch",
      "before_tool_call",
      "message_sending",
    ]);
    expect(on.mock.calls.map((call) => call[2])).toEqual([
      { priority: 1000 },
      { priority: 1000 },
      { priority: 1000 },
      { priority: 1000 },
    ]);
    expect(registerService).not.toHaveBeenCalled();
    expect(registerGatewayMethod.mock.calls.map(([name]) => name)).toEqual([
      "deliberation.status",
      "deliberation.health",
      "deliberation.history.read",
    ]);
    expect(registerGatewayMethod.mock.calls.map((call) => call[2])).toEqual([
      { scope: "operator.read" },
      { scope: "operator.read" },
      { scope: "operator.read" },
    ]);
  });

  it("reads configured history through the exact account capability", async () => {
    const runtime = createPluginRuntimeMock();
    const read = vi.fn(async () => [
      {
        id: "1",
        content: "history",
        timestamp: "2026-08-07T12:00:01Z",
        author: { id: "user-1" },
      },
    ]);
    runtime.channel.runtimeContexts.register({
      channelId: "discord",
      accountId: "acct-1",
      capability: "history.read",
      context: { read },
    });
    const gatewayMethods = new Map<string, GatewayHandler>();
    plugin.register(
      createTestPluginApi({
        config: {},
        runtime,
        pluginConfig: {
          enabled: true,
          failClosed: true,
          sources: [{ channel: "discord", accountId: "acct-1", target: "source-1" }],
          processingSource: { channel: "discord", accountId: "acct-1", target: "process-1" },
          km: {
            endpoint: "https://km.invalid",
            credential: { source: "env", provider: "default", id: "KM_TOKEN" },
            requestTimeoutMs: 1000,
          },
          restrictedSessionKeys: ["agent:reviewer"],
        },
        registerGatewayMethod: (method, handler) => gatewayMethods.set(method, handler),
      }),
    );
    const respond = vi.fn();

    await gatewayMethods.get("deliberation.history.read")?.({
      params: {
        schemaVersion: 1,
        sourceTarget: "v1:discord:acct-1:source-1",
        before: "2",
        limit: 20,
      },
      respond,
    } as never);

    expect(read).toHaveBeenCalledWith({ target: "source-1", limit: 20, before: "2" });
    expect(respond).toHaveBeenCalledWith(
      true,
      expect.objectContaining({
        schemaVersion: 1,
        provenance: { provider: "discord", account: "acct-1", channel: "source-1" },
      }),
    );
  });

  it("redacts unavailable capability failures at the operator gateway boundary", async () => {
    const gatewayMethods = new Map<string, GatewayHandler>();
    plugin.register(
      createTestPluginApi({
        config: {},
        runtime: createPluginRuntimeMock(),
        pluginConfig: {
          enabled: true,
          failClosed: true,
          sources: [{ channel: "discord", accountId: "acct-1", target: "source-1" }],
          processingSource: { channel: "discord", accountId: "acct-1", target: "process-1" },
          km: {
            endpoint: "https://km.invalid",
            credential: { source: "env", provider: "default", id: "KM_TOKEN" },
            requestTimeoutMs: 1000,
          },
          restrictedSessionKeys: ["agent:reviewer"],
        },
        registerGatewayMethod: (method, handler) => gatewayMethods.set(method, handler),
      }),
    );
    const respond = vi.fn();

    await gatewayMethods.get("deliberation.history.read")?.({
      params: {
        schemaVersion: 1,
        sourceTarget: "v1:discord:acct-1:source-1",
        before: "2",
        limit: 20,
      },
      respond,
    } as never);

    expect(respond).toHaveBeenCalledWith(false, undefined, {
      code: "SOURCE_HISTORY_UNAVAILABLE",
      message: "source history read failed",
    });
  });
});
