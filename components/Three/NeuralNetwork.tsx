"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import Particles from "./Particles";
import { prefersReducedMotion } from "@/lib/animations/scroll";
import type { ActiveSection } from "@/hooks/useActiveSection";

type NodeSeed = { x: number; y: number; z: number; phase: number; layer: number };

type Edge = [number, number];

type NeuralNetworkProps = {
  /** Ref updated elsewhere (see useScrollProgress) with 0-1 page scroll progress. */
  progressRef: MutableRefObject<number>;
  isMobile: boolean;
  /** Ref updated by useActiveSection with which named section is in view. */
  sectionRef: MutableRefObject<ActiveSection>;
};

/** Target "liveliness" multiplier per section — how energetic connections, pulses, and motion feel. */
const SECTION_ENERGY: Record<ActiveSection, number> = {
  hero: 0.45, // calm
  projects: 1.6, // active
  contact: 0.75, // converging — energy drops, but nodes pull inward instead
  default: 1,
};

/**
 * The site's signature visual: a layered network (input -> hidden -> output,
 * like a real MLP diagram) that grows more interconnected as the page is
 * scrolled, with small glowing "data pulses" traveling along its edges.
 * Represents "turning data into intelligence."
 *
 * Section-aware: connection density, pulse speed, and node motion ease
 * toward a per-section "energy" (calm in the Hero, active over Projects),
 * and the whole network gently converges toward a single focal point while
 * the Contact section is in view.
 */
export default function NeuralNetwork({ progressRef, isMobile, sectionRef }: NeuralNetworkProps) {
  const groupRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.Points>(null);
  const lineRef = useRef<THREE.LineSegments>(null);
  const pulsesRef = useRef<THREE.Points>(null);

  const reduced = useMemo(() => prefersReducedMotion(), []);

  // Smoothed (lerped) section-driven state — read every frame, updated
  // gradually so section changes feel like a transition, not a snap.
  const energyRef = useRef(1);
  const convergeRef = useRef(0);

  const layerDef = useMemo(() => (isMobile ? [5, 7, 7, 7, 4] : [6, 12, 15, 15, 12, 6]), [isMobile]);

  const { seeds, layers, nodeCount } = useMemo(() => {
    const xSpan = 13;
    const seeds: NodeSeed[] = [];
    const layers: number[][] = [];
    layerDef.forEach((count, L) => {
      const xPos = -xSpan / 2 + L * (xSpan / (layerDef.length - 1));
      const idxList: number[] = [];
      for (let i = 0; i < count; i++) {
        let yPos = count > 1 ? (i / (count - 1) - 0.5) * 7.6 : 0;
        yPos += (Math.random() - 0.5) * 0.5;
        const zPos = (Math.random() - 0.5) * 3 + (L % 2 === 0 ? 0.4 : -0.4);
        seeds.push({ x: xPos, y: yPos, z: zPos, phase: Math.random() * Math.PI * 2, layer: L });
        idxList.push(seeds.length - 1);
      }
      layers.push(idxList);
    });
    return { seeds, layers, nodeCount: seeds.length };
  }, [layerDef]);

  const edgesRef = useRef<Edge[]>([]);
  const connectionTimer = useRef(0);

  const PULSE_COUNT = isMobile ? 16 : 34;
  const pulses = useMemo(
    () =>
      Array.from({ length: PULSE_COUNT }, () => ({
        edge: null as Edge | null,
        t: Math.random(),
        speed: 0.25 + Math.random() * 0.4,
        colorA: Math.random() > 0.5,
      })),
    [PULSE_COUNT]
  );

  const colorA = useMemo(() => new THREE.Color(0xff7a45), []);
  const colorB = useMemo(() => new THREE.Color(0x5fd9df), []);

  // seed initial node + pulse color positions once meshes exist
  const initialized = useRef(false);

  function computeConnections(progress: number) {
    const nodePos = nodesRef.current?.geometry.attributes.position.array as Float32Array;
    if (!nodePos) return;

    const verts: number[] = [];
    const edges: Edge[] = [];
    const perNode = 1 + Math.floor(progress * 2.4);

    for (let L = 0; L < layers.length - 1; L++) {
      layers[L].forEach((i) => {
        const targets = layers[L + 1];
        const picks = Math.min(targets.length, perNode + (Math.random() < 0.4 ? 1 : 0));
        const used = new Set<number>();
        for (let k = 0; k < picks; k++) {
          const j = targets[Math.floor(Math.random() * targets.length)];
          if (used.has(j)) continue;
          used.add(j);
          verts.push(
            nodePos[i * 3], nodePos[i * 3 + 1], nodePos[i * 3 + 2],
            nodePos[j * 3], nodePos[j * 3 + 1], nodePos[j * 3 + 2]
          );
          edges.push([i, j]);
        }
      });
    }

    if (progress > 0.4) {
      const skipCount = Math.floor((progress - 0.4) * 40);
      for (let s = 0; s < skipCount; s++) {
        const L1 = Math.floor(Math.random() * (layers.length - 2));
        const L2 = L1 + 2;
        const a = layers[L1][Math.floor(Math.random() * layers[L1].length)];
        const b = layers[L2][Math.floor(Math.random() * layers[L2].length)];
        verts.push(
          nodePos[a * 3], nodePos[a * 3 + 1], nodePos[a * 3 + 2],
          nodePos[b * 3], nodePos[b * 3 + 1], nodePos[b * 3 + 2]
        );
        edges.push([a, b]);
      }
    }

    edgesRef.current = edges;
    if (lineRef.current) {
      lineRef.current.geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(verts, 3)
      );
    }
  }

  function assignPulse(p: (typeof pulses)[number]) {
    const edges = edgesRef.current;
    if (edges.length === 0) {
      p.edge = null;
      return;
    }
    p.edge = edges[Math.floor(Math.random() * edges.length)];
    p.t = 0;
    p.speed = (0.25 + Math.random() * 0.4) * energyRef.current;
  }

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const progress = progressRef.current;

    // Smoothly ease energy/convergence toward this frame's section target,
    // so switching sections transitions rather than snaps.
    const section = sectionRef.current;
    const energyTarget = SECTION_ENERGY[section];
    energyRef.current += (energyTarget - energyRef.current) * 0.015;

    const convergeTarget = section === "contact" ? 1 : 0;
    convergeRef.current += (convergeTarget - convergeRef.current) * 0.02;

    const energy = energyRef.current;
    const converge = convergeRef.current;
    const oscAmp = reduced ? 0 : 0.6 + energy * 0.4; // calmer sections oscillate less; none at all if reduced motion is requested

    const nodeGeo = nodesRef.current?.geometry;
    const pos = nodeGeo?.attributes.position.array as Float32Array | undefined;

    if (pos) {
      for (let i = 0; i < nodeCount; i++) {
        const b = seeds[i];
        let x = b.x + Math.sin(t * 0.15 + b.phase) * 0.18 * oscAmp;
        let y = b.y + Math.cos(t * 0.12 + b.phase) * 0.16 * oscAmp;

        // Contact section: the whole network drifts inward toward a single
        // focal point — visually "converging" as the page reaches out to you.
        if (converge > 0.001) {
          x = THREE.MathUtils.lerp(x, 0, converge * 0.55);
          y = THREE.MathUtils.lerp(y, 0, converge * 0.55);
        }

        pos[i * 3] = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = b.z;
      }
      nodeGeo!.attributes.position.needsUpdate = true;
    }

    if (!initialized.current && pos) {
      initialized.current = true;
      computeConnections(progress * energy);
      pulses.forEach((p) => assignPulse(p));

      const pulseGeo = pulsesRef.current?.geometry;
      const colAttr = pulseGeo?.attributes.color?.array as Float32Array | undefined;
      if (colAttr) {
        pulses.forEach((p, i) => {
          const c = p.colorA ? colorA : colorB;
          colAttr[i * 3] = c.r;
          colAttr[i * 3 + 1] = c.g;
          colAttr[i * 3 + 2] = c.b;
        });
        pulseGeo!.attributes.color.needsUpdate = true;
      }
    }

    connectionTimer.current += 1;
    if (connectionTimer.current % 100 === 0 && !reduced && pos) {
      computeConnections(progress * energy);
    }

    if (!reduced && pos) {
      const pulseGeo = pulsesRef.current?.geometry;
      const pArr = pulseGeo?.attributes.position.array as Float32Array | undefined;
      if (pArr) {
        pulses.forEach((p, i) => {
          if (!p.edge) assignPulse(p);
          if (p.edge) {
            p.t += p.speed * dt;
            if (p.t >= 1) assignPulse(p);
            const [ei, ej] = p.edge;
            pArr[i * 3] = pos[ei * 3] + (pos[ej * 3] - pos[ei * 3]) * p.t;
            pArr[i * 3 + 1] = pos[ei * 3 + 1] + (pos[ej * 3 + 1] - pos[ei * 3 + 1]) * p.t;
            pArr[i * 3 + 2] = pos[ei * 3 + 2] + (pos[ej * 3 + 2] - pos[ei * 3 + 2]) * p.t;
          }
        });
        pulseGeo!.attributes.position.needsUpdate = true;
      }
    }

    const nodeMat = nodesRef.current?.material as THREE.PointsMaterial | undefined;
    const lineMat = lineRef.current?.material as THREE.LineBasicMaterial | undefined;
    if (nodeMat) {
      nodeMat.color.lerpColors(colorA, colorB, progress * 0.5);
      nodeMat.opacity = 0.32 + progress * 0.18 * energy;
    }
    if (lineMat) {
      lineMat.opacity = 0.035 + progress * 0.1 * energy;
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.05) * 0.12 + t * 0.01;
      groupRef.current.rotation.x = Math.sin(t * 0.04) * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      <Particles ref={nodesRef} count={nodeCount} color="#ff7a45" size={0.055} opacity={0.4} />
      <lineSegments ref={lineRef}>
        <bufferGeometry />
        <lineBasicMaterial color="#5fd9df" transparent opacity={0.055} />
      </lineSegments>
      <Particles
        ref={pulsesRef}
        count={PULSE_COUNT}
        vertexColors
        additive
        size={0.085}
        opacity={0.65}
      />
    </group>
  );
}
