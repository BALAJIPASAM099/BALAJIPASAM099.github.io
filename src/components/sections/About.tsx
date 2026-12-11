"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, Clock, MapPin, Globe2 } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";
import { SplitTextReveal } from "@/components/core/SplitTextReveal";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      textRefs.current.forEach((p, idx) => {
        if (!p) return;
        gsap.fromTo(
          p,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            delay: idx * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: p,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const facts = [
    {
      icon: Building2,
      label: "Current Company",
      value: PORTFOLIO_CONFIG.personal.company,
      accent: "text-[#00D4FF]",
    },
    {
      icon: Clock,
      label: "Experience",
      value: PORTFOLIO_CONFIG.personal.experience,
      accent: "text-[#00FFF0]",
    },
    {
      icon: MapPin,
      label: "Location",
      value: PORTFOLIO_CONFIG.personal.location,
      accent: "text-[#8B5CF6]",
    },
    {
      icon: Globe2,
      label: "Languages",
      value: PORTFOLIO_CONFIG.personal.languages.join(" / "),
      accent: "text-[#00D4FF]",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0A0A0F] py-24 sm:py-32"
    >
      {/* Subtle Ambient Background */}
      <div
        className="pointer-events-none absolute top-1/4 right-[-10%] h-[420px] w-[420px] rounded-full opacity-15 blur-[130px]"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.45) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow */}
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.25em] text-[#00D4FF] uppercase">
            01 // Identity
          </span>
          <span className="h-[1px] w-12 bg-gradient-to-r from-[#00D4FF] to-transparent" />
        </div>

        <SplitTextReveal
          text={PORTFOLIO_CONFIG.about.heading}
          as="h2"
          className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
        />

        {/* Split-Screen Editorial Layout */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Portrait Holographic Identity Frame */}
          <div ref={frameRef} className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              {/* Outer Orbital Accent Rings */}
              <div
                className="animate-spin-slow pointer-events-none absolute -inset-5 rounded-3xl border border-dashed border-[#00D4FF]/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#00D4FF]/20 via-transparent to-[#8B5CF6]/25 blur-xl"
                aria-hidden="true"
              />

              {/* Glass Portrait Frame */}
              <div className="glass-panel relative overflow-hidden rounded-3xl p-3">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-[#050505]">
                  <Image
                    src={PORTFOLIO_CONFIG.personal.photoPath}
                    alt="Pasam Balaji — AI/ML Developer"
                    fill
                    sizes="(max-width: 768px) 90vw, 420px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    priority={false}
                  />
                  {/* Subtle dark cinematic gradient at bottom for HUD legibility */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#00D4FF]/10 opacity-75" />

                  {/* Corner HUD reticles */}
                  <div className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[#00FFF0]/70" />
                  <div className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-[#00FFF0]/70" />

                  <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between">
                    <div>
                      <p className="font-display text-lg font-semibold text-white">
                        {PORTFOLIO_CONFIG.personal.name}
                      </p>
                      <p className="font-mono text-xs text-[#00D4FF]">
                        {PORTFOLIO_CONFIG.personal.title}
                      </p>
                    </div>
                    <span className="rounded-lg border border-[#00FFF0]/30 bg-[#050505]/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#00FFF0] uppercase backdrop-blur-md">
                      Active
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative & Fact Grid */}
          <div className="lg:col-span-7">
            <div className="space-y-6">
              {PORTFOLIO_CONFIG.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  ref={(el) => {
                    textRefs.current[idx] = el;
                  }}
                  className={
                    idx === 0
                      ? "font-display text-xl leading-relaxed font-medium text-white sm:text-2xl"
                      : idx === PORTFOLIO_CONFIG.about.paragraphs.length - 1
                        ? "border-l-2 border-[#00D4FF] pl-5 font-display text-lg leading-relaxed text-[#00FFF0] sm:text-xl"
                        : "text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Verified Identity Metadata Cards */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {facts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="glass-panel glass-panel-hover flex items-start gap-3.5 rounded-2xl p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#050505]">
                      <Icon className={`h-4 w-4 ${fact.accent}`} />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
                        {fact.label}
                      </p>
                      <p className="mt-0.5 font-display text-sm font-medium text-white sm:text-base">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
