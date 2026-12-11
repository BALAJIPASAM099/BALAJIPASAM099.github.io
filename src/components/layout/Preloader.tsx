"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSmoothScroll } from "@/components/core/SmoothScrollProvider";
import { usePrefersReducedMotion } from "@/components/core/useClientMedia";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { stop, start } = useSmoothScroll();
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setVisible(false);
    start();
    onCompleteRef.current();
  }, [start]);

  useEffect(() => {
    if (reducedMotion) {
      const timer = setTimeout(() => {
        setProgress(100);
        finish();
      }, 10);
      return () => clearTimeout(timer);
    }

    stop();

    const startTime = performance.now();
    const duration = 1250;
    let progressRaf = 0;
    let closeTimeout: ReturnType<typeof setTimeout> | null = null;

    const updateProgress = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        progressRaf = requestAnimationFrame(updateProgress);
      } else {
        closeTimeout = setTimeout(() => {
          finish();
        }, 180);
      }
    };

    progressRaf = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(progressRaf);
      if (closeTimeout) clearTimeout(closeTimeout);
      start();
    };
  }, [finish, reducedMotion, start, stop]);

  useEffect(() => {
    if (reducedMotion || !visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = width < 768 ? 22 : 42;
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.65,
      r: Math.random() * 1.6 + 0.8,
    }));

    let rafId = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 212, 255, 0.55)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 140) * 0.25})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [reducedMotion, visible]);

  const waveHeights = [0.35, 0.75, 0.5, 0.95, 0.6, 0.85, 0.4, 0.9, 0.55, 0.7, 0.45];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050505]"
          aria-label="Loading portfolio"
        >
          <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 opacity-75" />

          <div
            className="pointer-events-none absolute h-[380px] w-[380px] rounded-full opacity-25 blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(0,212,255,0.45) 0%, rgba(139,92,246,0.35) 55%, transparent 100%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <div className="mb-8 flex h-8 items-center gap-1.5" aria-hidden="true">
              {waveHeights.map((scale, idx) => (
                <span
                  key={idx}
                  className="animate-sound-bar w-[3px] origin-center rounded-full bg-gradient-to-t from-[#8B5CF6] via-[#00D4FF] to-[#00FFF0]"
                  style={{
                    height: `${Math.round(scale * 28)}px`,
                    animationDelay: `${(idx * 0.08).toFixed(2)}s`,
                  }}
                />
              ))}
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-3xl font-semibold tracking-[0.22em] text-white uppercase sm:text-5xl"
              >
                PASAM BALAJI
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.35em" }}
              animate={{ opacity: 1, letterSpacing: "0.28em" }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="mt-3 font-mono text-xs text-[#00D4FF] uppercase"
            >
              AI / ML DEVELOPER
            </motion.p>

            <div className="mt-10 w-64 sm:w-72">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[#A1A1AA]">
                <span>INITIALIZING NEURAL INTERFACE</span>
                <span className="text-[#00FFF0] tabular-nums">{progress}%</span>
              </div>
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] via-[#00FFF0] to-[#8B5CF6] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={finish}
              className="mt-8 font-mono text-[11px] tracking-widest text-[#A1A1AA] uppercase transition-colors hover:text-white"
            >
              Skip Intro →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
