import type { ChannelRuntimeSurface } from "openclaw/plugin-sdk/channel-contract";
import {
  registerChannelHistoryRuntime,
  type ChannelHistoryMessage,
} from "openclaw/plugin-sdk/channel-history-runtime";
import type { OpenClawConfig } from "openclaw/plugin-sdk/config-contracts";
import { readMessagesDiscord } from "../send.messages.js";

export function registerDiscordHistoryRuntime(params: {
  channelRuntime?: ChannelRuntimeSurface;
  accountId: string;
  token: string;
  cfg: OpenClawConfig;
  abortSignal?: AbortSignal;
}): { dispose: () => void } | null {
  if (!params.channelRuntime) {
    return null;
  }
  return registerChannelHistoryRuntime({
    channelRuntime: params.channelRuntime,
    channelId: "discord",
    accountId: params.accountId,
    abortSignal: params.abortSignal,
    read: async ({ target, limit, before, after }) => {
      const messages = await readMessagesDiscord(
        target,
        { limit, ...(before ? { before } : {}), ...(after ? { after } : {}) },
        {
          cfg: params.cfg,
          accountId: params.accountId,
          token: params.token,
          signal: params.abortSignal,
        },
      );
      return messages.map(
        (message): ChannelHistoryMessage => ({
          id: message.id,
          content: message.content,
          timestamp: message.timestamp,
          author: {
            id: message.author.id,
            ...(message.author.bot === undefined ? {} : { bot: message.author.bot }),
          },
        }),
      );
    },
  });
}
