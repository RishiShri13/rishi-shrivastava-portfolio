// ============================================================================
// Search Layer — fuzzy search
// Damerau-Levenshtein edit distance (insertions, deletions, substitutions,
// and adjacent transpositions) so common typos like "pyhton", "reactj", or
// "machien learning" still resolve to the right knowledge base entry.
// ============================================================================

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  const al = a.length;
  const bl = b.length;
  if (!al) return bl;
  if (!bl) return al;

  const d: number[][] = Array.from({ length: al + 1 }, () => new Array<number>(bl + 1).fill(0));
  for (let i = 0; i <= al; i++) d[i][0] = i;
  for (let j = 0; j <= bl; j++) d[0][j] = j;

  for (let i = 1; i <= al; i++) {
    for (let j = 1; j <= bl; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(
        d[i - 1][j] + 1, // deletion
        d[i][j - 1] + 1, // insertion
        d[i - 1][j - 1] + cost // substitution
      );
      // Adjacent transposition, e.g. "pyhton" -> "python"
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[al][bl];
}

/** Similarity in [0,1] — 1 means identical, 0 means completely different. */
export function similarity(a: string, b: string): number {
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - levenshtein(a, b) / maxLen;
}

export const FUZZY_THRESHOLD = 0.72;

export function fuzzyMatch(token: string, candidate: string): boolean {
  if (token.length < 3 || candidate.length < 3) return token === candidate;
  return similarity(token, candidate) >= FUZZY_THRESHOLD;
}

/** Highest similarity between a token and any candidate string. */
export function bestFuzzyScore(token: string, candidates: string[]): number {
  let best = 0;
  for (const candidate of candidates) {
    if (token === candidate) return 1;
    const score = similarity(token, candidate);
    if (score > best) best = score;
  }
  return best;
}
