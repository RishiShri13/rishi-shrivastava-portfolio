"use client";

import { useEffect, useRef } from "react";
import { initCursor } from "@/lib/animations/cursor";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const trailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dotRef.current || !ringRef.current || !labelRef.current || !trailsRef.current) return;
    const cleanup = initCursor({
      dot: dotRef.current,
      ring: ringRef.current,
      label: labelRef.current,
      trailsWrap: trailsRef.current,
    });
    return cleanup;
  }, []);

  return (
    <>
      <div id="cursor-dot" ref={dotRef} />
      <div id="cursor-ring" ref={ringRef} />
      <div id="cursor-label" ref={labelRef} />
      <div ref={trailsRef} />
    </>
  );
}
