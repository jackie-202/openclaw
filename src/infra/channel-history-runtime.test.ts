import { describe, expect, it, vi } from "vitest";
import { createDeferred } from "../../test/helpers/promise.js";
import { createRuntimeChannel } from "../plugins/runtime/runtime-channel.js";
import {
  CHANNEL_HISTORY_RUNTIME_CAPABILITY,
  readChannelHistory,
  registerChannelHistoryRuntime,
  type ChannelHistoryQuery,
  type ChannelHistoryReader,
} from "./channel-history-runtime.js";

const query = { target: "channel-1", limit: 20, before: "cursor" };

describe("channel history runtime", () => {
  it("resolves the exact account and rejects missing or malformed capabilities", async () => {
    const channelRuntime = createRuntimeChannel();
    const readA = vi.fn(async () => []);
    const readB = vi.fn(async () => []);
    registerChannelHistoryRuntime({
      channelRuntime,
      channelId: "discord",
      accountId: "acct-a",
      read: readA,
    });
    registerChannelHistoryRuntime({
      channelRuntime,
      channelId: "discord",
      accountId: "acct-b",
      read: readB,
    });

    await readChannelHistory({ channelRuntime, channelId: "discord", accountId: "acct-b", query });

    expect(readA).not.toHaveBeenCalled();
    expect(readB).toHaveBeenCalledOnce();
    expect(readB).toHaveBeenCalledWith(query);
    await expect(
      readChannelHistory({ channelRuntime, channelId: "discord", accountId: "missing", query }),
    ).rejects.toThrow("channel history is unavailable");
    await expect(
      readChannelHistory({
        channelRuntime,
        channelId: "discord",
        accountId: "acct-b",
        query: { ...query, target: "x".repeat(513) },
      }),
    ).rejects.toThrow("channel history query is invalid");
    await expect(
      readChannelHistory({
        channelRuntime,
        channelId: "discord",
        accountId: "acct-b",
        query: {
          target: "channel-1",
          limit: 20,
          before: "2",
          after: "1",
        } as unknown as ChannelHistoryQuery,
      }),
    ).rejects.toThrow("channel history query is invalid");

    channelRuntime.runtimeContexts.register({
      channelId: "discord",
      accountId: "malformed",
      capability: CHANNEL_HISTORY_RUNTIME_CAPABILITY,
      context: { read: readA, token: "must-not-be-exposed" },
    });
    await expect(
      readChannelHistory({ channelRuntime, channelId: "discord", accountId: "malformed", query }),
    ).rejects.toThrow("channel history is unavailable");
  });

  it("revokes retained readers after disposal, abort, or replacement", async () => {
    const channelRuntime = createRuntimeChannel();
    const read = vi.fn(async () => []);
    const abortController = new AbortController();
    const lease = registerChannelHistoryRuntime({
      channelRuntime,
      channelId: "discord",
      accountId: "disposed",
      read,
    });
    registerChannelHistoryRuntime({
      channelRuntime,
      channelId: "discord",
      accountId: "aborted",
      read,
      abortSignal: abortController.signal,
    });
    registerChannelHistoryRuntime({
      channelRuntime,
      channelId: "discord",
      accountId: "replaced",
      read,
    });
    const disposed = channelRuntime.runtimeContexts.get<{ read: ChannelHistoryReader }>({
      channelId: "discord",
      accountId: "disposed",
      capability: CHANNEL_HISTORY_RUNTIME_CAPABILITY,
    });
    const aborted = channelRuntime.runtimeContexts.get<{ read: ChannelHistoryReader }>({
      channelId: "discord",
      accountId: "aborted",
      capability: CHANNEL_HISTORY_RUNTIME_CAPABILITY,
    });
    const replaced = channelRuntime.runtimeContexts.get<{ read: ChannelHistoryReader }>({
      channelId: "discord",
      accountId: "replaced",
      capability: CHANNEL_HISTORY_RUNTIME_CAPABILITY,
    });

    lease.dispose();
    abortController.abort();
    registerChannelHistoryRuntime({
      channelRuntime,
      channelId: "discord",
      accountId: "replaced",
      read,
    });

    await expect(disposed?.read(query)).rejects.toThrow("channel history is unavailable");
    await expect(aborted?.read(query)).rejects.toThrow("channel history is unavailable");
    await expect(replaced?.read(query)).rejects.toThrow("channel history is unavailable");
    expect(read).not.toHaveBeenCalled();
  });

  it("does not release a result when lifecycle authority closes during the read", async () => {
    const channelRuntime = createRuntimeChannel();
    const entered = createDeferred();
    const release = createDeferred<[]>();
    const lease = registerChannelHistoryRuntime({
      channelRuntime,
      channelId: "discord",
      accountId: "acct-a",
      read: async () => {
        entered.resolve();
        return await release.promise;
      },
    });
    const pending = readChannelHistory({
      channelRuntime,
      channelId: "discord",
      accountId: "acct-a",
      query,
    });
    await entered.promise;

    lease.dispose();
    release.resolve([]);

    await expect(pending).rejects.toThrow("channel history is unavailable");
  });
});
