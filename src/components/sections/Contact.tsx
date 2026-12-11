"use client";

import React, { useState } from "react";
import {
  Mail,
  Send,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
  MapPin,
  Copy,
  Check,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/core/BrandIcons";
import { PORTFOLIO_CONFIG } from "@/config/portfolio";
import { SplitTextReveal } from "@/components/core/SplitTextReveal";
import { MagneticButton } from "@/components/core/MagneticButton";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitFeedback =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "sent"; text: string }
  | { type: "not_configured"; text: string }
  | { type: "error"; text: string };

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [feedback, setFeedback] = useState<SubmitFeedback>({ type: "idle" });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `Hi Pasam Balaji,\n\n${form.message}\n\nBest regards,\n${form.name}${
        form.email ? ` (${form.email})` : ""
      }`
    );
    return `mailto:${PORTFOLIO_CONFIG.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.name.trim().length < 2) {
      setFeedback({ type: "error", text: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFeedback({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (form.subject.trim().length < 2) {
      setFeedback({ type: "error", text: "Please enter a subject." });
      return;
    }
    if (form.message.trim().length < 10) {
      setFeedback({
        type: "error",
        text: "Please write a brief message (at least 10 characters).",
      });
      return;
    }

    setFeedback({ type: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { status?: string; message?: string };

      if (res.ok && data.status === "sent") {
        setFeedback({
          type: "sent",
          text: data.message || "Your message has been delivered.",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
      } else if (data.status === "not_configured") {
        setFeedback({
          type: "not_configured",
          text:
            data.message ||
            "Form backend is not configured yet. Please send directly via email.",
        });
      } else {
        setFeedback({
          type: "error",
          text: data.message || "Unable to submit message. Please try emailing directly.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while sending message. Please use the direct email option.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0A0A0F] py-24 sm:py-32"
    >
      {/* Ambient Radial Lighting */}
      <div
        className="pointer-events-none absolute -bottom-28 left-1/2 h-[480px] w-[620px] -translate-x-1/2 rounded-full opacity-20 blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,212,255,0.45) 0%, rgba(139,92,246,0.35) 60%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono text-xs tracking-[0.25em] text-[#00D4FF] uppercase">
            07 // Connect
          </span>
          <span className="h-[1px] w-12 bg-gradient-to-r from-[#00D4FF] to-transparent" />
        </div>

        <SplitTextReveal
          text="Have an Interesting Idea?"
          as="h2"
          className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
        />

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          Let&apos;s connect, exchange ideas, and build something intelligent together.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            {/* Verified Email Card */}
            <div className="glass-panel glass-panel-hover rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#00D4FF]/10">
                    <Mail className="h-4 w-4 text-[#00D4FF]" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                      className="font-display text-base font-medium text-white transition-colors hover:text-[#00FFF0]"
                    >
                      {PORTFOLIO_CONFIG.contact.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#050505] text-[#A1A1AA] transition-colors hover:border-[#00D4FF]/50 hover:text-white"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#00FFF0]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10">
                    <LinkedInIcon className="h-4 w-4 text-[#C4B5FD]" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
                      LinkedIn
                    </p>
                    {PORTFOLIO_CONFIG.contact.linkedinUrl ? (
                      <a
                        href={PORTFOLIO_CONFIG.contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-display text-base font-medium text-white hover:text-[#00D4FF]"
                      >
                        <span>Connect on LinkedIn</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <p className="font-mono text-xs text-[#A1A1AA]">
                        Available on request
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* GitHub Card */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00FFF0]/30 bg-[#00FFF0]/10">
                    <GitHubIcon className="h-4 w-4 text-[#00FFF0]" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
                      GitHub
                    </p>
                    {PORTFOLIO_CONFIG.contact.githubUrl ? (
                      <a
                        href={PORTFOLIO_CONFIG.contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-display text-base font-medium text-white hover:text-[#00FFF0]"
                      >
                        <span>View GitHub Profile</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <p className="font-mono text-xs text-[#A1A1AA]">
                        Repositories coming soon
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#050505]">
                  <MapPin className="h-4 w-4 text-[#00D4FF]" />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
                    Based In
                  </p>
                  <p className="font-display text-base font-medium text-white">
                    {PORTFOLIO_CONFIG.personal.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-colors focus:border-[#00D4FF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-colors focus:border-[#00D4FF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="AI/ML Collaboration, Opportunity, or Idea"
                  className="w-full rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-colors focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs tracking-wider text-[#A1A1AA] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Share what you're building or would like to discuss..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#050505]/90 px-4 py-3 text-sm text-white placeholder-[#A1A1AA]/50 transition-colors focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              {/* Honest Submission Feedback */}
              {feedback.type === "sent" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#00FFF0]/40 bg-[#00FFF0]/10 p-4 text-sm text-[#00FFF0]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feedback.text}</span>
                </div>
              )}

              {feedback.type === "not_configured" && (
                <div
                  role="status"
                  className="space-y-3 rounded-xl border border-amber-400/35 bg-amber-400/10 p-4 text-sm text-amber-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>{feedback.text}</span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 rounded-lg border border-amber-300/40 bg-[#050505]/80 px-3.5 py-2 font-mono text-xs text-white transition-colors hover:border-[#00D4FF]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#00D4FF]" />
                    <span>Open in Email App ({PORTFOLIO_CONFIG.contact.email})</span>
                  </a>
                </div>
              )}

              {feedback.type === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <MagneticButton
                  type="submit"
                  disabled={feedback.type === "submitting"}
                  cursorText="Send"
                  className="rounded-2xl bg-gradient-to-r from-[#00D4FF] via-[#00FFF0] to-[#8B5CF6] p-[1px] disabled:opacity-50"
                >
                  <span className="flex items-center gap-2 rounded-[15px] bg-[#050505]/90 px-6 py-3 font-display text-sm font-medium text-white transition-colors hover:bg-[#050505]/70">
                    <Send className="h-4 w-4 text-[#00FFF0]" />
                    <span>
                      {feedback.type === "submitting" ? "Sending..." : "Send Message"}
                    </span>
                  </span>
                </MagneticButton>

                <a
                  href={buildMailtoHref()}
                  className="font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#00D4FF]"
                >
                  Or email directly →
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
