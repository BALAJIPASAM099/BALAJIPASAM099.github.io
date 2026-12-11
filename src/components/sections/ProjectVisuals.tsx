"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Database,
  ShieldCheck,
  AlertTriangle,
  QrCode,
  MessageSquareWarning,
  Smartphone,
  FileText,
  Sparkles,
  GitBranch,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* 1. NEUROSQL — FUTURISTIC DATABASE & FLOATING SQL QUERY VISUALIZER          */
/* -------------------------------------------------------------------------- */

const NEUROSQL_DEMOS = [
  {
    id: "orders",
    prompt: "Show top customers by total order value this quarter",
    tables: ["customers", "orders"],
    sql: [
      "SELECT c.name, SUM(o.amount) AS total_spent",
      "FROM customers c",
      "JOIN orders o ON c.id = o.customer_id",
      "GROUP BY c.name",
      "ORDER BY total_spent DESC LIMIT 5;",
    ],
  },
  {
    id: "region",
    prompt: "List active subscribers in Andhra Pradesh",
    tables: ["users", "subscriptions"],
    sql: [
      "SELECT u.full_name, s.plan_tier",
      "FROM users u",
      "JOIN subscriptions s ON u.id = s.user_id",
      "WHERE u.region = 'Andhra Pradesh' AND s.status = 'active';",
    ],
  },
  {
    id: "inventory",
    prompt: "Find products with stock below threshold",
    tables: ["products", "warehouses"],
    sql: [
      "SELECT p.sku, p.title, w.quantity",
      "FROM products p",
      "JOIN warehouses w ON p.id = w.product_id",
      "WHERE w.quantity < p.reorder_level;",
    ],
  },
];

export function NeuroSQLVisual() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = NEUROSQL_DEMOS[selectedIdx];

  return (
    <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-[#00D4FF]/20 bg-[#050505]/95 p-5 sm:p-6">
      <div className="neural-grid-bg pointer-events-none absolute inset-0 opacity-45" />

      {/* Top HUD */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Database className="h-4 w-4 text-[#00D4FF]" />
          <span className="font-mono text-[11px] tracking-wider text-[#00D4FF] uppercase">
            NL → SQL Synthesis Pipeline
          </span>
        </div>
        <div className="flex gap-1.5">
          {NEUROSQL_DEMOS.map((demo, idx) => (
            <button
              key={demo.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                idx === selectedIdx
                  ? "border-[#00FFF0]/60 bg-[#00D4FF]/15 text-[#00FFF0]"
                  : "border-white/10 bg-white/5 text-[#A1A1AA] hover:text-white"
              }`}
            >
              Query {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Schema Nodes & Flow */}
      <div className="relative z-10 my-5 space-y-4">
        {/* Natural Language Input */}
        <div className="rounded-xl border border-white/10 bg-[#0A0A0F]/90 p-3.5">
          <p className="font-mono text-[10px] tracking-widest text-[#A1A1AA] uppercase">
            Natural Language Input
          </p>
          <AnimatePresence mode="wait">
            <motion.p
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="mt-1 font-sans text-sm text-white"
            >
              &ldquo;{current.prompt}&rdquo;
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Floating Schema Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] text-[#A1A1AA]">SCHEMA CONTEXT:</span>
          {current.tables.map((tbl) => (
            <motion.span
              key={tbl}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-2.5 py-1 font-mono text-[11px] text-[#C4B5FD]"
            >
              <GitBranch className="h-3 w-3" />
              {tbl}
            </motion.span>
          ))}
        </div>

        {/* Generated SQL Block */}
        <div className="relative overflow-hidden rounded-xl border border-[#00D4FF]/30 bg-[#060910] p-4 shadow-[0_0_30px_rgba(0,212,255,0.08)]">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-widest text-[#00FFF0] uppercase">
              Generated SQL
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#00FFF0]" />
          </div>
          <AnimatePresence mode="wait">
            <motion.pre
              key={`sql-${current.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-x-auto font-mono text-xs leading-relaxed text-[#E2E8F0]"
            >
              {current.sql.map((line, idx) => (
                <div key={idx} className="whitespace-pre">
                  <span className="mr-3 text-white/25 select-none">{idx + 1}</span>
                  <span className="text-[#00D4FF]">{line.split(" ")[0]}</span>{" "}
                  <span>{line.slice(line.indexOf(" ") + 1)}</span>
                </div>
              ))}
            </motion.pre>
          </AnimatePresence>
        </div>
      </div>

      <p className="relative z-10 font-mono text-[10px] text-[#A1A1AA]">
        Interactive concept preview • Intent parsing → Schema alignment → SQL generation
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. TRUSYSHIELD AI — DIGITAL GUARDIAN CYBERSECURITY VISUALIZER             */
/* -------------------------------------------------------------------------- */

const SHIELD_SCENARIOS = [
  {
    id: "upi",
    channel: "UPI Request",
    icon: Smartphone,
    sample: "Collect Request: ₹4,999 — 'Verify to claim cashback reward'",
    signal: "Urgency + Reward Lure Pattern Detected",
    guidanceEn: "Never enter your UPI PIN to receive money.",
    guidanceTe: "డబ్బు స్వీకరించడానికి ఎప్పుడూ UPI PIN నమోదు చేయవద్దు.",
  },
  {
    id: "sms",
    channel: "SMS Alert",
    icon: MessageSquareWarning,
    sample: "Your KYC is suspended. Tap short-link to update immediately.",
    signal: "Suspicious Domain + Account Threat Pattern",
    guidanceEn: "Avoid tapping unverified links; verify via official bank app.",
    guidanceTe: "ధృవీకరించని లింక్‌లపై క్లిక్ చేయవద్దు; అధికారిక యాప్‌లో తనిఖీ చేయండి.",
  },
  {
    id: "qr",
    channel: "QR Payload",
    icon: QrCode,
    sample: "upi://pay?pa=unknown-merchant@upi&am=2500&mode=02",
    signal: "Outgoing Payment URI Disguised as Refund",
    guidanceEn: "Scanning a QR code initiates outgoing payment, never a refund.",
    guidanceTe: "QR కోడ్ స్కాన్ చేయడం చెల్లింపు కోసం మాత్రమే, రీఫండ్ కోసం కాదు.",
  },
];

export function TrusyShieldVisual() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [lang, setLang] = useState<"en" | "te">("en");
  const current = SHIELD_SCENARIOS[scenarioIdx];
  const ChannelIcon = current.icon;

  return (
    <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-[#8B5CF6]/25 bg-[#050505]/95 p-5 sm:p-6">
      {/* Animated vertical scanner sweep */}
      <div
        className="animate-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#00FFF0]/10 to-transparent"
        aria-hidden="true"
      />

      {/* Top Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#00FFF0]" />
          <span className="font-mono text-[11px] tracking-wider text-[#00FFF0] uppercase">
            Digital Guardian HUD
          </span>
        </div>

        {/* Language Toggle */}
        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0A0A0F] p-0.5">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition-colors ${
              lang === "en" ? "bg-[#00D4FF]/20 text-[#00FFF0]" : "text-[#A1A1AA]"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang("te")}
            className={`rounded-md px-2 py-0.5 font-mono text-[10px] transition-colors ${
              lang === "te" ? "bg-[#8B5CF6]/25 text-[#E9D5FF]" : "text-[#A1A1AA]"
            }`}
          >
            తెలుగు
          </button>
        </div>
      </div>

      {/* Center Shield & Channel Selector */}
      <div className="relative z-10 my-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
        {/* Shield Radar Core */}
        <div className="flex flex-col items-center justify-center sm:col-span-4">
          <div className="relative flex h-28 w-28 items-center justify-center">
            <span className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-[#00D4FF]/40" />
            <span className="animate-pulse-slow absolute inset-2.5 rounded-full border border-[#8B5CF6]/45" />
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00FFF0]/40 bg-[#0A0A0F] shadow-[0_0_30px_rgba(0,255,240,0.2)]">
              <ShieldCheck className="h-8 w-8 text-[#00FFF0]" />
            </div>
          </div>
          <span className="mt-2 font-mono text-[10px] tracking-widest text-[#A1A1AA] uppercase">
            Risk Shield Active
          </span>
        </div>

        {/* Scenario Inspector */}
        <div className="space-y-3 sm:col-span-8">
          <div className="flex flex-wrap gap-1.5">
            {SHIELD_SCENARIOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setScenarioIdx(idx)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                  idx === scenarioIdx
                    ? "border-[#8B5CF6]/70 bg-[#8B5CF6]/20 text-white"
                    : "border-white/10 bg-white/5 text-[#A1A1AA] hover:text-white"
                }`}
              >
                {item.channel}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-${lang}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-2.5 rounded-xl border border-white/10 bg-[#0A0A0F]/90 p-3.5"
            >
              <div className="flex items-start gap-2.5">
                <ChannelIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                <p className="font-mono text-xs text-white/90">{current.sample}</p>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 py-1.5">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                <span className="font-mono text-[11px] text-amber-200">{current.signal}</span>
              </div>
              <p className="text-xs leading-relaxed text-[#00FFF0]">
                {lang === "en" ? current.guidanceEn : current.guidanceTe}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="relative z-10 font-mono text-[10px] text-[#A1A1AA]">
        Interactive concept preview • Multilingual fraud risk guidance (UPI • SMS • QR)
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. RAG CHATBOT — KNOWLEDGE GRAPH & EMBEDDING RETRIEVAL VISUALIZER          */
/* -------------------------------------------------------------------------- */

const RAG_TOPICS = [
  {
    id: "policy",
    query: "How does semantic retrieval improve domain Q&A accuracy?",
    chunks: ["Doc #04: Chunking Policy", "Doc #11: Dense Embeddings", "Doc #19: Context Grounding"],
    response:
      "Dense embeddings map domain passages into vector space so top-k relevant context is injected into the LLM prompt prior to synthesis.",
  },
  {
    id: "indexing",
    query: "Which knowledge sources are linked during inference?",
    chunks: ["PDF Knowledge Base", "Domain FAQ Corpus", "Vector Index Store"],
    response:
      "Incoming user queries are embedded and matched against indexed domain chunks, constraining generated answers to retrieved evidence.",
  },
];

export function RagKnowledgeVisual() {
  const [topicIdx, setTopicIdx] = useState(0);
  const current = RAG_TOPICS[topicIdx];

  return (
    <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-[#00FFF0]/20 bg-[#050505]/95 p-5 sm:p-6">
      <div className="neural-grid-bg pointer-events-none absolute inset-0 opacity-40" />

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#00D4FF]" />
          <span className="font-mono text-[11px] tracking-wider text-[#00D4FF] uppercase">
            3D Knowledge Graph &amp; RAG Flow
          </span>
        </div>
        <div className="flex gap-1.5">
          {RAG_TOPICS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTopicIdx(idx)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                idx === topicIdx
                  ? "border-[#00FFF0]/60 bg-[#00FFF0]/15 text-[#00FFF0]"
                  : "border-white/10 bg-white/5 text-[#A1A1AA] hover:text-white"
              }`}
            >
              Flow {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Knowledge Graph Diagram */}
      <div className="relative z-10 my-4 space-y-3.5">
        {/* Query Node */}
        <div className="rounded-xl border border-white/10 bg-[#0A0A0F]/90 p-3">
          <p className="font-mono text-[10px] text-[#A1A1AA] uppercase">User Query</p>
          <p className="mt-1 text-xs font-medium text-white sm:text-sm">{current.query}</p>
        </div>

        {/* Interconnected Retrieved Document Chunks */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {current.chunks.map((chunk, i) => (
            <motion.div
              key={`${current.id}-${chunk}`}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-2 rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 p-2.5"
            >
              <FileText className="h-3.5 w-3.5 shrink-0 text-[#00FFF0]" />
              <span className="font-mono text-[11px] text-white/90">{chunk}</span>
            </motion.div>
          ))}
        </div>

        {/* Grounded LLM Output */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`rag-out-${current.id}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="rounded-xl border border-[#00FFF0]/30 bg-[#060C12] p-3.5"
          >
            <p className="font-mono text-[10px] tracking-widest text-[#00FFF0] uppercase">
              Context-Grounded Response
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E2E8F0]">{current.response}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="relative z-10 font-mono text-[10px] text-[#A1A1AA]">
        Interactive preview • Embeddings → Semantic retrieval → Grounded LLM synthesis
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. PREPIQ — PLACEMENT READINESS & RESUME-TO-JD MATCH VISUALIZER            */
/* -------------------------------------------------------------------------- */

const PREPIQ_TRACKS = [
  {
    id: "readiness",
    label: "Readiness",
    score: 84,
    summary: "Weighted readiness across aptitude, coding judge, resume, and AI mock interviews.",
    metrics: [
      { name: "Aptitude", val: "88%" },
      { name: "Coding", val: "82%" },
      { name: "Interview", val: "81%" },
    ],
  },
  {
    id: "match",
    label: "JD Match",
    score: 89,
    summary: "Semantic skill-gap analysis matching uploaded PDF resumes against target job roles.",
    metrics: [
      { name: "Python / SQL", val: "Matched" },
      { name: "RAG / LLMs", val: "Matched" },
      { name: "Docker", val: "Matched" },
    ],
  },
];

export function PrepIQVisual() {
  const [trackIdx, setTrackIdx] = useState(0);
  const current = PREPIQ_TRACKS[trackIdx];

  return (
    <div className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-[#8B5CF6]/25 bg-[#050505]/95 p-5 sm:p-6">
      <div className="neural-grid-bg pointer-events-none absolute inset-0 opacity-40" />

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-[#8B5CF6]" />
          <span className="font-mono text-[11px] tracking-wider text-[#A78BFA] uppercase">
            Placement Readiness Engine
          </span>
        </div>
        <div className="flex gap-1.5">
          {PREPIQ_TRACKS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTrackIdx(idx)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors ${
                idx === trackIdx
                  ? "border-[#8B5CF6]/70 bg-[#8B5CF6]/20 text-white"
                  : "border-white/10 bg-white/5 text-[#A1A1AA] hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Score & Breakdown */}
      <div className="relative z-10 my-4 space-y-3.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="space-y-3"
          >
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0A0A0F]/90 p-3.5">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-[#A1A1AA] uppercase">
                  Composite Score
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/85">{current.summary}</p>
              </div>
              <div className="ml-4 shrink-0 text-right">
                <span className="font-display text-3xl font-bold text-[#00FFF0]">
                  {current.score}
                </span>
                <span className="block font-mono text-[10px] text-[#A1A1AA]">/ 100</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {current.metrics.map((m) => (
                <div
                  key={m.name}
                  className="rounded-xl border border-[#00D4FF]/25 bg-[#00D4FF]/10 p-2.5 text-center"
                >
                  <p className="font-mono text-[10px] text-[#A1A1AA] uppercase">{m.name}</p>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#00FFF0]">{m.val}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="relative z-10 font-mono text-[10px] text-[#A1A1AA]">
        Interactive preview • Resume analysis · Coding judge · AI mock interviews
      </p>
    </div>
  );
}
