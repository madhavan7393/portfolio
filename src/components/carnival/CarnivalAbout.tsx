"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Plus } from "lucide-react";
import { CARNIVAL_FAQ_ITEMS } from "@/data/carnival-projects";
import { GlitchText } from "@/components/carnival/GlitchText";

const ABOUT_CHAPTERS = [
  {
    num: "01",
    heading: "The Architect",
    body: "I’m Madhavan, a Senior Product Designer with 7+ years of experience shipping 0→1 platforms and modernizing complex legacy software. Designed HealthTech (Māvanta), State AgriCommerce (TNAU), Ed-Tech (Skill-Lync), and Retail POS (QueueBuster).",
  },
  {
    num: "02",
    heading: "How I Got Here",
    body: "Before design systems and user research, I was a curious kid voiding Nokia Symbian warranties just to overhaul phone UIs, and staying up late flashing custom CyanogenMod ROMs onto my Nexus 7. That obsession with how small daily interactions make technology feel effortless led me to study human psychology (Socionics & MBTI) and turn intuition into research-backed product architecture.",
  },
  {
    num: "03",
    heading: "Before the Screens",
    body: "I’m not one to just move pixels. The real work happens before Figma—mapping field constraints, auditing 2,100+ NPS responses, untangling messy multi-vendor workflows, and teaming up shoulder-to-shoulder with engineers and PMs to ship something user-tested that actually holds up in production.",
  },
  {
    num: "04",
    heading: "Beyond Pixels",
    body: "Outside client sprints, I’m drawn to atmospheric cinema, eerie storytelling, music, and hands-on prototyping with AI in Google Antigravity—bridging visual craft with real frontend code.",
  },
];

function SpotlightChapter({
  chapter,
  idx,
  prefersReduced,
}: {
  chapter: (typeof ABOUT_CHAPTERS)[number];
  idx: number;
  prefersReduced: boolean | null;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.32, 0.68, 1], [0.24, 1, 1, 0.24]);
  const scale = useTransform(scrollYProgress, [0, 0.32, 0.68, 1], [0.97, 1, 1, 0.97]);
  const blurPx = useTransform(scrollYProgress, [0, 0.32, 0.68, 1], [3.5, 0, 0, 3.5]);
  const filter = useMotionTemplate`blur(${blurPx}px)`;

  return (
    <motion.article
      ref={ref}
      style={prefersReduced ? undefined : { opacity, scale, filter }}
      className="space-y-3 will-change-transform"
    >
      <div className="flex items-baseline gap-3">
        <span className="font-rye text-xs sm:text-sm tracking-[0.12em] text-[var(--c-accent)]">
          {chapter.num}
        </span>
        <h3 className="font-spirax text-2xl sm:text-3xl text-[var(--c-ink)]">
          <GlitchText delay={idx * 0.9} repeatDelay={3.4 + idx * 0.45}>
            {chapter.heading}
          </GlitchText>
        </h3>
      </div>
      <p className="text-base sm:text-lg leading-[1.78] text-[var(--c-body)] pl-0 sm:pl-8">
        <GlitchText delay={idx * 0.9 + 0.15} repeatDelay={3.4 + idx * 0.45}>
          {chapter.body}
        </GlitchText>
      </p>
    </motion.article>
  );
}

export function CarnivalAbout() {
  const prefersReduced = useReducedMotion();
  const mirrorRef = useRef<HTMLDivElement>(null);
  const [glint, setGlint] = useState({ x: 50, y: 35, active: false });
  const [mirrorHovered, setMirrorHovered] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const onMirrorPeek = () => {
      setMirrorHovered(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMirrorHovered(false), 3200);
    };
    window.addEventListener("carnival:mirror-peek", onMirrorPeek);
    return () => {
      window.removeEventListener("carnival:mirror-peek", onMirrorPeek);
      window.clearTimeout(timer);
    };
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mirrorRef.current) return;
    const rect = mirrorRef.current.getBoundingClientRect();
    setGlint({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section
      id="mirror"
      className="relative w-full bg-transparent text-[var(--c-ink)] py-20 sm:py-28 px-5 sm:px-8 border-t border-[var(--c-border)]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-12 lg:gap-16 items-start">
        {/* Left: Sticky Tarnished Carnival Mirror Portrait with Glitch-Jolt Mask Peek */}
        <div className="lg:sticky lg:top-20 flex flex-col items-center lg:items-start">
          <div
            onMouseEnter={() => setMirrorHovered(true)}
            onMouseLeave={() => {
              setMirrorHovered(false);
              setGlint((g) => ({ ...g, active: false }));
            }}
            className="relative w-full max-w-[360px]"
          >
            {/* Prop 2 Behind Mirror: Smooth eerie slide out on hover with zero end vibration */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReduced
                  ? { x: mirrorHovered ? 44 : -18, opacity: mirrorHovered ? 1 : 0.55 }
                  : mirrorHovered
                    ? { x: 58, y: -10, rotate: 12, scale: 1.12, opacity: 1 }
                    : { x: -24, y: 6, rotate: 6, scale: 0.94, opacity: 0.6 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none hidden sm:block absolute -right-6 top-8 z-0 w-40 select-none"
            >
              <img
                src="/assets/carnival/prop2.webp"
                alt=""
                loading="lazy"
                className={`w-full h-auto object-contain transition-[filter] duration-200 ${
                  mirrorHovered
                    ? "drop-shadow-[-6px_0_18px_rgba(255,46,38,0.55)] contrast-125"
                    : "drop-shadow-[0_18px_32px_rgba(0,0,0,0.95)]"
                }`}
              />
            </motion.div>

            <Link
              href="/do-not-enter"
              aria-label="Inspect the mirror portrait"
              className="block cursor-pointer"
            >
              <div
                ref={mirrorRef}
                onMouseMove={handleMove}
                className="relative z-10 w-full aspect-[9/16] max-h-[540px] overflow-hidden rounded-3xl border border-[var(--c-border)] bg-[#0B0808] shadow-[0_28px_70px_rgba(0,0,0,0.9)]"
              >
              <img
                src="/assets/carnival/madhavan-mirror.webp"
                alt="Portrait of Madhavan Chandran reflected inside an antique tarnished carnival mirror"
                loading="lazy"
                className="h-full w-full object-cover object-center scale-[1.04]"
              />

              {/* Ghostly Cracked Mask Reflection Inside the Mirror Glass Under Cursor Beam */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 flex items-center justify-center mix-blend-screen transition-opacity duration-300 ${
                  glint.active ? "opacity-35" : "opacity-0"
                }`}
                style={{
                  maskImage: `radial-gradient(210px circle at ${glint.x}% ${glint.y}%, black 0%, transparent 72%)`,
                  WebkitMaskImage: `radial-gradient(210px circle at ${glint.x}% ${glint.y}%, black 0%, transparent 72%)`,
                }}
              >
                <img
                  src="/assets/carnival/prop2.webp"
                  alt=""
                  className="w-[54%] h-auto object-contain translate-y-4 opacity-85"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 92% 94% at 50% 48%, transparent 66%, #080606 99%)",
                }}
              />

              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                  glint.active ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  background: `radial-gradient(240px circle at ${glint.x}% ${glint.y}%, rgba(234,224,210,0.14), transparent 72%)`,
                }}
              />
              </div>
            </Link>
          </div>
        </div>

        {/* Right: Chronological Essay Narrative */}
        <div className="space-y-10">
          <div className="space-y-2 border-b border-[var(--c-border)] pb-6">
            <p className="font-rye text-[11px] uppercase tracking-[0.22em] text-[var(--c-accent)]">
              Act I · Story &amp; Philosophy
            </p>
            <h2 className="font-spirax text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.08] text-[var(--c-ink)]">
              Behind the <span className="text-[var(--c-accent)]">Mirror.</span>
            </h2>
          </div>

          <div className="space-y-12">
            {ABOUT_CHAPTERS.map((chapter, idx) => (
              <SpotlightChapter
                key={chapter.num}
                chapter={chapter}
                idx={idx}
                prefersReduced={prefersReduced}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CarnivalFaq() {
  const prefersReduced = useReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string>("why-designer");
  const [swingPulse, setSwingPulse] = useState(0);

  return (
    <section
      id="faq"
      className="relative w-full overflow-x-clip bg-transparent text-[var(--c-ink)] pt-20 sm:pt-24 pb-20 sm:pb-24 px-5 sm:px-8 border-t border-b border-[var(--c-border)]"
    >
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] gap-10 lg:gap-14 items-start">
        {/* Left Sticky Column: Title + Solo Anchored Pendulum Watch (Prop 3) */}
        <div className="lg:sticky lg:top-24 space-y-8">
          <div>
            <p className="font-rye text-[11px] uppercase tracking-[0.22em] text-[var(--c-accent)]">
              Notes From Backstage
            </p>
            <h2 className="font-spirax text-[clamp(2.1rem,3.6vw,3rem)] leading-[1.08] text-[var(--c-ink)] mt-1.5">
              How I <span className="text-[var(--c-accent)]">Work.</span>
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[var(--c-body)] max-w-[34ch]">
              Common questions on systems architecture, research rigor, timelines, and frontend
              execution.
            </p>
          </div>

          <motion.div
            key={swingPulse}
            onMouseEnter={() => {
              if (!prefersReduced) setSwingPulse((n) => n + 1);
            }}
            onClick={() => {
              if (!prefersReduced) setSwingPulse((n) => n + 1);
            }}
            initial={swingPulse > 0 && !prefersReduced ? { rotate: 0 } : false}
            animate={
              swingPulse > 0 && !prefersReduced
                ? { rotate: [0, 22, -17, 12, -7, 3.5, -1.5, 0] }
                : { rotate: 0 }
            }
            transition={{ duration: 2.9, ease: "easeInOut" }}
            style={{ transformOrigin: "72% 8%" }}
            aria-hidden="true"
            className="pointer-events-auto hidden lg:block w-52 xl:w-60 cursor-pointer select-none"
          >
            <img
              src="/assets/carnival/prop3.webp"
              alt=""
              loading="lazy"
              className="w-full h-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.92)] hover:drop-shadow-[0_0_24px_rgba(255,46,38,0.45)] transition-[filter] duration-200"
            />
          </motion.div>
        </div>

        {/* Right: Clean Accordion FAQ Items */}
        <div className="relative space-y-3">
          {CARNIVAL_FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className="relative z-10 rounded-2xl border border-[var(--c-border)] bg-[#0E0A0A]/92 transition-colors hover:border-[var(--c-accent)]/60"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-rye text-[11px] text-[var(--c-accent)]">
                      0{idx + 1}
                    </span>
                    <span className="font-spirax text-lg sm:text-xl text-[var(--c-ink)]">
                      {item.question}
                    </span>
                  </div>
                  <span className="shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--c-border)] text-[var(--c-accent)]">
                    <Plus
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-45 text-[var(--c-accent)]" : ""
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-[var(--c-border)]/70">
                    <p className="text-sm sm:text-[0.96rem] leading-[1.72] text-[var(--c-body)]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
