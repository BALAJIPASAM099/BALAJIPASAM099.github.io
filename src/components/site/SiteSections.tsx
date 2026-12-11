"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, Phone, Briefcase, MapPin } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/core/BrandIcons";
import {
  NeuroSQLVisual,
  PrepIQVisual,
  RagKnowledgeVisual,
  TrusyShieldVisual,
} from "@/components/sections/ProjectVisuals";
import { Button, Card, Pill, Reveal, SectionHeading } from "./ui";

const C = PORTFOLIO_CONFIG;

function Section({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

/* ---------------------------------- About --------------------------------- */

export function SiteAbout() {
  const stats = [
    { value: "6 Months", label: `AI/ML Developer at ${C.personal.company}` },
    { value: `${C.projects.length}`, label: "AI projects built" },
  ];
  return (
    <Section id="about">
      <SectionHeading eyebrow="About me" title="Building practical AI, one model at a time" />
      <Reveal>
        <Card className="p-6 sm:p-7">
          <p className="text-[16px] leading-relaxed text-white/70">
            I&apos;m {C.personal.name}, a Computer Science graduate from Sri Venkateswara College of
            Engineering &amp; Technology, Chittoor, based in {C.personal.location}. I currently work as an
            AI/ML Developer at {C.personal.company}, where I develop, train, evaluate, and fine-tune
            machine learning models. I enjoy working with Large Language Models and RAG systems, and
            improving model performance through experimentation.
          </p>
        </Card>
      </Reveal>
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <Card className="h-full p-6">
              <p className="font-display text-3xl font-bold text-[#22D3EE]">{s.value}</p>
              <p className="mt-2 text-sm text-white/65">{s.label}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* --------------------------------- Skills --------------------------------- */

const titleCase = (s: string) =>
  s
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bAi\b/g, "AI");

export function SiteSkills() {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="Technical skills" title="Tools I work with" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {C.skillCategories.map((cat, i) => (
          <Reveal key={cat.id} delay={(i % 3) * 0.08}>
            <Card className="h-full p-6">
              <h3 className="mb-4 font-display text-lg font-bold text-[#A78BFA]">{titleCase(cat.label)}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------- Experience ------------------------------- */

export function SiteExperience() {
  const e = C.experience;
  return (
    <Section id="experience">
      <SectionHeading eyebrow="Experience" title="Where I've worked" />
      <div className="relative pl-8">
        <span className="absolute top-2 bottom-2 left-[5px] w-px bg-gradient-to-b from-[#8B5CF6] via-[#22D3EE]/60 to-transparent" />
        <Reveal>
          <span className="absolute top-8 left-0 h-3 w-3 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#22D3EE] shadow-[0_0_14px_rgba(34,211,238,0.8)]" />
          <Card className="p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-xl font-bold text-white">{e.position}</h3>
                <p className="mt-1 text-white/60">{e.company}</p>
              </div>
              <span className="rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-3 py-1 text-sm text-[#22D3EE]">
                {e.duration}
              </span>
            </div>
            <ul className="mt-5 space-y-2.5">
              {e.responsibilities.map((r) => (
                <li key={r} className="flex gap-3 text-[15px] leading-relaxed text-white/75">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]" />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {e.focusAreas.map((f) => (
                <Pill key={f}>{f}</Pill>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}

/* -------------------------------- Projects -------------------------------- */

const VISUALS = {
  neurosql: NeuroSQLVisual,
  trusyshield: TrusyShieldVisual,
  rag: RagKnowledgeVisual,
  prepiq: PrepIQVisual,
} as const;

export function SiteProjects() {
  return (
    <Section id="projects">
      <SectionHeading eyebrow="Projects" title="Things I've built" />
      <div className="space-y-7">
        {C.projects.map((p, i) => {
          const Visual = VISUALS[p.visualType];
          const flip = i % 2 === 1;
          return (
            <Reveal key={p.id}>
              <Card className="grid grid-cols-1 items-center gap-6 p-5 sm:p-6 lg:grid-cols-2 lg:gap-8">
                <div
                  className={`relative h-[300px] overflow-hidden rounded-xl border border-white/10 sm:h-[340px] ${
                    flip ? "lg:order-2" : ""
                  }`}
                >
                  <Visual />
                </div>
                <div className={flip ? "lg:order-1" : ""}>
                  <h3 className="font-display text-2xl font-bold text-white">{p.title}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-white/65">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.technologies.map((t) => (
                      <Pill key={t}>{t}</Pill>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.liveUrl && (
                      <Button variant="primary" href={p.liveUrl} external>
                        Live Demo ↗
                      </Button>
                    )}
                    {p.githubUrl ? (
                      <Button href={p.githubUrl} external>
                        <GitHubIcon className="h-4 w-4" /> GitHub
                      </Button>
                    ) : (
                      <Button disabled title={p.statusNote}>
                        <GitHubIcon className="h-4 w-4" /> Code coming soon
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* --------------------------------- Contact -------------------------------- */

export function SiteContact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(C.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <Section id="contact">
      <div className="mx-auto max-w-3xl text-center">
        <SectionHeading eyebrow="Contact" title="Let's work together" center />
        <Reveal>
          <p className="mx-auto -mt-4 max-w-xl text-[17px] leading-relaxed text-white/65">
            Open to AI/ML and Generative AI roles. Based in {C.personal.location}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="primary" href={`mailto:${C.contact.email}`}>
              <Mail className="h-4 w-4" /> {C.contact.email}
            </Button>
            <Button onClick={copy}>
              {copied ? <Check className="h-4 w-4 text-[#22D3EE]" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy email"}
            </Button>
            <Button href={`tel:${C.contact.phone.replace(/\s/g, "")}`}>
              <Phone className="h-4 w-4" /> {C.contact.phone}
            </Button>
            {C.contact.linkedinUrl && (
              <Button href={C.contact.linkedinUrl} external>
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </Button>
            )}
            {C.contact.githubUrl && (
              <Button href={C.contact.githubUrl} external>
                <GitHubIcon className="h-4 w-4" /> GitHub
              </Button>
            )}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/50">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-4 w-4" /> {C.personal.title} @ {C.personal.company}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {C.personal.location}
            </span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function SiteFooter() {
  const yearRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (yearRef.current) yearRef.current.textContent = String(new Date().getFullYear());
  }, []);
  return (
    <footer className="border-t border-white/[0.08] py-8 text-center text-sm text-white/55">
      © <span ref={yearRef} /> {C.personal.name} · {C.personal.title}
    </footer>
  );
}
