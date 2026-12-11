"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Sparkles, Check } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";
import { SplitTextReveal } from "@/components/core/SplitTextReveal";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              end: "bottom 70%",
              scrub: true,
            },
          }
        );
      }

      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { experience } = PORTFOLIO_CONFIG;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.25em] text-[#00D4FF] uppercase">
            04 // Professional Experience
          </span>
          <span className="h-[1px] w-12 bg-gradient-to-r from-[#00D4FF] to-transparent" />
        </div>

        <SplitTextReveal
          text={experience.heading}
          as="h2"
          className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
        />

        {/* Animated Timeline Architecture */}
        <div className="relative mt-14 pl-8 sm:pl-12">
          {/* Vertical Track */}
          <div
            className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-white/10 sm:left-4"
            aria-hidden="true"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-[#00D4FF] via-[#00FFF0] to-[#8B5CF6]"
            />
          </div>

          {/* Active Node */}
          <div
            className="absolute top-3 left-0 flex h-5 w-5 items-center justify-center rounded-full border border-[#00FFF0] bg-[#050505] shadow-[0_0_20px_rgba(0,255,240,0.6)] sm:left-1.5"
            aria-hidden="true"
          >
            <span className="h-2 w-2 rounded-full bg-[#00FFF0]" />
          </div>

          {/* Experience Card */}
          <div ref={cardRef} className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left Role Info */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-3.5 py-1 font-mono text-xs text-[#00FFF0]">
                    <Briefcase className="h-3.5 w-3.5" />
                    {experience.duration}
                  </span>
                  <span className="font-mono text-xs tracking-wider text-[#A1A1AA] uppercase">
                    Current Role
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
                  {experience.position}
                </h3>
                <p className="mt-1 font-display text-lg text-[#00D4FF]">
                  {experience.company}
                </p>

                <p className="mt-5 text-base leading-relaxed text-[#A1A1AA]">
                  {experience.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {experience.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-white/90 sm:text-base"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#00FFF0]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right ML Workflow Visualization */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A0A0F]/85 p-5 sm:p-6 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-widest text-[#00D4FF] uppercase">
                      AI/ML Workflow Loop
                    </span>
                    <Sparkles className="h-4 w-4 text-[#8B5CF6]" />
                  </div>

                  <div className="mt-6 space-y-3">
                    {experience.focusAreas.map((stage, idx) => (
                      <div
                        key={stage}
                        className="flex items-center justify-between rounded-xl border border-white/8 bg-[#050505]/90 px-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#8B5CF6]">
                            0{idx + 1}
                          </span>
                          <span className="font-display text-sm font-medium text-white">
                            {stage}
                          </span>
                        </div>
                        <span className="h-2 w-2 rounded-full bg-[#00D4FF]" />
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] text-[#A1A1AA]">
                  Iterative experimentation • Data-to-model pipeline
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
