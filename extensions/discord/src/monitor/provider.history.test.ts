import {
  CHANNEL_HISTORY_RUNTIME_CAPABILITY,
  readChannelHistory,
} from "openclaw/plugin-sdk/channel-history-runtime";
import { createPluginRuntimeMock } from "openclaw/plugin-sdk/channel-test-helpers";
import { describe, expect, it, vi } from "vitest";
import { registerDiscordHistoryRuntime } from "./provider.history.js";

const { readMessagesDiscord } = vi.hoisted(() => ({
  readMessagesDiscord: vi.fn(async () => [
    {
      id: "1",
      content: "history",
      timestamp: "2026-08-07T12:00:01Z",
      author: { id: "user-1", bot: false, username: "private" },
      attachments: [{ id: "attachment-1" }],
    },
  ]),
}));

vi.mock("../send.messages.js", () => ({ readMessagesDiscord }));

describe("Discord history runtime", () => {
  it("binds exact account credentials and projects transport-neutral messages", async () => {
    const channelRuntime = createPluginRuntimeMock().channel;
    const abortController = new AbortController();
    registerDiscordHistoryRuntime({
      channelRuntime,
      accountId: "acct-a",
      token: "token-a",
      cfg: { marker: "a" } as never,
    });
    registerDiscordHistoryRuntime({
      channelRuntime,
      accountId: "acct-b",
      token: "token-b",
      cfg: { marker: "b" } as never,
      abortSignal: abortController.signal,
    });

    const result = await readChannelHistory({
      channelRuntime,
      channelId: "discord",
      accountId: "acct-b",
      query: { target: "channel-1", limit: 20, before: "cursor" },
    });

    expect(readMessagesDiscord).toHaveBeenCalledWith(
      "channel-1",
      { limit: 20, before: "cursor" },
      expect.objectContaining({
        cfg: { marker: "b" },
        accountId: "acct-b",
        token: "token-b",
        signal: abortController.signal,
      }),
    );
    expect(result).toEqual([
      {
        id: "1",
        content: "history",
        timestamp: "2026-08-07T12:00:01Z",
        author: { id: "user-1", bot: false },
      },
    ]);
  });

  it("prevents a replaced account reader from reaching Discord REST", async () => {
    const channelRuntime = createPluginRuntimeMock().channel;
    registerDiscordHistoryRuntime({
      channelRuntime,
      accountId: "acct-a",
      token: "old-token",
      cfg: {},
    });
    const stale = channelRuntime.runtimeContexts.get<{
      read: (query: unknown) => Promise<unknown>;
    }>({
      channelId: "discord",
      accountId: "acct-a",
      capability: CHANNEL_HISTORY_RUNTIME_CAPABILITY,
    });
    registerDiscordHistoryRuntime({
      channelRuntime,
      accountId: "acct-a",
      token: "new-token",
      cfg: {},
    });
    readMessagesDiscord.mockClear();

    await expect(stale?.read({ target: "channel-1", limit: 20, before: "cursor" })).rejects.toThrow(
      "channel history is unavailable",
    );
    expect(readMessagesDiscord).not.toHaveBeenCalled();
  });
});
