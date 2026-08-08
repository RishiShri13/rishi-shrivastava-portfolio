"use client";

import { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import type { ActiveSection } from "@/hooks/useActiveSection";

type CameraRigProps = {
  sectionRef: MutableRefObject<ActiveSection>;
};

/**
 * Smoothly interpolates the camera toward the mouse position for a subtle
 * parallax feel. Section-aware: calmer drift in the Hero, livelier motion
 * over Projects, and a gentle pull back to dead-center ("converging") on
 * Contact.
 */
export default function CameraRig({ sectionRef }: CameraRigProps) {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX / window.innerWidth - 0.5;
      mouse.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state) => {
    const section = sectionRef.current;

    const strength =
      section === "hero" ? 0.7 : section === "projects" ? 1.6 : section === "contact" ? 0.25 : 1.1;
    const ease = section === "contact" ? 0.05 : 0.03;

    const targetX = section === "contact" ? 0 : mouse.current.x * 1.3 * strength;
    const targetY = section === "contact" ? 0 : -mouse.current.y * 0.9 * strength;

    state.camera.position.x += (targetX - state.camera.position.x) * ease;
    state.camera.position.y += (targetY - state.camera.position.y) * ease;
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}
