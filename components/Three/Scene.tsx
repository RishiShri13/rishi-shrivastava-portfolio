"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import NeuralNetwork from "./NeuralNetwork";
import CameraRig from "./CameraRig";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useActiveSection } from "@/hooks/useActiveSection";

export default function Scene() {
  const progressRef = useScrollProgress();
  const isMobile = useIsMobile();
  const sectionRef = useActiveSection();

  // The background is a fixed, always-in-view canvas, so it never benefits
  // from viewport-based pausing — but it should stop rendering entirely
  // while the browser tab itself isn't visible (switched away/minimized),
  // rather than continuing to burn CPU/GPU and battery in the background.
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const onVisibilityChange = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 10], fov: 55 }}
      gl={{ alpha: true, antialias: true }}
      frameloop={tabVisible ? "always" : "never"}
    >
      <NeuralNetwork progressRef={progressRef} isMobile={isMobile} sectionRef={sectionRef} />
      <CameraRig sectionRef={sectionRef} />
    </Canvas>
  );
}
