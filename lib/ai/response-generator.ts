// ============================================================================
// Conversation Layer — response generator
// Formats matched knowledge entries into natural, ChatGPT-style prose
// (light markdown: **bold**, `code`, [links](url), "- " lists). Nothing here
// is a canned per-question answer — every sentence is assembled from the
// entry's structured `data`, so it stays correct as data/*.ts changes.
// ============================================================================

import type { ConfidenceResult, KnowledgeEntry } from "@/types/assistant";

function formatProject(entry: KnowledgeEntry): string {
  const d = entry.data as { name: string; description: string; stack: string[]; githubUrl: string; liveUrl?: string };
  const link = d.liveUrl ? `[Live demo](${d.liveUrl})` : `[View on GitHub](${d.githubUrl})`;
  return `**${d.name}** — ${d.description}\n\nBuilt with: ${d.stack.join(", ")}.\n\n${link}`;
}

function formatSkillCategory(entry: KnowledgeEntry): string {
  const d = entry.data as { title: string; description: string; tags: string[] };
  return `**${d.title}** — ${d.description}\n\n${d.tags.map((t) => `\`${t}\``).join(" ")}`;
}

function formatHackathon(entry: KnowledgeEntry): string {
  const d = entry.data as { name: string; org: string; status: string; description: string };
  return `**${d.name}** (${d.status}) — ${d.org}\n\n${d.description}`;
}

function formatExperience(entry: KnowledgeEntry): string {
  const d = entry.data as { title: string; org: string; period: string; description: string };
  return `**${d.title}** at ${d.org} (${d.period})\n\n${d.description}`;
}

function formatEducation(entry: KnowledgeEntry): string {
  const d = entry.data as { degree: string; school: string; period: string; detail: string };
  return `**${d.degree}**\n${d.school} · ${d.period}\n${d.detail}`;
}

function formatCertification(entry: KnowledgeEntry): string {
  const d = entry.data as { text: string };
  return d.text.trim();
}

function formatContact(entry: KnowledgeEntry): string {
  const d = entry.data as { email: string; phone: string; location: string };
  return `You can reach Rishi at **${d.email}** or **${d.phone}**. He's based in ${d.location} and open to opportunities.`;
}

function formatSocial(entry: KnowledgeEntry): string {
  const d = entry.data as { github: string; linkedin: string; leetcode: string };
  return `Here's where to find Rishi online:\n\n- [GitHub](${d.github})\n- [LinkedIn](${d.linkedin})\n- [LeetCode](${d.leetcode})`;
}

function formatResume(entry: KnowledgeEntry): string {
  const d = entry.data as { url: string };
  return `Rishi's resume is available as a PDF — [download it here](${d.url}).`;
}

function formatDefault(entry: KnowledgeEntry): string {
  return entry.summary;
}

const FORMATTERS: Partial<Record<KnowledgeEntry["type"], (entry: KnowledgeEntry) => string>> = {
  project: formatProject,
  skillCategory: formatSkillCategory,
  hackathon: formatHackathon,
  experience: formatExperience,
  education: formatEducation,
  certification: formatCertification,
  contact: formatContact,
  social: formatSocial,
  resume: formatResume,
};

function formatEntry(entry: KnowledgeEntry): string {
  const formatter = FORMATTERS[entry.type] ?? formatDefault;
  return formatter(entry);
}

/** Entry types where a broad query ("show me your projects") should list everything, not just the top hit. */
const LIST_TRIGGER_TYPES = new Set<KnowledgeEntry["type"]>(["project", "skillCategory", "hackathon"]);
const LIST_INTENT_PATTERN = /\b(all|every|list|projects|skills|hackathons)\b/;

export interface GeneratedResponse {
  text: string;
  matchedEntryIds: string[];
}

export function generateResponse(confidence: ConfidenceResult, query: string): GeneratedResponse {
  if (!confidence.topMatch) {
    return {
      text:
        "I don't have anything on that in Rishi's portfolio yet — but I can tell you about his projects, skills, experience, education, hackathons, or how to get in touch. What would you like to know?",
      matchedEntryIds: [],
    };
  }

  const { topMatch, relatedMatches, level } = confidence;
  const sameTypeMatches = [topMatch, ...relatedMatches].filter(
    (m) => m.entry.type === topMatch.entry.type && m.score >= 2
  );

  const wantsList = LIST_INTENT_PATTERN.test(query.toLowerCase());

  if (LIST_TRIGGER_TYPES.has(topMatch.entry.type) && wantsList && sameTypeMatches.length > 1) {
    const items = sameTypeMatches.map((m) => `- ${formatEntry(m.entry)}`).join("\n\n");
    return {
      text: `Here's what I've got:\n\n${items}`,
      matchedEntryIds: sameTypeMatches.map((m) => m.entry.id),
    };
  }

  let text = formatEntry(topMatch.entry);
  if (level === "low") {
    text = `I'm not fully sure, but this seems related:\n\n${text}`;
  }

  return { text, matchedEntryIds: [topMatch.entry.id] };
}
