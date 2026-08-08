// ============================================================================
// UI Layer support — quick actions
// Each quick-action button maps to the same natural-language query a typed
// question would produce, so clicking "Featured Projects" and typing
// "tell me about your projects" go through the identical engine path.
// ============================================================================

export const QUICK_ACTION_QUERIES: Record<string, string> = {
  about: "Tell me about Rishi",
  skills: "What are his technical skills?",
  projects: "Tell me about his projects",
  resume: "Can I see his resume?",
  hackathons: "What hackathons has he done?",
  contact: "How do I contact him?",
};

export const QUICK_ACTION_LABELS: Record<string, string> = {
  about: "👤 About Me",
  skills: "🧠 Skills",
  projects: "💼 Projects",
  resume: "📄 Resume",
  hackathons: "🏆 Hackathons",
  contact: "📬 Contact",
};
