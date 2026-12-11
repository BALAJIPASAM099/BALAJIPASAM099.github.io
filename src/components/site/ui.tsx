"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export const GRADIENT = "bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]";
export const GRADIENT_TEXT =
  "bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent";

/** Fade-and-rise reveal when an element scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  center = false,
}: {
  eyebrow: string;
  title: string;
  center?: boolean;
}) {
  return (
    <Reveal className={`mb-10 sm:mb-12 ${center ? "text-center" : ""}`}>
      <p className="mb-3 text-xs font-semibold tracking-[0.28em] text-[#22D3EE] uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-sm transition-all duration-300 hover:border-[#8B5CF6]/40 hover:bg-white/[0.06] ${className}`}
    >
      {children}
    </div>
  );
}

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-sm text-white/90 transition-colors hover:border-[#22D3EE]/50 hover:text-white">
      {children}
    </span>
  );
}

type ButtonVariant = "primary" | "ghost";

export function Button({
  href,
  onClick,
  children,
  variant = "ghost",
  external,
  download,
  disabled,
  title,
}: {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  download?: string;
  disabled?: boolean;
  title?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-display text-[15px] font-semibold transition-all duration-300";
  const styles =
    variant === "primary"
      ? `${GRADIENT} text-white shadow-[0_8px_30px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(34,211,238,0.35)]`
      : disabled
        ? "cursor-not-allowed border border-white/10 bg-white/[0.03] text-white/45"
        : "border border-white/12 bg-white/[0.05] text-white hover:-translate-y-0.5 hover:border-[#8B5CF6]/60 hover:bg-white/[0.09]";

  if (href && !disabled) {
    return (
      <a
        href={href}
        className={`${base} ${styles}`}
        title={title}
        download={download}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} disabled={disabled} title={title} className={`${base} ${styles}`}>
      {children}
    </button>
  );
}

/** Animated audio-style waveform bars. */
export function Waveform({ bars = 36 }: { bars?: number }) {
  const heights = Array.from({ length: bars }, (_, i) => {
    const v = Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.55) * 0.4);
    return 0.25 + v * 0.75;
  });
  return (
    <div className="flex h-12 items-center gap-[5px]" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className="wave-bar w-[3px] rounded-full bg-gradient-to-b from-[#22D3EE] to-[#8B5CF6]"
          style={{ height: `${Math.round(h * 44)}px`, animationDelay: `${(i * 0.07).toFixed(2)}s` }}
        />
      ))}
    </div>
  );
}
