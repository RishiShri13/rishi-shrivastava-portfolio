"use client";

import { useRef } from "react";
import type { MouseEvent } from "react";

/**
 * Tracks pointer position over an element and exposes it as CSS custom
 * properties (--tilt-x, --tilt-y, --spot-x, --spot-y) that CSS reads to
 * drive a 3D tilt and a mouse-follow spotlight — no per-frame React state,
 * so it stays GPU-cheap and doesn't trigger re-renders.
 */
export function useTilt<T extends HTMLElement>(maxTiltDeg = 8) {
  const ref = useRef<T | null>(null);

  const onMouseMove = (e: MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * maxTiltDeg * 2;
    const rotateX = (0.5 - y) * maxTiltDeg * 2;

    el.style.setProperty("--tilt-x", `${rotateX}deg`);
    el.style.setProperty("--tilt-y", `${rotateY}deg`);
    el.style.setProperty("--spot-x", `${x * 100}%`);
    el.style.setProperty("--spot-y", `${y * 100}%`);
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;

    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return { ref, onMouseMove, onMouseLeave };
}
