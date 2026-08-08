"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { X, ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();

    if (backdropRef.current && panelRef.current) {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 40, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }
      );
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { detail } = project;
  const gallery = detail.gallery && detail.gallery.length > 0 ? detail.gallery : [project.image];

  return (
    <div
      ref={backdropRef}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[10000] flex items-start justify-center overflow-y-auto bg-bg/80 backdrop-blur-md px-4 py-10 sm:px-8"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative w-full max-w-4xl rounded-2xl border border-orange/20 bg-bg shadow-[0_0_80px_rgba(255,122,69,0.15)]"
      >
        <button
          ref={closeButtonRef}
          onClick={onClose}
          data-cursor="Close"
          aria-label="Close project details"
          className="absolute right-5 top-5 z-10 rounded-full border border-line bg-bg/60 p-2 text-off-white backdrop-blur transition hover:border-orange/50 hover:text-orange"
        >
          <X size={18} />
        </button>

        <div className="relative h-[32vh] w-full overflow-hidden rounded-t-2xl sm:h-[38vh]">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover"
            sizes="(max-width: 860px) 100vw, 860px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
        </div>

        <div className="space-y-10 px-6 py-10 sm:px-10">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-orange">Project {project.number}</span>
            <h2 id="project-modal-title" className="mt-3 font-display font-medium text-[clamp(28px,4vw,42px)] leading-tight text-off-white">
              {project.name}
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-off-white-dim font-light">{detail.overview}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-off-white-dim"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <ModalSection title="Problem" text={detail.problem} />
            <ModalSection title="Solution" text={detail.solution} />
          </div>

          <ModalSection title="Architecture" text={detail.architecture} />

          {detail.features.length > 0 && (
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-orange">Features</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {detail.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-6 text-off-white-dim font-light">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {detail.challenges.length > 0 && (
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-orange">Challenges</h3>
              <ul className="mt-4 space-y-3">
                {detail.challenges.map((challenge) => (
                  <li key={challenge} className="text-sm leading-6 text-off-white-dim font-light">
                    — {challenge}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {gallery.length > 1 && (
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-orange">Gallery</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {gallery.map((src) => (
                  <div key={src} className="relative h-48 overflow-hidden rounded-lg border border-line">
                    <Image src={src} alt={project.name} fill className="object-cover" sizes="50vw" />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-8 sm:grid-cols-2">
            {detail.timeline && <ModalSection title="Timeline" text={detail.timeline} />}
            <ModalSection title="My Contribution" text={detail.contribution} />
          </div>

          <div className="flex flex-wrap gap-4 border-t border-line pt-8">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open repo"
              className="inline-flex items-center gap-2 rounded-full border border-orange px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-off-white transition hover:bg-orange hover:text-bg"
            >
              <Github size={14} /> GitHub
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open live"
                className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-bg transition hover:bg-orange/85"
              >
                Live Demo <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ModalSection({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-orange">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-off-white-dim font-light">{text}</p>
    </div>
  );
}
