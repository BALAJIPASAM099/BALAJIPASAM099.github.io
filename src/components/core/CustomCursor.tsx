"use client";

import React, { useEffect, useRef, useState } from "react";
import { useHasFinePointer, usePrefersReducedMotion } from "@/components/core/useClientMedia";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const finePointer = useHasFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;

  const [label, setLabel] = useState<string>("");
  const [cursorMode, setCursorMode] = useState<"default" | "pointer" | "text">("default");

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("custom-cursor-active");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;
    let visible = false;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!visible) {
        visible = true;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest<HTMLElement>(
        "a, button, [data-cursor], input, textarea, [role='button']"
      );

      if (interactiveEl) {
        const customText = interactiveEl.getAttribute("data-cursor-text");
        if (customText) {
          setLabel(customText);
          setCursorMode("text");
        } else {
          setLabel("");
          setCursorMode("pointer");
        }
      } else {
        setLabel("");
        setCursorMode("default");
      }
    };

    const onMouseLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      {/* Inner core dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#00FFF0] opacity-0 transition-opacity duration-200"
        style={{
          boxShadow: "0 0 12px rgba(0, 255, 240, 0.8)",
          willChange: "transform",
        }}
      />
      {/* Outer tracking ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border opacity-0 transition-[width,height,margin,border-color,background-color] duration-200 ${
          cursorMode === "text"
            ? "-ml-10 -mt-10 h-20 w-20 border-[#00D4FF]/60 bg-[#00D4FF]/10 backdrop-blur-sm"
            : cursorMode === "pointer"
              ? "-ml-6 -mt-6 h-12 w-12 border-[#00D4FF]/70 bg-[#00D4FF]/5"
              : "-ml-4 -mt-4 h-8 w-8 border-white/25"
        }`}
        style={{ willChange: "transform" }}
      >
        {label ? (
          <span className="font-mono text-[10px] tracking-wider text-[#00FFF0] uppercase">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
