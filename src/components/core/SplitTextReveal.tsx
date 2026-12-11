"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  mode?: "words" | "chars";
  triggerOnMount?: boolean;
  delay?: number;
  stagger?: number;
}

export function SplitTextReveal({
  text,
  as: Tag = "h2",
  className = "",
  mode = "words",
  triggerOnMount = false,
  delay = 0,
  stagger = 0.035,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = el.querySelectorAll<HTMLElement>("[data-split-unit]");

    if (prefersReducedMotion || targets.length === 0) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      if (triggerOnMount) {
        gsap.fromTo(
          targets,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            stagger,
            delay,
          }
        );
      } else {
        gsap.fromTo(
          targets,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            stagger,
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [delay, stagger, triggerOnMount, text]);

  const words = text.split(" ");

  return (
    <Tag ref={containerRef as React.RefObject<never>} className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block overflow-hidden align-bottom">
          {mode === "chars" ? (
            <span className="inline-block">
              {word.split("").map((char, cIdx) => (
                <span
                  key={`${char}-${cIdx}`}
                  data-split-unit
                  className="inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
            </span>
          ) : (
            <span data-split-unit className="inline-block will-change-transform">
              {word}
            </span>
          )}
          {wIdx < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </Tag>
  );
}
