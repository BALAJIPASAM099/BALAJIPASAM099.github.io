"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";
import { SplitTextReveal } from "@/components/core/SplitTextReveal";

const AmbientFieldScene = dynamic(
  () => import("@/components/three/AmbientFieldScene").then((mod) => mod.AmbientFieldScene),
  { ssr: false }
);

const ACCENT_MAP = {
  blue: {
    border: "hover:border-[#00D4FF]/50",
    badge: "text-[#00D4FF] border-[#00D4FF]/30 bg-[#00D4FF]/10",
    dot: "bg-[#00D4FF]",
  },
  purple: {
    border: "hover:border-[#8B5CF6]/50",
    badge: "text-[#C4B5FD] border-[#8B5CF6]/30 bg-[#8B5CF6]/10",
    dot: "bg-[#8B5CF6]",
  },
  cyan: {
    border: "hover:border-[#00FFF0]/50",
    badge: "text-[#00FFF0] border-[#00FFF0]/30 bg-[#00FFF0]/10",
    dot: "bg-[#00FFF0]",
  },
};

export function Interests() {
  return (
    <section
      id="interests"
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-32"
    >
      <AmbientFieldScene />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.25em] text-[#00FFF0] uppercase">
            06 // Exploration Radar
          </span>
          <span className="h-[1px] w-12 bg-gradient-to-r from-[#00FFF0] to-transparent" />
        </div>

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SplitTextReveal
            text="Always Exploring What's Next."
            as="h2"
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          />
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0A0A0F]/80 px-4 py-2 font-mono text-xs text-[#A1A1AA]">
            <Compass className="h-3.5 w-3.5 text-[#00D4FF]" />
            <span>Active Research &amp; Learning Interests</span>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PORTFOLIO_CONFIG.interests.map((item, idx) => {
            const style = ACCENT_MAP[item.accent];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className={`glass-panel rounded-3xl p-6 transition-colors duration-300 ${style.border}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase ${style.badge}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                    Exploring
                  </span>
                  <Sparkles className="h-4 w-4 text-white/30" />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#A1A1AA]">{item.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
