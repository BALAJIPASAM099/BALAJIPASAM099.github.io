"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";
import { SplitTextReveal } from "@/components/core/SplitTextReveal";

gsap.registerPlugin(ScrollTrigger);

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 72%",
              end: "bottom 75%",
              scrub: true,
            },
          }
        );
      }

      itemRefs.current.forEach((item, idx) => {
        if (!item) return;
        gsap.fromTo(
          item,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            delay: idx * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0A0A0F] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.25em] text-[#8B5CF6] uppercase">
            05 // Education
          </span>
          <span className="h-[1px] w-12 bg-gradient-to-r from-[#8B5CF6] to-transparent" />
        </div>

        <SplitTextReveal
          text="My Learning Journey."
          as="h2"
          className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
        />

        {/* Vertical Timeline */}
        <div className="relative mt-14 max-w-4xl pl-8 sm:pl-12">
          <div
            className="absolute top-3 bottom-3 left-2.5 w-[2px] bg-white/10 sm:left-4"
            aria-hidden="true"
          >
            <div
              ref={progressRef}
              className="h-full w-full origin-top bg-gradient-to-b from-[#8B5CF6] via-[#00D4FF] to-[#00FFF0]"
            />
          </div>

          <div className="space-y-8">
            {PORTFOLIO_CONFIG.education.map((edu, idx) => (
              <div
                key={edu.degree}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="relative"
              >
                {/* Node Dot */}
                <div
                  className="absolute top-7 -left-[29px] flex h-4 w-4 items-center justify-center rounded-full border border-[#00D4FF] bg-[#050505] shadow-[0_0_16px_rgba(0,212,255,0.55)] sm:-left-[39px]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00FFF0]" />
                </div>

                <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3 py-1 font-mono text-xs text-[#C4B5FD]">
                      <Calendar className="h-3.5 w-3.5" />
                      {edu.year}
                    </span>

                    <GraduationCap className="h-5 w-5 text-[#00D4FF]" />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-white sm:text-2xl">
                    {edu.degree}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#00D4FF]">
                    <span>{edu.institution}</span>
                    {"location" in edu && edu.location ? (
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[#A1A1AA]">
                        <MapPin className="h-3 w-3" />
                        {edu.location}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{edu.focus}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
