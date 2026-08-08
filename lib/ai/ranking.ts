// ============================================================================
// Search Layer — ranking
// Scores every knowledge base entry against the query's tokens and returns
// them best-match-first. Exact keyword hits score highest, then title
// substrings, then fuzzy (typo-tolerant) keyword matches, then loose summary
// substrings.
// ============================================================================

import type { KnowledgeEntry, SearchMatch } from "@/types/assistant";
import { bestFuzzyScore, FUZZY_THRESHOLD } from "./fuzzy-search";

const WEIGHTS = {
  exactKeyword: 5,
  titleSubstring: 4,
  fuzzyKeyword: 2.5,
  summarySubstring: 1.5,
};

export function scoreEntry(tokens: string[], entry: KnowledgeEntry): SearchMatch {
  let score = 0;
  const matchedKeywords = new Set<string>();
  const titleLower = entry.title.toLowerCase();
  const summaryLower = entry.summary.toLowerCase();

  for (const token of tokens) {
    if (entry.keywords.includes(token)) {
      score += WEIGHTS.exactKeyword;
      matchedKeywords.add(token);
      continue;
    }

    if (titleLower.includes(token)) {
      score += WEIGHTS.titleSubstring;
      matchedKeywords.add(token);
      continue;
    }

    const fuzzy = bestFuzzyScore(token, entry.keywords);
    if (fuzzy >= FUZZY_THRESHOLD) {
      score += WEIGHTS.fuzzyKeyword * fuzzy;
      matchedKeywords.add(token);
      continue;
    }

    if (summaryLower.includes(token)) {
      score += WEIGHTS.summarySubstring;
      matchedKeywords.add(token);
    }
  }

  return { entry, score, matchedKeywords: Array.from(matchedKeywords) };
}

export function rankEntries(tokens: string[], entries: KnowledgeEntry[]): SearchMatch[] {
  return entries
    .map((entry) => scoreEntry(tokens, entry))
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score);
}
