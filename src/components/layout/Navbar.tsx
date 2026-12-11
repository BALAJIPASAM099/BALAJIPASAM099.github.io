"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { useSmoothScroll } from "@/components/core/SmoothScrollProvider";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(href, { offset: -72 });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? "glass-panel border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
              : "border border-transparent bg-transparent"
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00D4FF]/35 bg-[#0A0A0F]/80 font-display text-sm font-bold tracking-wider text-white transition-colors group-hover:border-[#00FFF0] group-hover:text-[#00FFF0]">
              PB
            </span>
            <span className="hidden font-display text-sm font-medium tracking-wide text-white/90 sm:inline-block">
              Pasam Balaji
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="relative font-sans text-sm text-[#A1A1AA] transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={PORTFOLIO_CONFIG.personal.resumePath}
              download="Pasam_Balaji_Resume.pdf"
              className="hidden items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs text-white transition-all hover:border-[#00D4FF]/60 hover:bg-[#00D4FF]/10 hover:text-[#00FFF0] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0A0A0F]/80 text-white transition-colors hover:border-[#00D4FF]/50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="glass-panel mt-3 rounded-2xl p-5 lg:hidden"
            >
              <ul className="flex flex-col gap-3">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="block rounded-xl px-3 py-2.5 font-display text-base text-[#A1A1AA] transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-white/10 pt-4">
                <a
                  href={PORTFOLIO_CONFIG.personal.resumePath}
                  download="Pasam_Balaji_Resume.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#00D4FF]/40 bg-[#00D4FF]/10 px-4 py-2.5 font-mono text-xs text-[#00FFF0]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
