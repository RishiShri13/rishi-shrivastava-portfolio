// ============================================================================
// Search Layer — synonyms
// Groups of interchangeable terms/abbreviations. Any token found in a group
// expands to every word across that whole group, so "AI" and "Artificial
// Intelligence" (or "JS" and "JavaScript") search the same territory.
// ============================================================================

export const SYNONYM_GROUPS: string[][] = [
  ["ai", "artificial intelligence"],
  ["ml", "machine learning"],
  ["dl", "deep learning"],
  ["js", "javascript"],
  ["ts", "typescript"],
  ["reactjs", "react", "react.js"],
  ["nextjs", "next", "next.js"],
  ["llm", "llms", "large language model", "language model"],
  ["nlp", "natural language processing"],
  ["rag", "retrieval augmented generation"],
  ["mcp", "model context protocol"],
  ["cgpa", "gpa", "grade"],
  ["internship", "experience", "job", "work"],
  ["hackathon", "hackathons", "competition", "competitions"],
  ["resume", "cv"],
  ["contact", "email", "reach", "hire"],
  ["github", "repo", "repository", "code"],
  ["skills", "skill", "tech stack", "technologies", "stack", "tools"],
  ["education", "degree", "college", "university", "school"],
  ["who", "yourself", "background", "bio", "introduction"],
  ["quantedge", "trading bot", "crypto bot", "trading platform"],
];

const expansionMap = new Map<string, Set<string>>();

for (const group of SYNONYM_GROUPS) {
  const words = new Set<string>();
  group.forEach((phrase) => phrase.split(/\s+/).forEach((w) => words.add(w)));
  group.forEach((phrase) =>
    phrase.split(/\s+/).forEach((w) => {
      const existing = expansionMap.get(w) ?? new Set<string>();
      words.forEach((x) => existing.add(x));
      expansionMap.set(w, existing);
    })
  );
}

/** Given already-tokenized query terms, return the original terms plus every synonym. */
export function expandTokens(tokens: string[]): string[] {
  const out = new Set<string>(tokens);
  tokens.forEach((t) => {
    const group = expansionMap.get(t);
    if (group) group.forEach((g) => out.add(g));
  });
  return Array.from(out);
}
