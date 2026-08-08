// ============================================================================
// Conversation Layer — conversation engine (orchestrator)
// Wires Search + Confidence + Response + Suggestion into one local, 100%-free
// AssistantAdapter. The UI layer only ever imports `askAssistant` from this
// file — never the individual engines — so the active adapter can later be
// swapped for an LLM-backed one (see the comment on `activeAdapter` below)
// without changing AssistantPanel or any other component.
// ============================================================================

import { search } from "./search-engine";
import { assessConfidence } from "./confidence-engine";
import { generateResponse } from "./response-generator";
import { getSuggestions } from "./suggestion-engine";
import type { AssistantAdapter, AssistantResponse, ConversationContext } from "@/types/assistant";

const GREETING_PATTERN = /^(hi|hey|hello|yo|sup|good\s?(morning|evening|afternoon))\b/i;

function isGreeting(query: string): boolean {
  return GREETING_PATTERN.test(query.trim());
}

/**
 * The local, free "brain" of the assistant — pure knowledge-base search, no
 * external API calls, no cost. Implements `AssistantAdapter`, the only
 * contract the UI depends on.
 */
export const localAdapter: AssistantAdapter = {
  respond(query, context): AssistantResponse {
    if (isGreeting(query)) {
      const name = context.visitorName ? `, ${context.visitorName}` : "";
      return {
        text: `Hey there${name}! I'm Rishi's AI assistant — ask me about his projects, skills, experience, hackathons, or how to reach him.`,
        suggestions: getSuggestions(null),
        confidence: "high",
        matchedEntryIds: [],
        matchedEntryType: null,
      };
    }

    const result = search(query);
    const confidence = assessConfidence(result);
    const { text, matchedEntryIds } = generateResponse(confidence, query);
    const matchedEntryType = confidence.topMatch?.entry.type ?? null;

    return {
      text,
      suggestions: getSuggestions(matchedEntryType),
      confidence: confidence.level,
      matchedEntryIds,
      matchedEntryType,
    };
  },
};

/**
 * Active adapter used by the UI. To add a paid/LLM-backed adapter later,
 * implement `AssistantAdapter` elsewhere and point this export at it —
 * `askAssistant` and every UI component that calls it stay unchanged.
 */
export const activeAdapter: AssistantAdapter = localAdapter;

export async function askAssistant(
  query: string,
  context: ConversationContext
): Promise<AssistantResponse> {
  return activeAdapter.respond(query, context);
}
