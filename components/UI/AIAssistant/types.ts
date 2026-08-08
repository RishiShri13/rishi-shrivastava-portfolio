// Re-exports the shared assistant types from the single source of truth in
// `types/assistant.ts`, so existing `from "./types"` imports across this
// folder keep working unchanged.
export type { ChatMessage, QuickAction } from "@/types/assistant";
