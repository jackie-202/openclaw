import type { ChannelRuntimeSurface } from "../channels/plugins/channel-runtime-surface.types.js";

export const CHANNEL_HISTORY_RUNTIME_CAPABILITY = "history.read";
const CHANNEL_HISTORY_STRING_LIMIT = 512;

export type ChannelHistoryQuery = {
  target: string;
  limit: number;
} & ({ before?: string; after?: never } | { after?: string; before?: never });

export type ChannelHistoryMessage = {
  id: string;
  content: string;
  timestamp: string;
  author: {
    id: string;
    bot?: boolean;
  };
};

export type ChannelHistoryReader = (query: ChannelHistoryQuery) => Promise<ChannelHistoryMessage[]>;

type ChannelHistoryContext = {
  read: ChannelHistoryReader;
};

function assertChannelHistoryQuery(query: ChannelHistoryQuery): void {
  const keys = Object.keys(query).toSorted().join(",");
  const expectedKeys = [
    "limit",
    "target",
    ...(query.after === undefined ? [] : ["after"]),
    ...(query.before === undefined ? [] : ["before"]),
  ]
    .toSorted()
    .join(",");
  if (
    keys !== expectedKeys ||
    typeof query.target !== "string" ||
    !query.target ||
    query.target.length > CHANNEL_HISTORY_STRING_LIMIT ||
    !Number.isInteger(query.limit) ||
    query.limit < 1 ||
    query.limit > 100 ||
    (query.before !== undefined && query.after !== undefined) ||
    (query.before !== undefined &&
      (typeof query.before !== "string" ||
        !query.before ||
        query.before.length > CHANNEL_HISTORY_STRING_LIMIT)) ||
    (query.after !== undefined &&
      (typeof query.after !== "string" ||
        !query.after ||
        query.after.length > CHANNEL_HISTORY_STRING_LIMIT))
  ) {
    throw new Error("channel history query is invalid");
  }
}

function readHistoryContext(params: {
  channelRuntime: ChannelRuntimeSurface;
  channelId: string;
  accountId: string;
}): ChannelHistoryContext {
  if (!params.channelId.trim() || !params.accountId.trim()) {
    throw new Error("channel history is unavailable");
  }
  const context = params.channelRuntime.runtimeContexts.get({
    channelId: params.channelId,
    accountId: params.accountId,
    capability: CHANNEL_HISTORY_RUNTIME_CAPABILITY,
  });
  if (
    !context ||
    typeof context !== "object" ||
    Array.isArray(context) ||
    Object.keys(context).join(",") !== "read" ||
    typeof (context as { read?: unknown }).read !== "function"
  ) {
    throw new Error("channel history is unavailable");
  }
  return context as ChannelHistoryContext;
}

/** Registers one lifecycle-bound history reader for an exact channel account. */
export function registerChannelHistoryRuntime(params: {
  channelRuntime: ChannelRuntimeSurface;
  channelId: string;
  accountId: string;
  read: ChannelHistoryReader;
  abortSignal?: AbortSignal;
}): { dispose: () => void } {
  if (!params.channelId.trim() || !params.accountId.trim()) {
    throw new Error("channel history registration requires channelId and accountId");
  }
  let active = true;
  const context: ChannelHistoryContext = {
    read: async (query) => {
      assertChannelHistoryQuery(query);
      const assertActive = () => {
        const current = params.channelRuntime.runtimeContexts.get({
          channelId: params.channelId,
          accountId: params.accountId,
          capability: CHANNEL_HISTORY_RUNTIME_CAPABILITY,
        });
        if (!active || params.abortSignal?.aborted || current !== context) {
          throw new Error("channel history is unavailable");
        }
      };
      assertActive();
      const result = await params.read(query);
      assertActive();
      return result;
    },
  };
  const lease = params.channelRuntime.runtimeContexts.register({
    channelId: params.channelId,
    accountId: params.accountId,
    capability: CHANNEL_HISTORY_RUNTIME_CAPABILITY,
    context,
    abortSignal: params.abortSignal,
  });
  if (params.abortSignal?.aborted) {
    active = false;
  }
  return {
    dispose: () => {
      active = false;
      lease.dispose();
    },
  };
}

/** Reads history through the current exact channel/account capability. */
export async function readChannelHistory(params: {
  channelRuntime: ChannelRuntimeSurface;
  channelId: string;
  accountId: string;
  query: ChannelHistoryQuery;
}): Promise<ChannelHistoryMessage[]> {
  assertChannelHistoryQuery(params.query);
  return await readHistoryContext(params).read(params.query);
}
