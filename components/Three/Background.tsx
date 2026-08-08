"use client";

import dynamic from "next/dynamic";

// Three.js touches `window`/WebGL at runtime, so the scene is loaded
// client-side only. This keeps the server render (and static export) clean.
const Scene = dynamic(() => import("./Scene"), { ssr: false });

export default function Background() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Scene />
    </div>
  );
}
