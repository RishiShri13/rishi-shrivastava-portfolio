"use client";

import { forwardRef, useMemo } from "react";
import * as THREE from "three";

export type ParticlesProps = {
  count: number;
  color?: string;
  size?: number;
  opacity?: number;
  vertexColors?: boolean;
  additive?: boolean;
};

/**
 * Generic, reusable points cloud. The parent is responsible for mutating
 * the underlying geometry's position (and optionally color) attributes
 * every frame via the forwarded ref — this component just sets up the
 * THREE.Points object and material.
 */
const Particles = forwardRef<THREE.Points, ParticlesProps>(function Particles(
  { count, color = "#ff7a45", size = 0.06, opacity = 0.6, vertexColors = false, additive = false },
  ref
) {
  const positions = useMemo(() => new Float32Array(count * 3), [count]);
  const colors = useMemo(() => new Float32Array(count * 3), [count]);

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        {vertexColors && <bufferAttribute attach="attributes-color" args={[colors, 3]} />}
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        transparent
        opacity={opacity}
        sizeAttenuation
        vertexColors={vertexColors}
        depthWrite={!additive}
        blending={additive ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
});

export default Particles;
