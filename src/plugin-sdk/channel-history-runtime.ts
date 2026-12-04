/** Account-scoped, transport-neutral channel history capability. */
export {
  CHANNEL_HISTORY_RUNTIME_CAPABILITY,
  readChannelHistory,
  registerChannelHistoryRuntime,
} from "../infra/channel-history-runtime.js";
export type {
  ChannelHistoryMessage,
  ChannelHistoryQuery,
  ChannelHistoryReader,
} from "../infra/channel-history-runtime.js";
