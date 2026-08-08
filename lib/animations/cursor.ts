"use client";

import gsap from "gsap";

export type CursorRefs = {
  dot: HTMLElement;
  ring: HTMLElement;
  label: HTMLElement;
  trailsWrap: HTMLElement;
};

const TRAIL_COUNT = 6;

type CursorState = "button" | "link" | "image" | "project" | "card" | "text" | "magnetic";

const STATE_CLASSES = [
  "hover",
  "state-button",
  "state-link",
  "state-image",
  "state-project",
  "state-card",
  "state-text",
  "state-magnetic",
];

// Checked in priority order — the first matching ancestor-or-self wins, so
// e.g. an <img> inside a project slide reads as "project", not "image".
const STATE_SELECTORS: [CursorState, string][] = [
  ["magnetic", ".btn-magnetic, [data-magnetic]"],
  ["project", "[data-proj-slide] .proj-visual, [data-cursor-type='project']"],
  ["image", "img, [data-cursor-type='image']"],
  ["card", ".explore-card, .hack-card, .stack-card, [data-cursor-type='card']"],
  ["text", "[data-cursor-type='text']"],
  ["link", "a"],
  ["button", "button, [role='button'], input, textarea"],
];

function resolveState(el: Element): CursorState | null {
  for (const [state, selector] of STATE_SELECTORS) {
    if (el.closest(selector)) return state;
  }
  return null;
}

/**
 * Wires up the animated custom cursor: dot, spinning ring, trailing dots,
 * click ripple, contextual labels, per-element-type states, and a magnetic
 * pull toward `.btn-magnetic` / `[data-magnetic]` elements.
 *
 * Uses event delegation (`mouseover`/`mouseout` on `window`) instead of a
 * one-time DOM snapshot, so elements that mount later — the assistant panel,
 * the project modal, suggestion chips — get the same cursor behavior
 * without needing to re-run this setup.
 */
export function initCursor({ dot, ring, label, trailsWrap }: CursorRefs) {
  const isTouch = window.matchMedia("(hover: none)").matches;
  if (isTouch) return () => {};

  let mx = 0;
  let my = 0;
  let rx = 0;
  let ry = 0;
  let rafId = 0;
  let currentState: CursorState | null = null;
  let magneticTarget: HTMLElement | null = null;

  const trails: { el: HTMLDivElement; x: number; y: number }[] = [];
  for (let i = 0; i < TRAIL_COUNT; i++) {
    const t = document.createElement("div");
    t.className = "cursor-trail";
    trailsWrap.appendChild(t);
    trails.push({ el: t, x: 0, y: 0 });
  }

  const onMove = (e: MouseEvent) => {
    mx = e.clientX;
    my = e.clientY;
  };

  const onDown = (e: MouseEvent) => {
    const r = document.createElement("div");
    r.className = "cursor-ripple";
    r.style.left = e.clientX + "px";
    r.style.top = e.clientY + "px";
    document.body.appendChild(r);
    gsap.to(dot, { scale: 0.6, duration: 0.15, yoyo: true, repeat: 1 });
    setTimeout(() => r.remove(), 650);
  };

  window.addEventListener("mousemove", onMove);
  window.addEventListener("mousedown", onDown);

  function loop() {
    // Dot follows the raw pointer 1:1. The ring (and its trail) chases a
    // "target" that's pulled toward a magnetic element's center when one is
    // active — a satisfying snap without fighting the element's own hover
    // transform.
    let targetX = mx;
    let targetY = my;

    if (magneticTarget) {
      const rect = magneticTarget.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      targetX = mx + (cx - mx) * 0.4;
      targetY = my + (cy - my) * 0.4;
    }

    dot.style.left = mx + "px";
    dot.style.top = my + "px";
    label.style.left = mx + "px";
    label.style.top = my + "px";

    rx += (targetX - rx) * 0.16;
    ry += (targetY - ry) * 0.16;
    ring.style.left = rx + "px";
    ring.style.top = ry + "px";

    let px = rx;
    let py = ry;
    trails.forEach((tr, i) => {
      tr.x += (px - tr.x) * (0.22 - i * 0.02);
      tr.y += (py - tr.y) * (0.22 - i * 0.02);
      tr.el.style.left = tr.x + "px";
      tr.el.style.top = tr.y + "px";
      tr.el.style.opacity = String(0.5 - i * 0.07);
      tr.el.style.transform = `translate(-50%,-50%) scale(${1 - i * 0.12})`;
      px = tr.x;
      py = tr.y;
    });

    rafId = requestAnimationFrame(loop);
  }
  loop();

  const applyState = (state: CursorState | null, sourceEl: Element | null) => {
    if (state === currentState) return;

    ring.classList.remove(...STATE_CLASSES);
    currentState = state;
    magneticTarget = null;

    if (state) {
      ring.classList.add("hover", `state-${state}`);
      if (state === "magnetic" && sourceEl) {
        magneticTarget = sourceEl.closest<HTMLElement>(".btn-magnetic, [data-magnetic]");
      }
    }
  };

  const onOver = (e: MouseEvent) => {
    const target = e.target as Element | null;
    if (!target) return;

    applyState(resolveState(target), target);

    const labelSource = target.closest<HTMLElement>("[data-cursor]");
    const txt = labelSource?.getAttribute("data-cursor");
    if (txt) {
      label.textContent = txt;
      label.classList.add("show");
    } else {
      label.classList.remove("show");
    }
  };

  const onOut = (e: MouseEvent) => {
    const related = e.relatedTarget as Element | null;
    // Moving between two interactive elements — treat it as a fresh onOver
    // rather than flickering back to the default state in between.
    if (related && resolveState(related)) return;

    applyState(null, null);
    label.classList.remove("show");
  };

  window.addEventListener("mouseover", onOver);
  window.addEventListener("mouseout", onOut);

  return () => {
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mousedown", onDown);
    window.removeEventListener("mouseover", onOver);
    window.removeEventListener("mouseout", onOut);
    cancelAnimationFrame(rafId);
    trails.forEach((t) => t.el.remove());
  };
}
