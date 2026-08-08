"use client";

// ============================================================================
// Conversation Layer — conversation memory
// Structured, versioned memory of the visitor's session: name (if given),
// topics asked about, projects opened, resume downloads, sections visited,
// and recent message history. Persisted to localStorage so it survives a
// page refresh; every read/write is SSR-safe (`window` guarded).
// ============================================================================

import type { ConversationContext, KnowledgeEntryType } from "@/types/assistant";

const STORAGE_KEY = "rishi-portfolio-assistant-memory-v1";
const MAX_HISTORY = 40;

function emptyContext(): ConversationContext {
  return {
    visitorName: null,
    topicsAsked: [],
    projectsOpened: [],
    resumeDownloaded: false,
    sectionsVisited: [],
    lastEntryType: null,
    history: [],
  };
}

export function loadMemory(): ConversationContext {
  if (typeof window === "undefined") return emptyContext();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyContext();
    const parsed = JSON.parse(raw) as Partial<ConversationContext>;
    return { ...emptyContext(), ...parsed };
  } catch {
    return emptyContext();
  }
}

export function saveMemory(context: ConversationContext): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(context));
  } catch {
    // Storage unavailable (private browsing / quota exceeded) — memory just
    // won't persist across refresh; the session itself keeps working.
  }
}

export function recordMessage(
  context: ConversationContext,
  role: "user" | "assistant",
  text: string
): ConversationContext {
  const history = [...context.history, { role, text }].slice(-MAX_HISTORY);
  const next = { ...context, history };
  saveMemory(next);
  return next;
}

export function recordTopic(context: ConversationContext, entryType: KnowledgeEntryType | null): ConversationContext {
  if (!entryType) return context;
  const topicsAsked = context.topicsAsked.includes(entryType)
    ? context.topicsAsked
    : [...context.topicsAsked, entryType];
  const next = { ...context, topicsAsked, lastEntryType: entryType };
  saveMemory(next);
  return next;
}

export function recordProjectOpen(context: ConversationContext, projectId: string): ConversationContext {
  const projectsOpened = context.projectsOpened.includes(projectId)
    ? context.projectsOpened
    : [...context.projectsOpened, projectId];
  const next = { ...context, projectsOpened };
  saveMemory(next);
  return next;
}

export function recordResumeDownload(context: ConversationContext): ConversationContext {
  const next = { ...context, resumeDownloaded: true };
  saveMemory(next);
  return next;
}

export function recordSectionVisit(context: ConversationContext, section: string): ConversationContext {
  const sectionsVisited = context.sectionsVisited.includes(section)
    ? context.sectionsVisited
    : [...context.sectionsVisited, section];
  const next = { ...context, sectionsVisited };
  saveMemory(next);
  return next;
}

export function setVisitorName(context: ConversationContext, name: string): ConversationContext {
  const next = { ...context, visitorName: name };
  saveMemory(next);
  return next;
}

export function clearMemory(): ConversationContext {
  const next = emptyContext();
  saveMemory(next);
  return next;
}
