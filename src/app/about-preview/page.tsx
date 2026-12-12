"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowLeft, RotateCcw } from "lucide-react";

const BIO_P1 =
  "I’m a designer who’s genuinely fascinated by human psychology and the puzzle of building complex systems. I’m not one to just 'move pixels'—I’d much rather dig into the research to make sure we’re tackling the right problems from the start. Whether I’m untangling a complex legacy workflow or architecting something brand new in the AI space, I love teaming up with engineers and PMs to turn a messy shared vision into a polished, user-tested reality that actually works for people.";

const BIO_P2 =
  "For 7 years, I have developed a diverse portfolio of digital products, from Therapy Management, E-learning, point of sale solutions to specialized projects in land acquisition, AI, and government services.";

const TABS = [
  {
    id: "philosophy",
    label: "Philosophy",
    headline: "Human psychology before pixels.",
    body: "I’m genuinely fascinated by human psychology and the puzzle of building complex systems. I’m not one to just 'move pixels'—I’d much rather dig into the research to make sure we’re tackling the right problems from the start.",
  },
  {
    id: "experience",
    label: "7 Years",
    headline: "From legacy workflows to state-scale systems.",
    body: "Over 7 years, I’ve shaped digital products across Therapy Management, E-learning, Point of Sale, land acquisition, AI, and government platforms—turning messy workflows into calm, user-tested realities.",
  },
  {
    id: "craft",
    label: "Craft & AI",
    headline: "Teaming closely with engineers & PMs.",
    body: "Whether untangling an 11-module SaaS backend or architecting a brand-new AI workflow, I partner directly with engineering and product teams from first sketch through shipped code.",
  },
];

const KEYWORDS: Record<string, { title: string; detail: string }> = {
  "human psychology": {
    title: "Research-First Mindset",
    detail: "NPS audits (2,141+ responses), field studies & usability testing before wireframes.",
  },
  "legacy workflow": {
    title: "System Modernization",
    detail: "Re-architected QueueBuster's 11-module POS web platform & TNAU's multi-vendor portal.",
  },
  "AI space": {
    title: "AI & Modern Tooling",
    detail: "Designing calm, trustworthy AI workflows paired with hands-on frontend execution.",
  },
  "7 years": {
    title: "Cross-Domain Depth",
    detail: "HealthTech, GovTech, Ed-Tech, Retail POS, and Omnichannel Commerce.",
  },
};

function PortraitFrame({ tilt = false }: { tilt?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 180, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 900 }}
      className="w-full max-w-[300px]"
    >
      <motion.div
        style={tilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
        className="relative overflow-hidden rounded-t-[999px] rounded-b-2xl border-2 border-[#C8B99B] bg-[#EFE7D8] p-2.5 shadow-[0_18px_42px_rgba(31,26,20,0.1)]"
      >
        <div className="overflow-hidden rounded-t-[999px] rounded-b-xl border border-[#D9CEB8]">
          <img
            src="/assets/painting/madhavan-profile.webp"
            alt="Portrait of Madhavan Chandran"
            className="block w-full aspect-[864/1112] object-cover object-top"
          />
        </div>
      </motion.div>
    </div>
  );
}

export default function AboutPreviewPage() {
  const [revealKey, setRevealKey] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [activeKeyword, setActiveKeyword] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-[#F2ECE1] text-[#1F1A14] px-5 sm:px-8 py-10 sm:py-14">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Top Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9CEB8] pb-6">
          <div className="space-y-1">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#9A3F1B] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </Link>
            <h1 className="font-marcellus text-3xl sm:text-4xl">About Me — 4 Live Alternatives</h1>
          </div>

          <nav className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em]">
            {[
              { href: "#opt-1", label: "01 · Line Reveal" },
              { href: "#opt-2", label: "02 · Tabbed Bio" },
              { href: "#opt-3", label: "03 · Keyword Popovers" },
              { href: "#opt-4", label: "04 · 3D Portrait + Marquee" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-[#D9CEB8] bg-[#FAF7F2] px-3.5 py-1.5 text-[#5C5245] hover:border-[#9A3F1B] hover:text-[#1F1A14] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        {/* OPTION 1: Smooth Line-by-Line Editorial Reveal */}
        <section id="opt-1" className="scroll-mt-10 rounded-3xl border border-[#D9CEB8] bg-[#FAF7F2]/70 p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-[#D9CEB8]/70">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#9A3F1B]">
                Option 01
              </p>
              <h2 className="font-marcellus text-2xl">Smooth Line-by-Line Editorial Reveal</h2>
            </div>
            <button
              type="button"
              onClick={() => setRevealKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D9CEB8] bg-[#F2ECE1] px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] hover:border-[#9A3F1B] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay Reveal
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <div key={revealKey} className="space-y-5">
              <div className="overflow-hidden">
                <motion.h3
                  initial={{ y: 28, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="font-marcellus text-3xl sm:text-4xl"
                >
                  About Me.
                </motion.h3>
              </div>
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: 22, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="text-base sm:text-[1.0625rem] leading-[1.75] text-[#352E25]"
                >
                  {BIO_P1}
                </motion.p>
              </div>
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: 22, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="text-base sm:text-[1.0625rem] leading-[1.75] text-[#352E25]"
                >
                  {BIO_P2}
                </motion.p>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <PortraitFrame />
            </div>
          </div>
        </section>

        {/* OPTION 2: Interactive Tabbed Bio + Stats Strip */}
        <section id="opt-2" className="scroll-mt-10 rounded-3xl border border-[#D9CEB8] bg-[#FAF7F2]/70 p-6 sm:p-10">
          <div className="mb-8 pb-4 border-b border-[#D9CEB8]/70">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#9A3F1B]">
              Option 02
            </p>
            <h2 className="font-marcellus text-2xl">Interactive Tabbed Bio + Stats Strip</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <div className="space-y-6">
              <h3 className="font-marcellus text-3xl sm:text-4xl">About Me.</h3>

              {/* Sliding Pill Tabs */}
              <div className="inline-flex rounded-full border border-[#D9CEB8] bg-[#EAE2CF]/70 p-1">
                {TABS.map((tab, idx) => {
                  const isActive = activeTab === idx;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(idx)}
                      className={`relative rounded-full px-4 py-1.5 font-mono-tech text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                        isActive ? "text-[#FAF7F2]" : "text-[#5C5245] hover:text-[#1F1A14]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="about-tab-pill"
                          transition={{ type: "spring", stiffness: 320, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#9A3F1B]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[145px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={TABS[activeTab].id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-2.5"
                  >
                    <p className="font-marcellus text-xl text-[#1F1A14]">
                      {TABS[activeTab].headline}
                    </p>
                    <p className="text-base leading-[1.75] text-[#352E25]">
                      {TABS[activeTab].body}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Compact 3-Stat Strip */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#D9CEB8]">
                {[
                  { v: "7+ Years", l: "Product Design" },
                  { v: "6 Systems", l: "Shipped Case Studies" },
                  { v: "UX + Code", l: "End-to-End Execution" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-marcellus text-xl text-[#1F1A14]">{s.v}</p>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#786B59] mt-0.5">
                      {s.l}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <PortraitFrame />
            </div>
          </div>
        </section>

        {/* OPTION 3: Clean Copy + Interactive Keyword Popovers */}
        <section id="opt-3" className="scroll-mt-10 rounded-3xl border border-[#D9CEB8] bg-[#FAF7F2]/70 p-6 sm:p-10">
          <div className="mb-8 pb-4 border-b border-[#D9CEB8]/70">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#9A3F1B]">
              Option 03
            </p>
            <h2 className="font-marcellus text-2xl">Clean Copy + Interactive Keyword Popovers</h2>
            <p className="text-xs text-[#786B59] mt-1">
              Hover or tap any underlined phrase below to inspect the context card.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <div className="space-y-6">
              <h3 className="font-marcellus text-3xl sm:text-4xl">About Me.</h3>

              <div className="space-y-4 text-base sm:text-[1.0625rem] leading-[1.78] text-[#352E25]">
                <p>
                  I’m a designer who’s genuinely fascinated by{" "}
                  {(["human psychology"] as const).map((kw) => (
                    <span
                      key={kw}
                      onMouseEnter={() => setActiveKeyword(kw)}
                      onMouseLeave={() => setActiveKeyword(null)}
                      onClick={() => setActiveKeyword(activeKeyword === kw ? null : kw)}
                      className="cursor-pointer font-medium text-[#9A3F1B] underline decoration-[#9A3F1B]/45 decoration-wavy underline-offset-4 hover:decoration-[#9A3F1B]"
                    >
                      {kw}
                    </span>
                  ))}{" "}
                  and the puzzle of building complex systems. I’m not one to just &apos;move pixels&apos;—I’d much
                  rather dig into the research to make sure we’re tackling the right problems from the start. Whether I’m
                  untangling a complex{" "}
                  <span
                    onMouseEnter={() => setActiveKeyword("legacy workflow")}
                    onMouseLeave={() => setActiveKeyword(null)}
                    onClick={() =>
                      setActiveKeyword(activeKeyword === "legacy workflow" ? null : "legacy workflow")
                    }
                    className="cursor-pointer font-medium text-[#9A3F1B] underline decoration-[#9A3F1B]/45 decoration-wavy underline-offset-4 hover:decoration-[#9A3F1B]"
                  >
                    legacy workflow
                  </span>{" "}
                  or architecting something brand new in the{" "}
                  <span
                    onMouseEnter={() => setActiveKeyword("AI space")}
                    onMouseLeave={() => setActiveKeyword(null)}
                    onClick={() => setActiveKeyword(activeKeyword === "AI space" ? null : "AI space")}
                    className="cursor-pointer font-medium text-[#9A3F1B] underline decoration-[#9A3F1B]/45 decoration-wavy underline-offset-4 hover:decoration-[#9A3F1B]"
                  >
                    AI space
                  </span>
                  , I love teaming up with engineers and PMs to turn a messy shared vision into a polished, user-tested
                  reality that actually works for people.
                </p>
                <p>
                  For{" "}
                  <span
                    onMouseEnter={() => setActiveKeyword("7 years")}
                    onMouseLeave={() => setActiveKeyword(null)}
                    onClick={() => setActiveKeyword(activeKeyword === "7 years" ? null : "7 years")}
                    className="cursor-pointer font-medium text-[#9A3F1B] underline decoration-[#9A3F1B]/45 decoration-wavy underline-offset-4 hover:decoration-[#9A3F1B]"
                  >
                    7 years
                  </span>
                  , I have developed a diverse portfolio of digital products, from Therapy Management, E-learning, point
                  of sale solutions to specialized projects in land acquisition, AI, and government services.
                </p>
              </div>

              <div className="min-h-[76px]">
                <AnimatePresence mode="wait">
                  {activeKeyword ? (
                    <motion.div
                      key={activeKeyword}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl border border-[#C49A3A]/50 bg-[#EFE7D8] px-4 py-3"
                    >
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9A3F1B]">
                        {KEYWORDS[activeKeyword].title}
                      </p>
                      <p className="text-sm text-[#1F1A14] mt-0.5">{KEYWORDS[activeKeyword].detail}</p>
                    </motion.div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-[#D9CEB8] px-4 py-3 text-xs text-[#786B59]">
                      Hover any highlighted phrase above to reveal supporting proof.
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <PortraitFrame />
            </div>
          </div>
        </section>

        {/* OPTION 4: Static Text + 3D Cursor-Tilt Portrait & Domain Marquee */}
        <section id="opt-4" className="scroll-mt-10 rounded-3xl border border-[#D9CEB8] bg-[#FAF7F2]/70 p-6 sm:p-10">
          <div className="mb-8 pb-4 border-b border-[#D9CEB8]/70">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#9A3F1B]">
              Option 04
            </p>
            <h2 className="font-marcellus text-2xl">Crisp Static Copy + 3D Cursor-Tilt Portrait & Domain Marquee</h2>
            <p className="text-xs text-[#786B59] mt-1">
              Move your mouse over the portrait on the right to feel the 3D perspective tilt.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <div className="space-y-6">
              <h3 className="font-marcellus text-3xl sm:text-4xl">About Me.</h3>
              <div className="space-y-4 text-base sm:text-[1.0625rem] leading-[1.75] text-[#352E25]">
                <p>{BIO_P1}</p>
                <p>{BIO_P2}</p>
              </div>

              {/* Domain Marquee */}
              <div className="relative overflow-hidden rounded-full border border-[#D9CEB8] bg-[#EFE7D8]/75 py-2.5">
                <motion.div
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="flex w-max items-center gap-6 whitespace-nowrap px-4 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#6B4A1B]"
                >
                  {[
                    "HealthTech",
                    "GovTech",
                    "Ed-Tech LMS",
                    "Retail POS",
                    "Omnichannel Commerce",
                    "AI Workflows",
                    "HealthTech",
                    "GovTech",
                    "Ed-Tech LMS",
                    "Retail POS",
                    "Omnichannel Commerce",
                    "AI Workflows",
                  ].map((item, idx) => (
                    <span key={idx} className="inline-flex items-center gap-6">
                      <span>{item}</span>
                      <span className="text-[#9A3F1B]">✦</span>
                    </span>
                  ))}
                </motion.div>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <PortraitFrame tilt />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
