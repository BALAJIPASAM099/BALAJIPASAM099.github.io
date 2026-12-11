"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Layers } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";
import { SplitTextReveal } from "@/components/core/SplitTextReveal";

export function TechnicalArsenal() {
  const categories = PORTFOLIO_CONFIG.skillCategories;
  const [activeId, setActiveId] = useState<string>(categories[0].id);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const activeCategory = categories.find((c) => c.id === activeId) ?? categories[0];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-32"
    >
      {/* Subtle Ambient Accent */}
      <div
        className="pointer-events-none absolute top-1/2 left-[-10%] h-[460px] w-[460px] -translate-y-1/2 rounded-full opacity-15 blur-[140px]"
        style={{
          background: "radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.25em] text-[#8B5CF6] uppercase">
            02 // Technical Arsenal
          </span>
          <span className="h-[1px] w-12 bg-gradient-to-r from-[#8B5CF6] to-transparent" />
        </div>

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitTextReveal
            text="My Technical Universe."
            as="h2"
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          />
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            A structured ecosystem of programming languages, machine learning methods, deep learning frameworks, and generative AI tooling.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div
          role="tablist"
          aria-label="Technical skill categories"
          className="mt-12 flex flex-wrap gap-2.5"
        >
          {categories.map((cat) => {
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  setActiveId(cat.id);
                  setHoveredSkill(null);
                }}
                className={`relative rounded-xl px-4 py-2.5 font-mono text-xs tracking-wider transition-colors ${
                  isActive ? "text-white" : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTab"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl border border-[#00D4FF]/50 bg-[#0A0A0F] shadow-[0_0_25px_rgba(0,212,255,0.16)]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Orbital Universe + Skill Matrix */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: Interactive Orbital Constellation */}
          <div className="glass-panel relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-3xl p-6 sm:min-h-[440px] lg:col-span-6">
            <div className="neural-grid-bg pointer-events-none absolute inset-0 opacity-40" />

            {/* Concentric Orbital Rings */}
            <div
              className="pointer-events-none absolute h-52 w-52 rounded-full border border-white/10 sm:h-64 sm:w-64"
              aria-hidden="true"
            />
            <div
              className="animate-spin-slow pointer-events-none absolute h-72 w-72 rounded-full border border-dashed border-[#00D4FF]/25 sm:h-88 sm:w-88"
              aria-hidden="true"
            />

            {/* Central Category Core */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-white/15 bg-[#050505]/90 p-4 text-center shadow-[0_0_50px_rgba(0,212,255,0.15)] backdrop-blur-xl sm:h-44 sm:w-44"
              >
                <Cpu className="mb-2 h-5 w-5" style={{ color: activeCategory.accent }} />
                <span className="font-mono text-[10px] tracking-widest text-[#A1A1AA] uppercase">
                  {activeCategory.shortLabel}
                </span>
                <span className="mt-1 font-display text-xs font-semibold tracking-wide text-white sm:text-sm">
                  {activeCategory.label}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Orbiting Skill Nodes (Desktop / Tablet spatial orbit) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`orbit-${activeCategory.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute inset-0 hidden sm:block"
              >
                {activeCategory.skills.map((skill, index) => {
                  const total = activeCategory.skills.length;
                  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
                  const radiusX = total <= 3 ? 33 : 37;
                  const radiusY = total <= 3 ? 33 : 36;
                  const left = (50 + Math.cos(angle) * radiusX).toFixed(3);
                  const top = (50 + Math.sin(angle) * radiusY).toFixed(3);
                  const isHighlighted = hoveredSkill === skill;

                  return (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: isHighlighted ? 1.1 : 1 }}
                      transition={{ delay: index * 0.05, duration: 0.35 }}
                      style={{ left: `${left}%`, top: `${top}%` }}
                      className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3.5 py-1.5 font-mono text-xs whitespace-nowrap backdrop-blur-md transition-colors ${
                        isHighlighted
                          ? "border-[#00FFF0] bg-[#00D4FF]/20 text-white shadow-[0_0_24px_rgba(0,255,240,0.35)]"
                          : "border-white/15 bg-[#0A0A0F]/90 text-white/90 hover:border-[#00D4FF]/60"
                      }`}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      {skill}
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Active Category Details & All-Categories Overview */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`panel-${activeCategory.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="glass-panel rounded-3xl p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p
                      className="font-mono text-xs tracking-widest uppercase"
                      style={{ color: activeCategory.accent }}
                    >
                      {activeCategory.label}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                      {activeCategory.shortLabel} Stack
                    </h3>
                  </div>
                  <span className="rounded-xl border border-white/10 bg-[#050505] px-3 py-1 font-mono text-xs text-[#A1A1AA]">
                    {activeCategory.skills.length}{" "}
                    {activeCategory.skills.length === 1 ? "Skill" : "Skills"}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {activeCategory.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {activeCategory.skills.map((skill) => {
                    const isHighlighted = hoveredSkill === skill;
                    return (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2 }}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs transition-all ${
                          isHighlighted
                            ? "border-[#00FFF0] bg-[#00D4FF]/15 text-white"
                            : "border-white/10 bg-[#050505]/80 text-white/90 hover:border-[#00D4FF]/50"
                        }`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: activeCategory.accent }}
                        />
                        {skill}
                      </motion.span>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Compact Full Universe Matrix */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wider text-[#A1A1AA] uppercase">
                <Layers className="h-3.5 w-3.5 text-[#00D4FF]" />
                <span>Complete Stack Index</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveId(cat.id)}
                    className={`rounded-2xl border p-3.5 text-left transition-all ${
                      cat.id === activeId
                        ? "border-[#00D4FF]/50 bg-[#00D4FF]/10"
                        : "border-white/8 bg-[#050505]/50 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium text-white">
                        {cat.label}
                      </span>
                      <span className="font-mono text-[10px] text-[#A1A1AA]">
                        {cat.skills.length}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#A1A1AA]">
                      {cat.skills.join(" • ")}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
