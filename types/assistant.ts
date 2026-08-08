// ============================================================================
// Portfolio Intelligence Engine — shared types
// ----------------------------------------------------------------------------
// Single contract shared by every layer (Knowledge, Search, Conversation, UI).
// The UI layer only ever talks to an `AssistantAdapter`, so the local
// search-based engine can later be swapped for an LLM-backed adapter without
// touching AssistantPanel or any other UI component.
// ============================================================================

export type KnowledgeEntryType =
  | "profile"
  | "about"
  | "project"
  | "skillCategory"
  | "experience"
  | "education"
  | "certification"
  | "hackathon"
  | "contact"
  | "social"
  | "resume";

export interface KnowledgeEntry {
  id: string;
  type: KnowledgeEntryType;
  title: string;
  /** Plain-text fallback summary, also used for lightweight substring search. */
  summary: string;
  /** Normalized (lowercase) terms this entry should match against. */
  keywords: string[];
  /** Raw structured data the response generator formats into prose. */
  data: Record<string, unknown>;
}

export interface SearchMatch {
  entry: KnowledgeEntry;
  score: number;
  matchedKeywords: string[];
}

export interface SearchResult {
  query: string;
  tokens: string[];
  matches: SearchMatch[];
}

export type ConfidenceLevel = "high" | "medium" | "low" | "none";

export interface ConfidenceResult {
  level: ConfidenceLevel;
  topMatch: SearchMatch | null;
  relatedMatches: SearchMatch[];
  /** True when the top two matches are close enough that intent is unclear. */
  isAmbiguous: boolean;
}

export interface AssistantResponse {
  text: string;
  suggestions: string[];
  confidence: ConfidenceLevel;
  matchedEntryIds: string[];
  matchedEntryType: KnowledgeEntryType | null;
}

export interface ConversationContext {
  visitorName: string | null;
  topicsAsked: KnowledgeEntryType[];
  projectsOpened: string[];
  resumeDownloaded: boolean;
  sectionsVisited: string[];
  lastEntryType: KnowledgeEntryType | null;
  history: { role: "user" | "assistant"; text: string }[];
}

/**
 * Any assistant "brain" — the local free search engine today, potentially an
 * LLM-backed engine tomorrow — implements this interface. Swapping which
 * adapter is active (see `lib/ai/conversation-engine.ts`) never requires a
 * UI change.
 */
export interface AssistantAdapter {
  respond(
    query: string,
    context: ConversationContext
  ): Promise<AssistantResponse> | AssistantResponse;
}

// ---- UI-facing chat message shape ----
export interface ChatMessage {
  id: number;
  sender: "assistant" | "user";
  text: string;
  suggestions?: string[];
}

export interface QuickAction {
  id: string;
  title: string;
  icon: string;
  section: string;
}
