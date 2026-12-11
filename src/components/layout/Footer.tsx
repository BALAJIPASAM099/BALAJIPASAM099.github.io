"use client";

import React, { useSyncExternalStore } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/core/BrandIcons";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";
import { useSmoothScroll } from "@/components/core/SmoothScrollProvider";

const FOOTER_NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Interests", href: "#interests" },
  { label: "Contact", href: "#contact" },
];

const noopSubscribe = () => () => {};

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollTo(href, { offset: -72 });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#050505] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          {/* Left Identity */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#0A0A0F] font-display text-sm font-bold text-white">
                PB
              </span>
              <p className="font-display text-lg font-medium text-white">
                Designed &amp; Developed by {PORTFOLIO_CONFIG.personal.name}.
              </p>
            </div>
            <p className="mt-3 bg-gradient-to-r from-[#00D4FF] via-[#00FFF0] to-[#8B5CF6] bg-clip-text font-display text-sm tracking-wide text-transparent">
              Building Intelligence. Shaping Tomorrow.
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNav(e, item.href)}
                className="text-sm text-[#A1A1AA] transition-colors hover:text-[#00D4FF]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#A1A1AA]">
            © {year} {PORTFOLIO_CONFIG.personal.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#00D4FF]" />
              <span>{PORTFOLIO_CONFIG.contact.email}</span>
            </a>

            {PORTFOLIO_CONFIG.contact.linkedinUrl ? (
              <a
                href={PORTFOLIO_CONFIG.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#00D4FF]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : (
              null
            )}

            {PORTFOLIO_CONFIG.contact.githubUrl ? (
              <a
                href={PORTFOLIO_CONFIG.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#00FFF0]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : (
              null
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
