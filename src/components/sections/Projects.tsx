"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, X, Layers, CheckCircle2, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/core/BrandIcons";
import { PORTFOLIO_CONFIG, ProjectItem } from "@/config/portfolio";
import { SplitTextReveal } from "@/components/core/SplitTextReveal";
import { MagneticButton } from "@/components/core/MagneticButton";
import {
  NeuroSQLVisual,
  PrepIQVisual,
  TrusyShieldVisual,
  RagKnowledgeVisual,
} from "@/components/sections/ProjectVisuals";

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderVisual = (visualType: ProjectItem["visualType"]) => {
    switch (visualType) {
      case "neurosql":
        return <NeuroSQLVisual />;
      case "trusyshield":
        return <TrusyShieldVisual />;
      case "rag":
        return <RagKnowledgeVisual />;
      case "prepiq":
        return <PrepIQVisual />;
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0A0A0F] py-24 sm:py-32"
    >
      {/* Ambient Lighting */}
      <div
        className="pointer-events-none absolute top-1/3 right-[-12%] h-[520px] w-[520px] rounded-full opacity-15 blur-[150px]"
        style={{
          background: "radial-gradient(circle, rgba(0,255,240,0.4) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.25em] text-[#00FFF0] uppercase">
            03 // Featured Projects
          </span>
          <span className="h-[1px] w-12 bg-gradient-to-r from-[#00FFF0] to-transparent" />
        </div>

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitTextReveal
            text="Turning Ideas Into Intelligence."
            as="h2"
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          />
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Applied AI/ML concepts crafted around natural-language data interaction, digital fraud safety, and grounded knowledge retrieval.
          </p>
        </div>

        {/* Large-Format Immersive Project Presentations */}
        <div className="mt-14 space-y-12">
          {PORTFOLIO_CONFIG.projects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Project Editorial Copy */}
                  <div className={`lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs tracking-widest text-[#00D4FF]">
                        PROJECT {project.index}
                      </span>
                      <span className="h-[1px] w-8 bg-white/15" />
                      <span className="font-mono text-xs text-[#A1A1AA]">
                        {project.shortName}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl leading-snug font-semibold text-white sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                      {project.description}
                    </p>

                    {/* Key Areas */}
                    <div className="mt-6">
                      <p className="mb-2.5 font-mono text-[11px] tracking-widest text-[#A1A1AA] uppercase">
                        Key Focus Areas
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.keyAreas.map((area) => (
                          <span
                            key={area}
                            className="rounded-lg border border-white/10 bg-[#050505]/80 px-3 py-1 font-mono text-xs text-white/90"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Verified Technologies */}
                    <div className="mt-5">
                      <p className="mb-2.5 font-mono text-[11px] tracking-widest text-[#A1A1AA] uppercase">
                        Technologies
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-[#00D4FF]/25 bg-[#00D4FF]/10 px-2.5 py-1 font-mono text-[11px] text-[#00FFF0]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <MagneticButton
                        onClick={() => setSelectedProject(project)}
                        cursorText="Inspect"
                        className="rounded-xl border border-[#00D4FF]/50 bg-[#00D4FF]/15 px-5 py-2.5 font-display text-sm font-medium text-white transition-colors hover:bg-[#00D4FF]/25"
                      >
                        <Eye className="mr-2 h-4 w-4 text-[#00FFF0]" />
                        <span>View Project</span>
                      </MagneticButton>

                      {project.githubUrl ? (
                        <MagneticButton
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 font-display text-sm font-medium text-white transition-colors hover:border-white/35"
                        >
                          <GitHubIcon className="mr-2 h-4 w-4" />
                          <span>GitHub</span>
                          <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                        </MagneticButton>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
                          title={project.statusNote}
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>Repo Coming Soon</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Interactive Project Visualization */}
                  <div className={`lg:col-span-6 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                    {renderVisual(project.visualType)}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-white/15 p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#A1A1AA] transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs tracking-widest text-[#00D4FF] uppercase">
                Project {selectedProject.index} {"//"} {selectedProject.shortName}
              </span>

              <h3
                id="modal-project-title"
                className="mt-2 pr-10 font-display text-2xl font-semibold text-white sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                {selectedProject.description}
              </p>

              <div className="mt-6 space-y-3">
                <p className="flex items-center gap-2 font-mono text-xs tracking-wider text-white uppercase">
                  <Layers className="h-3.5 w-3.5 text-[#00FFF0]" />
                  <span>Architectural Highlights</span>
                </p>
                {selectedProject.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-[#050505]/70 p-3.5 text-sm text-white/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <p className="mb-2 font-mono text-xs tracking-wider text-[#A1A1AA] uppercase">
                  Verified Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-1 font-mono text-xs text-[#00FFF0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-[#050505] p-4">
                <p className="font-mono text-xs text-[#A1A1AA]">
                  {selectedProject.githubUrl || selectedProject.liveUrl ? (
                    <span className="flex flex-wrap gap-3">
                      {selectedProject.githubUrl && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#00D4FF] hover:underline"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          Open Repository
                        </a>
                      )}
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#00FFF0] hover:underline"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                          Open Live Demo
                        </a>
                      )}
                    </span>
                  ) : (
                    <span>
                      Status: <strong className="text-white">{selectedProject.statusNote}</strong>
                    </span>
                  )}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
