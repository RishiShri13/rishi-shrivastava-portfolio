"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { createProjectScroller } from "@/lib/animations/projects";
import ProjectVisual from "./ProjectVisual";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !stickyRef.current) return;

    const slides = Array.from(
      stickyRef.current.querySelectorAll<HTMLElement>("[data-proj-slide]")
    );
    const dots = Array.from(
      stickyRef.current.querySelectorAll<HTMLElement>("[data-proj-dot]")
    );

    const destroy = createProjectScroller({
      section: sectionRef.current,
      sticky: stickyRef.current,
      slides,
      dots,
    });

    return destroy;
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="relative bg-bg-2">
      <div ref={stickyRef} className="relative h-screen overflow-hidden">
        <div className="eyebrow absolute top-[60px] left-[5vw] z-10">Selected Work</div>

        {projects.map((project, i) => (
          <div
            key={project.id}
            data-proj-slide
            className={`proj-slide grid md:grid-cols-2 gap-10 px-[5vw]${i === 0 ? " active" : ""}`}
          >
            <div>
              <span className="proj-title font-mono text-orange text-[13px] tracking-[0.2em] block">
                Project {project.number}
              </span>
              <h3 className="proj-title font-display font-medium text-[clamp(34px,4.2vw,58px)] leading-[1.05] mt-4">
                {project.name}
              </h3>
              <p className="text-off-white-dim text-[15.5px] leading-[1.8] mt-6 max-w-[460px] font-light">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2.5 mt-6">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="proj-chip font-mono text-[11px] px-3 py-1.5 border border-line rounded-full text-off-white-dim"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-9 flex flex-wrap gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Open live"
                    className="proj-link inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.12em] uppercase border-b border-orange pb-1"
                  >
                    View Live <ArrowUpRight size={14} />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Open repo"
                  className="proj-link inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.12em] uppercase border-b border-orange pb-1"
                >
                  View on GitHub <ArrowUpRight size={14} />
                </a>
                <button
                  onClick={() => setActiveProject(project)}
                  data-cursor="View details"
                  className="proj-details-btn inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.12em] uppercase border border-line rounded-full px-4 py-2 text-off-white-dim"
                >
                  <Maximize2 size={13} /> View Details
                </button>
              </div>
            </div>

            <ProjectVisual project={project} />
          </div>
        ))}

        <div className="proj-progress absolute bottom-11 left-[5vw] flex gap-2 z-10">
          {projects.map((p, i) => (
            <span key={p.id} data-proj-dot className={i === 0 ? "active" : ""}>
              <i />
            </span>
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
