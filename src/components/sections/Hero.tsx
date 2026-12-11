"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Download, Sparkles } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";
import { MagneticButton } from "@/components/core/MagneticButton";
import { SplitTextReveal } from "@/components/core/SplitTextReveal";
import { useSmoothScroll } from "@/components/core/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-64 w-64 animate-pulse rounded-full border border-[#00D4FF]/20 bg-[#00D4FF]/5 blur-xl" />
      </div>
    ),
  }
);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualWrapRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const visual = visualWrapRef.current;
    if (!section || !visual) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(visual, {
        y: 36,
        force3D: true,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#050505] pt-24 pb-16 md:pb-24"
    >
      {/* Ambient Radial Lighting */}
      <div
        className="pointer-events-none absolute -top-40 left-[-10%] h-[520px] w-[520px] rounded-full opacity-25 blur-[130px]"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.45) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-8%] bottom-[-15%] h-[560px] w-[560px] rounded-full opacity-20 blur-[140px]"
        style={{
          background: "radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle architectural grid */}
      <div
        className="neural-grid-bg pointer-events-none absolute inset-0 opacity-60"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Editorial Content */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0A0A0F]/80 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00FFF0] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00FFF0]" />
            </span>
            <span className="font-mono text-xs tracking-widest text-[#00D4FF] uppercase">
              {PORTFOLIO_CONFIG.hero.secondaryHeading}
            </span>
            <span className="text-white/20">•</span>
            <span className="font-mono text-xs text-[#A1A1AA]">
              {PORTFOLIO_CONFIG.personal.company}
            </span>
          </div>

          <SplitTextReveal
            text={PORTFOLIO_CONFIG.hero.mainHeading}
            as="h1"
            mode="words"
            triggerOnMount
            delay={0.05}
            stagger={0.06}
            className="font-display text-4xl leading-[1.03] font-bold tracking-tight text-white sm:text-6xl xl:text-7xl"
          />

          <div className="mt-6 space-y-1">
            <p className="font-display text-2xl font-medium tracking-tight text-white/95 sm:text-3xl lg:text-4xl">
              {PORTFOLIO_CONFIG.hero.statementTop}
            </p>
            <p className="bg-gradient-to-r from-[#00D4FF] via-[#00FFF0] to-[#8B5CF6] bg-clip-text font-display text-2xl font-semibold tracking-tight text-transparent sm:text-3xl lg:text-4xl">
              {PORTFOLIO_CONFIG.hero.statementBottom}
            </p>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {PORTFOLIO_CONFIG.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => scrollTo("#projects", { offset: -72 })}
              cursorText="Explore"
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#00D4FF] via-[#00FFF0] to-[#8B5CF6] p-[1px] shadow-[0_0_32px_rgba(0,212,255,0.22)] transition-shadow hover:shadow-[0_0_45px_rgba(0,212,255,0.42)]"
            >
              <span className="flex items-center gap-2.5 rounded-[15px] bg-[#050505]/90 px-6 py-3.5 font-display text-sm font-medium tracking-wide text-white transition-colors group-hover:bg-[#050505]/65 sm:px-7">
                <Sparkles className="h-4 w-4 text-[#00FFF0]" />
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO_CONFIG.personal.resumePath}
              download="Pasam_Balaji_Resume.pdf"
              cursorText="PDF"
              className="group rounded-2xl border border-white/15 bg-[#0A0A0F]/80 px-6 py-3.5 font-display text-sm font-medium tracking-wide text-white backdrop-blur-md transition-all hover:border-[#00D4FF]/60 hover:bg-[#00D4FF]/10 sm:px-7"
            >
              <Download className="mr-2.5 h-4 w-4 text-[#00D4FF] transition-transform group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </MagneticButton>
          </div>

          {/* Subtle Metadata Bar */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 font-mono text-xs text-[#A1A1AA]">
            <span>LOC: {PORTFOLIO_CONFIG.personal.location}</span>
            <span className="hidden text-white/20 sm:inline">/</span>
            <span>EXP: {PORTFOLIO_CONFIG.personal.experience}</span>
            <span className="hidden text-white/20 sm:inline">/</span>
            <span>FOCUS: ML • LLMs • RAG</span>
          </div>
        </div>

        {/* Right Interactive 3D Neural Core + Holographic Portrait */}
        <div
          ref={visualWrapRef}
          className="order-1 relative flex h-[380px] w-full items-center justify-center sm:h-[460px] lg:order-2 lg:col-span-5 lg:h-[580px]"
        >
          {/* Ambient Halo behind 3D Sphere */}
          <div
            className="animate-pulse-slow pointer-events-none absolute h-72 w-72 rounded-full opacity-40 blur-[90px] sm:h-96 sm:w-96"
            style={{
              background:
                "radial-gradient(circle, rgba(0,212,255,0.4) 0%, rgba(139,92,246,0.28) 60%, transparent 100%)",
            }}
            aria-hidden="true"
          />

          {/* 3D WebGL Neural Core — radial mask dissolves the canvas edges into the page */}
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage:
                "radial-gradient(closest-side at 50% 50%, #000 55%, rgba(0,0,0,0.6) 75%, transparent 100%)",
              maskImage:
                "radial-gradient(closest-side at 50% 50%, #000 55%, rgba(0,0,0,0.6) 75%, transparent 100%)",
            }}
          >
            <HeroScene />
          </div>

          {/* Circular holographic portrait floating in the neural core */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="group relative">
              {/* Slow rotating gradient ring */}
              <div
                className="animate-spin-slow pointer-events-none absolute -inset-[6px] rounded-full opacity-90"
                style={{
                  background:
                    "conic-gradient(from 0deg, #00D4FF, #8B5CF6, #00FFF0, #00D4FF)",
                }}
                aria-hidden="true"
              />
              {/* Soft outer glow */}
              <div
                className="pointer-events-none absolute -inset-6 rounded-full opacity-60 blur-2xl transition-opacity duration-700 group-hover:opacity-90"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,212,255,0.45) 0%, rgba(139,92,246,0.3) 55%, transparent 75%)",
                }}
                aria-hidden="true"
              />
              <div className="relative h-52 w-52 overflow-hidden rounded-full border-[3px] border-[#050505] bg-[#0A0A0F] shadow-[0_25px_70px_rgba(0,0,0,0.75)] sm:h-64 sm:w-64 lg:h-72 lg:w-72">
                <Image
                  src={PORTFOLIO_CONFIG.personal.photoPath}
                  alt="Pasam Balaji — AI/ML Developer"
                  fill
                  preload
                  sizes="(max-width: 640px) 208px, (max-width: 1024px) 256px, 288px"
                  className="scale-[1.08] object-cover object-[50%_18%] brightness-[0.97] contrast-[1.04] saturate-[1.05] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.13]"
                />
                {/* Tint the bright studio backdrop toward the site palette */}
                <div
                  className="pointer-events-none absolute inset-0 mix-blend-multiply"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 38%, transparent 42%, rgba(0,212,255,0.18) 70%, rgba(20,16,48,0.55) 100%)",
                  }}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050505]/70 to-transparent" />
              </div>
            </div>

            {/* Name tag */}
            <div className="glass-panel relative z-10 -mt-5 flex items-center gap-2.5 rounded-full px-4 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00FFF0] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00FFF0]" />
              </span>
              <span className="font-display text-sm font-semibold tracking-wide text-white">
                {PORTFOLIO_CONFIG.personal.name}
              </span>
              <span className="text-white/20">|</span>
              <span className="font-mono text-[10px] tracking-wider text-[#00FFF0] uppercase">
                {PORTFOLIO_CONFIG.personal.title}
              </span>
            </div>
          </div>

          {/* Floating HUD Telemetry Tag */}
          <div className="glass-panel pointer-events-none absolute right-2 bottom-2 hidden rounded-xl px-3.5 py-2 sm:block">
            <p className="font-mono text-[10px] tracking-widest text-[#00FFF0] uppercase">
              Neural Core • Interactive 3D
            </p>
            <p className="font-mono text-[10px] text-[#A1A1AA]">Move pointer to orient field</p>
          </div>
        </div>
      </div>

      {/* Bottom fade so ambient glows dissolve into the next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-b from-transparent to-[#050505]"
        aria-hidden="true"
      />

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollTo("#about", { offset: -72 })}
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 md:flex flex-col items-center gap-2 text-[#A1A1AA] transition-colors hover:text-white"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1 group-hover:border-[#00D4FF]/60">
          <ArrowDown className="h-3 w-3 animate-bounce text-[#00D4FF]" />
        </span>
      </button>
    </section>
  );
}
