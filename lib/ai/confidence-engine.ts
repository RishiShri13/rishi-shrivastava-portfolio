// ============================================================================
// Conversation Layer — confidence engine
// Turns raw ranked search matches into a confidence judgment: how sure is
// the assistant, and is the top result ambiguous against the runner-up?
// This is what lets the assistant say "I'm not fully sure, but..." instead
// of confidently asserting a weak match.
// ============================================================================

import type { ConfidenceResult, SearchResult } from "@/types/assistant";

const HIGH_THRESHOLD = 6;
const MEDIUM_THRESHOLD = 2.5;

export function assessConfidence(result: SearchResult): ConfidenceResult {
  const { matches } = result;

  if (matches.length === 0) {
    return { level: "none", topMatch: null, relatedMatches: [], isAmbiguous: false };
  }

  const [top, second] = matches;
  const gap = second ? top.score - second.score : top.score;
  const isAmbiguous = Boolean(second) && gap < top.score * 0.25 && (second?.score ?? 0) >= MEDIUM_THRESHOLD;

  let level: ConfidenceResult["level"];
  if (top.score >= HIGH_THRESHOLD) level = "high";
  else if (top.score >= MEDIUM_THRESHOLD) level = "medium";
  else level = "low";

  return {
    level,
    topMatch: top,
    relatedMatches: matches.slice(1, 4),
    isAmbiguous,
  };
}
