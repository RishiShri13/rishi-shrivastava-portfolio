# Changelog

All notable changes made during this upgrade, grouped by phase.

## Phase 1 — Portfolio Intelligence Engine

- Replaced the static, quick-action-only AI assistant (hardcoded reply strings in `chatResponses.ts`, no free-text input) with a layered, 100% local, free engine.
- **Added:** `lib/ai/knowledge-base.ts`, `tokenizer.ts`, `synonyms.ts`, `fuzzy-search.ts`, `ranking.ts`, `search-engine.ts`, `confidence-engine.ts`, `response-generator.ts`, `suggestion-engine.ts`, `conversation-memory.ts`, `conversation-engine.ts`, `markdown-renderer.ts`, `quick-actions.ts`.
- **Added:** `types/assistant.ts` as the single shared type contract (including the `AssistantAdapter` interface for future LLM integration).
- **Changed:** `AssistantPanel.tsx` — added a real free-text input (Enter to send, Shift+Enter newline), wired to the new engine; quick actions now route through the same engine as typed questions.
- **Changed:** `ChatMessage.tsx` / `ChatMessages.tsx` — render replies through the new markdown renderer; added follow-up suggestion chips under the latest reply.
- **Fixed:** removed a duplicate, unconditionally-rendered typing-indicator block that existed alongside the real conditional one.

## Phase 2 — Premium Project Cards

- Kept the existing GSAP pinned slideshow (per explicit decision) — no structural rewrite.
- **Added:** `hooks/useTilt.ts` (3D tilt + spotlight position, driven by CSS custom properties, zero re-renders).
- **Added:** `components/Projects/ProjectVisual.tsx` — glassmorphism, 3D tilt, mouse-follow spotlight, animated gradient border on hover.
- **Added:** tech-stack chip stagger-in animation, "View Details" button.

## Phase 3 — Project Detail Modal

- **Added:** `components/Projects/ProjectModal.tsx` — fullscreen modal (Hero image, Overview, Problem, Solution, Architecture, Tech Stack, Features, Challenges, Gallery, Timeline, Contribution, GitHub/Live links). GSAP open animation, `Escape` + outside-click to close, backdrop blur.
- **Changed:** `data/projects.ts` — extended the `Project` type with a `detail` object per project to power the modal.

## Phase 4 — Premium Cursor

- **Rewrote** `lib/animations/cursor.ts` internals (same public API/refs) to use event delegation instead of a one-time DOM snapshot, so dynamically-mounted elements (modal, chat chips) get correct cursor behavior automatically.
- **Added:** per-element-type cursor states — button, link, image, project, card, text, magnetic — each with distinct ring styling.
- **Added:** magnetic pull — the cursor ring eases toward a `.btn-magnetic`/`[data-magnetic]` element's center while hovering it.

## Phase 5 — AI Background

- Kept the existing Three.js `NeuralNetwork` (no replacement).
- **Added:** `hooks/useActiveSection.ts` — `IntersectionObserver`-based tracking of `#hero` / `#projects` / `#contact` in a ref (no re-renders).
- **Changed:** `NeuralNetwork.tsx` — connection density, pulse speed, and node oscillation now ease toward a per-section "energy" target (calm in Hero, active over Projects); nodes visually converge toward center while Contact is in view.
- **Changed:** `CameraRig.tsx` — mouse-parallax strength and easing now vary by section.

## Phase 6 — Premium Footer

- **Rewrote** `components/Footer/Footer.tsx` — glassmorphism card, "Open to Opportunities" badge, timezone, location, email, animated SVG signature draw-in (scroll-triggered), GitHub/LinkedIn/LeetCode/Resume links, Back to Top button.
- **Changed:** `data/portfolio.ts` — added `contact.timezone` and `contact.availability` fields.
- **Added:** corresponding CSS (`.footer-glass`, `.footer-signature`, `.footer-pill`, `.back-to-top`) including a `prefers-reduced-motion` override for the signature draw.

## Senior Design Review (polish pass)

1. **Fixed cursor stacking bug** — cursor z-index was `9999`, below the Project Modal's `z-[10000]`, so the custom cursor disappeared behind the modal. Raised to `10050`/`10051`.
2. **Reduced-motion in the 3D background** — node oscillation amplitude is now `0` when `prefers-reduced-motion` is set (previously only the periodic connection recompute respected it).
3. **Global `:focus-visible` style** — added a consistent keyboard-focus outline site-wide (previously only present on the new footer elements).
4. **Project Modal accessibility** — added `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, and moved initial focus to the close button on open.
5. **Assistant accessibility** — added `aria-label` to the chat input and `aria-live="polite"` to the message list so screen readers announce new replies.
6. **Fixed a real mobile bug** — the assistant panel used a fixed `w-[430px]` with no cap, causing horizontal overflow on any viewport narrower than 430px (most phones). Added `max-w-full`.
7. Verified the Hero `<h1>` has no nested interactive children before tagging it `data-cursor-type="text"`, avoiding any state-priority conflicts.

## Dead Code Cleanup

- **Removed** `components/UI/AIAssistant/chatResponses.ts` — superseded by the Phase 1 knowledge-base-driven engine, confirmed zero remaining imports before deletion.

## Verification

- `npm run build` and `npm run lint` were run after every phase and pass with zero errors/warnings on the final state (strict TypeScript, Next.js build-time type-checking, ESLint).
