"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";
import { useSmoothScroll } from "@/components/core/SmoothScrollProvider";
import { Button, GRADIENT_TEXT, Waveform } from "./ui";

const ROLES = ["AI/ML Developer", "Generative AI Builder", "LLM & RAG Enthusiast"];

function useTypewriter(words: string[]) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(reduce ? words[0] : "");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index % words.length];
    let delay = deleting ? 45 : 85;
    if (!deleting && text === word) delay = 1600;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, reduce]);

  return text;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function SiteHero() {
  const { scrollTo } = useSmoothScroll();
  const role = useTypewriter(ROLES);
  const [first, ...rest] = PORTFOLIO_CONFIG.personal.name.split(" ");

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-[52px]">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="order-2 lg:order-1">
          <motion.p {...fadeUp(0.05)} className="mb-3 text-lg text-white/65">
            Hello, I&apos;m
          </motion.p>
          <motion.h1
            {...fadeUp(0.15)}
            className="font-display text-5xl leading-[1.05] font-bold tracking-tight sm:text-7xl"
          >
            <span className="text-white">{first}</span>{" "}
            <span className={GRADIENT_TEXT}>{rest.join(" ")}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.25)}
            className="mt-5 h-8 font-display text-xl font-semibold text-[#22D3EE] sm:text-2xl"
            aria-label={ROLES[0]}
          >
            {role}
            <span className="caret ml-0.5 inline-block w-[2px] bg-[#22D3EE]">&nbsp;</span>
          </motion.p>

          <motion.p {...fadeUp(0.35)} className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/65">
            AI/ML Developer at {PORTFOLIO_CONFIG.personal.company} with hands-on experience in model
            development, training, evaluation, and fine-tuning. I work with Python, data preprocessing,
            machine learning algorithms, and Generative AI — including LLMs, embeddings, and
            Retrieval-Augmented Generation.
          </motion.p>

          <motion.div {...fadeUp(0.45)} className="mt-8 flex flex-wrap gap-3">
            <Button
              variant="primary"
              href={PORTFOLIO_CONFIG.personal.resumePath}
              download="Pasam_Balaji_Resume.pdf"
            >
              <Download className="h-4 w-4" /> Download Resume
            </Button>
            <Button onClick={() => scrollTo("#projects", { offset: -64 })}>View Projects</Button>
            {PORTFOLIO_CONFIG.contact.githubUrl && (
              <Button href={PORTFOLIO_CONFIG.contact.githubUrl} external>
                GitHub
              </Button>
            )}
            {PORTFOLIO_CONFIG.contact.linkedinUrl && (
              <Button href={PORTFOLIO_CONFIG.contact.linkedinUrl} external>
                LinkedIn
              </Button>
            )}
          </motion.div>

          <motion.div {...fadeUp(0.55)} className="mt-10">
            <Waveform />
          </motion.div>
        </div>

        {/* Portrait with morphing gradient blob */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative h-64 w-64 sm:h-80 sm:w-80">
            <div
              className="blob absolute -inset-5 opacity-90 blur-[2px]"
              style={{
                background:
                  "linear-gradient(135deg, #8B5CF6 0%, #6366F1 30%, #22D3EE 60%, #EC4899 100%)",
              }}
              aria-hidden="true"
            />
            <div
              className="absolute -inset-10 rounded-full opacity-40 blur-3xl"
              style={{ background: "radial-gradient(circle, #8B5CF6 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#0B0A14] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <Image
                src={PORTFOLIO_CONFIG.personal.photoPath}
                alt={`${PORTFOLIO_CONFIG.personal.name} — ${PORTFOLIO_CONFIG.personal.title}`}
                fill
                preload
                sizes="(max-width: 640px) 256px, 320px"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
