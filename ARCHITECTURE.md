# Architecture

This document describes the final architecture of Rishi Shrivastava's portfolio after the full upgrade (Portfolio Intelligence Engine, premium Projects/Cursor/Background/Footer, and the Senior Design Review pass).

---

## 1. Folder Structure

```
app/                        Next.js App Router entry (layout, page, global CSS)
components/
  About/                     About section
  Contact/                   Contact form + server action
  Footer/                    Premium footer (Phase 6)
  HackathonJourney/          Hackathons timeline
  Hero/                      Hero section (GSAP intro timeline)
  Navbar/                    Site navigation
  Projects/                  Pinned GSAP slideshow + premium cards + modal (Phases 2-3)
  TechStack/                 Skill category cards
  Three/                     react-three-fiber scene: neural network background (Phase 5)
  UI/
    AIAssistant/              Portfolio Intelligence Engine UI layer (Phase 1)
    Cursor.tsx                 Custom cursor mount point (Phase 4 logic lives in lib/animations/cursor.ts)
    MagneticButton.tsx         Reusable magnetic CTA button
    Loader.tsx, GridOverlay.tsx, SectionEyebrow.tsx
data/                        Single source of truth content (portfolio, projects, tech stack, hackathons)
hooks/                       useScrollProgress, useIsMobile, useActiveSection, useTilt
lib/
  ai/                         Portfolio Intelligence Engine (Knowledge/Search/Conversation layers)
  animations/                 GSAP setup: hero.ts, timeline.ts, scroll.ts, cursor.ts, projects.ts
  utils.ts                    Shared cn() class-merge helper
types/
  assistant.ts                 Single source of truth for every assistant-related type
public/
  projects/                    Project card/modal images
  images/                       Assistant avatar, profile photo
  Rishi_Shrivastava_Resume.pdf
```

---

## 2. Component Tree (runtime)

```
app/layout.tsx
└─ app/page.tsx
   ├─ Background (Three/Background.tsx)
   │   └─ Scene (Three/Scene.tsx)
   │       ├─ NeuralNetwork   (section-aware neural network visual)
   │       └─ CameraRig       (mouse parallax, section-aware)
   ├─ GridOverlay
   ├─ Cursor                  (custom cursor mount; logic in lib/animations/cursor.ts)
   ├─ Loader
   ├─ Navbar
   ├─ Hero
   ├─ About
   ├─ WhatIBuild               (tech stack cards)
   ├─ HackathonJourney
   ├─ Projects
   │   ├─ ProjectVisual × N     (tilt + spotlight + animated border, per project)
   │   └─ ProjectModal          (mounted once, driven by `activeProject` state)
   ├─ Contact
   ├─ Footer
   └─ AIAssistant
       └─ AssistantPanel
           ├─ ChatMessages → ChatMessage (renders lib/ai/markdown-renderer output)
           ├─ QuickActions
           └─ TypingIndicator
```

---

## 3. Data Flow

All page content flows from `data/*.ts` outward — nothing is duplicated:

```
data/portfolio.ts   ─┐
data/projects.ts     ├─→  React components (direct props)      → rendered sections
data/techStack.ts    │
data/hackathons.ts  ─┘
                      └─→  lib/ai/knowledge-base.ts (auto-built)  → Portfolio Intelligence Engine
```

Editing a data file updates **both** the visible section and what the AI assistant knows — there is no second place to update assistant answers.

---

## 4. AI Assistant Architecture — the Portfolio Intelligence Engine

A strictly layered, 100%-local, free system. No external API calls, no paid services, no vector database.

```
Knowledge Layer   →  lib/ai/knowledge-base.ts
Search Layer      →  lib/ai/tokenizer.ts, synonyms.ts, fuzzy-search.ts, ranking.ts, search-engine.ts
Conversation Layer→  lib/ai/confidence-engine.ts, response-generator.ts, suggestion-engine.ts,
                      conversation-memory.ts, conversation-engine.ts
UI Layer          →  components/UI/AIAssistant/*
```

### 4.1 Knowledge Engine (`lib/ai/knowledge-base.ts`)
Builds a flat `KnowledgeEntry[]` at module load time from `data/portfolio.ts`, `data/projects.ts`, `data/techStack.ts`, and `data/hackathons.ts`. Every entry has `{ id, type, title, summary, keywords, data }`. This is the **single source of truth** — nothing about the assistant's answers is hardcoded; adding a project to `data/projects.ts` makes the assistant aware of it automatically.

### 4.2 Search Engine
- **`tokenizer.ts`** — lowercases, strips punctuation, removes stopwords, lightly stems plurals/participles.
- **`synonyms.ts`** — expands abbreviations both ways (AI ↔ Artificial Intelligence, ML ↔ Machine Learning, JS ↔ JavaScript, etc.).
- **`fuzzy-search.ts`** — Damerau-Levenshtein edit distance (handles adjacent-letter typos like "pyhton" → "python").
- **`ranking.ts`** — scores every knowledge entry against the expanded token set (exact keyword > title substring > fuzzy keyword > summary substring) and returns best-match-first.
- **`search-engine.ts`** — the single `search(query)` entry point combining the three above.

### 4.3 Conversation Engine
- **`confidence-engine.ts`** — turns ranked matches into a `high | medium | low | none` confidence judgment, and flags when the top two matches are too close to call (`isAmbiguous`).
- **`response-generator.ts`** — formats the matched entry into natural prose per entry type (project, skill category, experience, education, hackathon, contact, social, resume). Broad questions ("tell me about your projects") return a list of everything in that category, not just the top hit. Low-confidence answers are prefixed with an honest "I'm not fully sure, but..." — **the assistant never hallucinates** because everything is grounded in `KnowledgeEntry.data`; if nothing scores above zero, it says so directly and offers alternatives.
- **`suggestion-engine.ts`** — proposes 2-4 relevant follow-up questions based on the entry type just answered.
- **`conversation-memory.ts`** — structured, `localStorage`-backed session memory: visitor name, topics asked, projects opened, resume downloads, sections visited, and recent message history (capped at 40 messages). SSR-safe (`typeof window` guarded) and fails silently if storage is unavailable.
- **`conversation-engine.ts`** — the orchestrator, and the **future-LLM-adapter seam**. It implements the `AssistantAdapter` interface (`types/assistant.ts`). The UI only ever calls `askAssistant()` from this file — never the individual engines directly. See §12.

### 4.4 UI Layer
`AssistantPanel.tsx` owns the free-text input (Enter to send, Shift+Enter for newline), calls `askAssistant()`, and renders replies through `lib/ai/markdown-renderer.ts` (a small dependency-free markdown → React renderer supporting `**bold**`, `` `code` ``, `[links](url)`, and `- ` lists). Quick-action buttons (`lib/ai/quick-actions.ts`) route through the exact same `askAssistant()` call as typed questions, so there is only one answer path in the whole system.

---

## 5. Animation Architecture (GSAP)

- **`lib/animations/scroll.ts`** — `ensureScrollTrigger()` singleton registration + `prefersReducedMotion()` helper used across the codebase.
- **`lib/animations/hero.ts`** / **`timeline.ts`** — Hero entrance timeline; dispatches `HERO_INTRO_EVENT` so the AI Assistant can time its own entrance after the Hero animation finishes.
- **`lib/animations/projects.ts`** — `createProjectScroller()`: pins the Projects section and scrubs between `[data-proj-slide]` elements as the user scrolls, driving `.active` / `.exit` classes consumed by CSS.
- **`lib/animations/cursor.ts`** — see §7.
- **`ProjectModal.tsx`** — uses GSAP directly (`gsap.fromTo`) for its open animation, matching the explicit Phase 3 requirement, independent of the ScrollTrigger-based systems above.

## 6. Three.js Architecture (AI Background)

```
Background.tsx  →  Scene.tsx  →  NeuralNetwork.tsx (visual) + CameraRig.tsx (camera)
```

- **`NeuralNetwork.tsx`** — a layered MLP-style network (input → hidden → output) rendered with `Points`/`LineSegments`, with small glowing "data pulse" points traveling along edges. Connection density and color grow with page scroll progress (`useScrollProgress`), preserving the original "grows more interconnected as you scroll" motif.
- **Section-aware energy (Phase 5)** — `hooks/useActiveSection.ts` uses an `IntersectionObserver` on `#hero`, `#projects`, `#contact` to write the current section into a ref (no re-renders). Each frame, `NeuralNetwork` eases an internal `energyRef` toward a per-section target (`SECTION_ENERGY`: Hero calm, Projects active, Contact reduced-but-converging) and a `convergeRef` that pulls every node's rendered position toward the origin while Contact is in view — an intentional visual metaphor for "reaching out."
- **`CameraRig.tsx`** — reads the same `sectionRef` to vary mouse-parallax strength and easing per section (gentle in Hero, livelier over Projects, centered/still on Contact).
- **Accessibility/perf** — `prefersReducedMotion()` disables node oscillation amplitude and periodic connection recomputation entirely; `useIsMobile` reduces node/layer counts on small screens.

## 7. Cursor Architecture (Phase 4)

`components/UI/Cursor.tsx` mounts four fixed elements (dot, ring, trailing dots, label) once and hands their refs to `lib/animations/cursor.ts`, which owns all behavior:

- **Motion loop** — a single `requestAnimationFrame` loop: the dot follows the pointer 1:1; the ring/trail chase a damped target position (magnetic-pull-aware, see below).
- **Per-element states** — `resolveState(el)` walks a priority-ordered list of selectors (`magnetic > project > image > card > text > link > button`) via `Element.closest()` and applies a `state-*` class to the ring, each with distinct CSS (size, border style, blend mode, color).
- **Event delegation** — a single `mouseover`/`mouseout` pair on `window`, not per-element listeners attached at setup time. This means elements that mount later — the Project Modal, chat suggestion chips, the assistant panel — get correct cursor behavior with zero additional wiring.
- **Magnetic pull** — elements matching `.btn-magnetic` or `[data-magnetic]` pull the ring (not the element) toward their center by 40%, layered on top of `MagneticButton`'s own CSS hover-lift rather than fighting it.
- **Ripple + label** — click ripple is a short-lived DOM element positioned at the click point; contextual labels read from any ancestor's `data-cursor="..."` attribute.
- **Reduced motion / touch** — the whole system no-ops on `(hover: none)` devices, and the global `prefers-reduced-motion` CSS rule collapses all cursor transitions to ~0ms.

## 8. Modal System (Phase 3)

`ProjectModal.tsx` is a single, always-mounted component driven by `activeProject: Project | null` state in `Projects.tsx`. It never touches routing.

- **Open/close** — GSAP `fromTo` on backdrop opacity and panel opacity/scale/y.
- **Dismissal** — `Escape` keydown listener, and a click-outside check (`e.target === e.currentTarget` on the backdrop).
- **Accessibility** — `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing at the project title, and focus is moved to the close button on open.
- **Content** — sourced entirely from `Project.detail` in `data/projects.ts` (overview, problem, solution, architecture, features, challenges, timeline, contribution, optional gallery) — extend a project by editing that one object, no component changes needed.

## 9. Performance Optimizations

- Event-delegated cursor listeners (2 window listeners total, not one per interactive element).
- `useTilt` drives 3D tilt/spotlight via direct `style.setProperty` calls on a ref — no React state, no re-renders, GPU-composited `transform`.
- Three.js: capped DPR (`[1, 1.6]`), reduced node/layer counts on mobile, connection graph recomputed only every 100 frames (not every frame), reduced-motion fully disables oscillation and recomputation.
- All new CSS animations (gradient border, spotlight, signature draw) are `transform`/`opacity`/`filter`-based and collapse under the existing global `prefers-reduced-motion` rule automatically.
- Assistant search runs entirely client-side over a small in-memory array — no network round trip, effectively instant (the perceived "typing delay" is a deliberate 550ms UX pause, not engine latency).

## 10. Accessibility

- Global `:focus-visible` outline (was previously footer-only).
- Reduced-motion respected globally (CSS) and explicitly in the Three.js loop (JS).
- Modal has full dialog semantics + focus management.
- Assistant chat region is `aria-live="polite"`; the input has an explicit `aria-label`.
- Cursor system is disabled entirely on touch/no-hover devices, falling back to the native cursor.

## 11. How to Extend

**Add a project** — add an object to `data/projects.ts` (include a `detail` block for the modal). It automatically appears in the slideshow, the modal, and the AI assistant's knowledge base.

**Add/update a skill category** — edit `data/techStack.ts`.

**Update the resume** — replace `public/Rishi_Shrivastava_Resume.pdf` (same filename) or update `portfolio.resumeUrl` in `data/portfolio.ts`.

**Extend the assistant** — add a new `KnowledgeEntryType`, a builder function in `knowledge-base.ts`, and a formatter case in `response-generator.ts`'s `FORMATTERS` map. No UI changes required.

## 12. Future LLM Integration Point

The entire assistant UI depends on exactly one function: `askAssistant()` in `lib/ai/conversation-engine.ts`, which is typed as `AssistantAdapter` (`types/assistant.ts`):

```ts
export interface AssistantAdapter {
  respond(query: string, context: ConversationContext): Promise<AssistantResponse> | AssistantResponse;
}
```

To add an LLM-backed adapter later:
1. Implement `AssistantAdapter` in a new file (e.g. `lib/ai/llm-adapter.ts`), likely still consulting `knowledgeBase` for grounding/RAG-style context to avoid hallucination.
2. Point `activeAdapter` in `conversation-engine.ts` at the new implementation.
3. Nothing in `components/UI/AIAssistant/*` needs to change — they only ever call `askAssistant()`.

## 13. Maintenance Guide

- Run `npm run build` and `npm run lint` after any change — both are the project's ground truth for correctness (strict TypeScript, no ESLint warnings).
- Keep all portfolio content changes in `data/*.ts` — never hardcode content into components or into the assistant.
- New interactive elements should get a `data-cursor-type` (if they need a specific cursor state) and/or `data-cursor="Label"` (if they need a contextual label) — the cursor system picks these up automatically via event delegation, no manual re-init required.
