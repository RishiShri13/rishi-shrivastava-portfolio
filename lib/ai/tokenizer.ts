// ============================================================================
// Search Layer — tokenizer
// Normalizes free text into a clean list of search tokens: lowercase, strip
// punctuation, drop filler words, and lightly stem plurals/participles so
// "projects" and "project" (or "building" and "build") match the same way.
// ============================================================================

const STOPWORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "do", "does", "did",
  "of", "in", "on", "at", "to", "for", "with", "tell", "me", "your",
  "you", "what", "whats", "how", "can", "please", "i", "my", "and",
  "or", "it", "this", "that", "about",
]);

/** Lowercase, strip punctuation (keeping characters meaningful to tech terms like C++ / C#). */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s+#.]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stem(word: string): string {
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length > 4 && word.endsWith("ed")) return word.slice(0, -2);
  if (word.length > 4 && word.endsWith("es")) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

export interface TokenizeOptions {
  stopwords?: boolean;
  stem?: boolean;
}

export function tokenize(text: string, opts: TokenizeOptions = {}): string[] {
  const { stopwords = true, stem: shouldStem = true } = opts;

  return normalize(text)
    .split(" ")
    .filter(Boolean)
    .filter((word) => (stopwords ? !STOPWORDS.has(word) : true))
    .map((word) => (shouldStem ? stem(word) : word))
    .filter(Boolean);
}
