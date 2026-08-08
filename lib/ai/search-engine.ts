// ============================================================================
// Search Layer — search engine
// Combines tokenizer + synonyms + ranking into a single entry point that
// takes raw query text and returns ranked matches against the knowledge base.
// ============================================================================

import { knowledgeBase } from "./knowledge-base";
import { tokenize } from "./tokenizer";
import { expandTokens } from "./synonyms";
import { rankEntries } from "./ranking";
import type { SearchResult } from "@/types/assistant";

export function search(query: string): SearchResult {
  const baseTokens = tokenize(query);
  const tokens = expandTokens(baseTokens);
  const matches = rankEntries(tokens, knowledgeBase);

  return { query, tokens, matches };
}
