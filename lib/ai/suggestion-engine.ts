// ============================================================================
// Conversation Layer — suggestion engine
// Proposes 2-4 natural follow-up questions based on the type of knowledge
// entry the assistant just answered from, so the chat keeps flowing like a
// real conversation instead of dead-ending after one answer.
// ============================================================================

import type { KnowledgeEntryType } from "@/types/assistant";

const SUGGESTIONS_BY_TYPE: Partial<Record<KnowledgeEntryType, string[]>> = {
  project: ["What tech stack does he use?", "Any hackathons?", "How do I contact him?"],
  skillCategory: ["Tell me about a project", "What's his experience?", "Can I see his resume?"],
  experience: ["What are his skills?", "Tell me about his education", "Show me his projects"],
  education: ["What's his experience?", "Show me his projects", "What are his skills?"],
  certification: ["What are his skills?", "Tell me about his education"],
  hackathon: ["Tell me about a project", "What are his skills?", "How do I contact him?"],
  contact: ["Show me his projects", "Can I see his resume?", "What are his skills?"],
  social: ["How do I contact him?", "Tell me about a project"],
  resume: ["Tell me about his experience", "Show me his projects"],
  profile: ["Show me his projects", "What are his skills?", "How do I contact him?"],
  about: ["Show me his projects", "What are his skills?", "Tell me about his education"],
};

const FALLBACK_SUGGESTIONS = [
  "Tell me about Rishi",
  "Show me his projects",
  "What are his skills?",
  "How do I contact him?",
];

export function getSuggestions(entryType: KnowledgeEntryType | null): string[] {
  if (!entryType) return FALLBACK_SUGGESTIONS;
  return SUGGESTIONS_BY_TYPE[entryType] ?? FALLBACK_SUGGESTIONS;
}
