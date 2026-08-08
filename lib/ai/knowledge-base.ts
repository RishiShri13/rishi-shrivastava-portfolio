// ============================================================================
// Knowledge Layer — knowledge base
// Builds a structured, searchable KnowledgeEntry[] from the site's existing
// data files. This is the single source of truth for the assistant — nothing
// here is a hardcoded response; every entry is derived from data/*.ts so the
// assistant automatically stays in sync whenever those files change.
// ============================================================================

import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { techStack } from "@/data/techStack";
import { hackathons } from "@/data/hackathons";
import type { KnowledgeEntry, KnowledgeEntryType } from "@/types/assistant";

function buildProfileEntries(): KnowledgeEntry[] {
  const entries: KnowledgeEntry[] = [];

  entries.push({
    id: "profile-main",
    type: "profile",
    title: portfolio.name.full,
    summary: portfolio.heroDescription,
    keywords: ["who", "profile", "bio", "background", "rishi", "introduction", "yourself", "meet"],
    data: {
      ...portfolio.name,
      tagline: portfolio.tagline,
      heroTag: portfolio.heroTag,
      description: portfolio.heroDescription,
    },
  });

  entries.push({
    id: "about-detail",
    type: "about",
    title: portfolio.about.heading,
    summary: portfolio.about.paragraphs.join(" "),
    keywords: ["story", "journey", "passion", "goal", "stats", "cgpa", "dsa", "mission", "hobbies"],
    data: {
      heading: portfolio.about.heading,
      paragraphs: portfolio.about.paragraphs,
      stats: portfolio.about.stats,
    },
  });

  portfolio.education.forEach((ed, i) => {
    entries.push({
      id: `education-${i}`,
      type: "education",
      title: ed.degree,
      summary: `${ed.degree} at ${ed.school} (${ed.period}). ${ed.detail}.`,
      keywords: ["education", "degree", "college", "school", "study", "cgpa", "university", ...ed.school.toLowerCase().split(/\s+/)],
      data: ed,
    });
  });

  portfolio.experience.forEach((exp, i) => {
    entries.push({
      id: `experience-${i}`,
      type: "experience",
      title: exp.title,
      summary: `${exp.title} at ${exp.org} (${exp.period}). ${exp.description}`,
      keywords: ["experience", "internship", "work", "job", "upskilling", ...exp.org.toLowerCase().split(/\s+/)],
      data: exp,
    });
  });

  portfolio.certifications.forEach((c, i) => {
    entries.push({
      id: `certification-${i}`,
      type: "certification",
      title: `Certification ${i + 1}`,
      summary: c,
      keywords: ["certification", "certificate", "leetcode", "coding club", "achievement"],
      data: { text: c },
    });
  });

  entries.push({
    id: "contact-main",
    type: "contact",
    title: "Contact Information",
    summary: `You can reach Rishi at ${portfolio.contact.email} or ${portfolio.contact.phone}, based in ${portfolio.contact.location}.`,
    keywords: ["contact", "email", "phone", "reach", "hire", "location", "based"],
    data: portfolio.contact,
  });

  entries.push({
    id: "social-main",
    type: "social",
    title: "Social & Professional Links",
    summary: `GitHub: ${portfolio.social.github}. LinkedIn: ${portfolio.social.linkedin}. LeetCode: ${portfolio.social.leetcode}.`,
    keywords: ["github", "linkedin", "leetcode", "social", "profile", "links", "code"],
    data: portfolio.social,
  });

  entries.push({
    id: "resume-main",
    type: "resume",
    title: "Resume",
    summary: "Rishi's resume is available for download as a PDF.",
    keywords: ["resume", "cv", "download"],
    data: { url: portfolio.resumeUrl },
  });

  return entries;
}

function buildProjectEntries(): KnowledgeEntry[] {
  return projects.map((p) => ({
    id: `project-${p.id}`,
    type: "project" as const,
    title: p.name,
    summary: p.description,
    keywords: [p.name.toLowerCase(), ...p.stack.map((s) => s.toLowerCase()), "project", "built", "made"],
    data: p,
  }));
}

function buildSkillEntries(): KnowledgeEntry[] {
  return techStack.map((s) => ({
    id: `skill-${s.id}`,
    type: "skillCategory" as const,
    title: s.title,
    summary: s.description,
    keywords: [s.title.toLowerCase(), ...s.tags.map((t) => t.toLowerCase()), "skill", "skills", "tech stack"],
    data: s,
  }));
}

function buildHackathonEntries(): KnowledgeEntry[] {
  return hackathons.map((h) => ({
    id: `hackathon-${h.id}`,
    type: "hackathon" as const,
    title: h.name,
    summary: h.description,
    keywords: [h.name.toLowerCase(), h.org.toLowerCase(), "hackathon", "competition", h.status.toLowerCase()],
    data: h,
  }));
}

export const knowledgeBase: KnowledgeEntry[] = [
  ...buildProfileEntries(),
  ...buildProjectEntries(),
  ...buildSkillEntries(),
  ...buildHackathonEntries(),
];

export function getEntriesByType(type: KnowledgeEntryType): KnowledgeEntry[] {
  return knowledgeBase.filter((entry) => entry.type === type);
}

export function getEntryById(id: string): KnowledgeEntry | undefined {
  return knowledgeBase.find((entry) => entry.id === id);
}
