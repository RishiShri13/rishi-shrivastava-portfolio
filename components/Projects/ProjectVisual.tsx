"use client";

import Image from "next/image";
import { useTilt } from "@/hooks/useTilt";
import type { Project } from "@/data/projects";

interface Props {
  project: Project;
}

/** The right-hand visual half of a project slide — now with tilt, spotlight, and a rotating gradient border on hover. */
export default function ProjectVisual({ project }: Props) {
  const { ref, onMouseMove, onMouseLeave } = useTilt<HTMLDivElement>();

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="proj-visual proj-card-glass relative h-[64vh] rounded-lg border border-line overflow-hidden"
    >
      <div className="proj-visual-tilt">
        <div className="proj-visual-inner w-full h-full relative">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover"
            sizes="(max-width: 860px) 90vw, 40vw"
          />
        </div>
      </div>
    </div>
  );
}
