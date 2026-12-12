"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CARNIVAL_PROJECTS, type CarnivalProject } from "@/data/carnival-projects";
import { TvBroadcastScreen } from "@/components/carnival/TvBroadcastScreen";

/** Desktop: Full-Viewport 100vw × 100dvh Theater Booth (alternating TV Noise / Color Bands at rest) */
function FullscreenCarnivalBooth({
  project,
  tvMode,
}: {
  project: CarnivalProject;
  tvMode: "noise" | "bands";
}) {
  return (
    <Link
      href={project.href}
      className="group relative block w-screen h-[100dvh] shrink-0 overflow-hidden select-none focus:outline-none"
    >
      <img
        src="/assets/carnival/theater-booth.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,6,6,0.68) 0%, transparent 18%, transparent 86%, rgba(8,6,6,0.68) 100%)",
        }}
      />

      {/* Top Arched Marquee Plaque */}
      <div className="absolute inset-x-[25%] top-[6.6%] z-10 text-center">
        <p className="font-rye text-lg lg:text-2xl tracking-[0.14em] text-[var(--c-ink)] drop-shadow-[0_2px_12px_rgba(0,0,0,0.98)]">
          {project.act} <span className="text-[var(--c-accent)]">·</span> {project.year}
        </p>
      </div>

      {/* Spacious Center Stage Window inside the Wooden Booth (Symmetric Padding All Sides) */}
      <div className="absolute left-[13%] right-[13%] top-[36%] bottom-[15.5%] z-10 grid grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-7 lg:gap-10 items-center p-6 lg:p-10">
        <div className="flex flex-col justify-between h-full min-w-0">
          <div className="space-y-2.5 lg:space-y-3">
            <p className="font-mono-tech text-[10px] lg:text-[11px] uppercase tracking-[0.22em] text-[var(--c-accent)] whitespace-nowrap">
              {project.category}
            </p>
            <h3 className="font-spirax text-[clamp(1.5rem,2.4vw,2.3rem)] leading-[1.14] text-[var(--c-ink)]">
              {project.title}
            </h3>
            <p className="text-xs lg:text-[15px] leading-[1.6] text-[var(--c-body)] line-clamp-3">
              {project.subtitle}
            </p>
          </div>

          <div className="pt-3 border-t border-[var(--c-ink)]/14 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6 lg:gap-8">
              {project.metrics.map((m) => (
                <div key={m.label} className="shrink-0">
                  <p className="font-rye text-base lg:text-lg leading-none text-[var(--c-ink)] whitespace-nowrap">
                    {m.value}
                  </p>
                  <p className="mt-1 font-mono-tech text-[8.5px] lg:text-[9.5px] uppercase tracking-[0.14em] text-[var(--c-muted)] whitespace-nowrap">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[var(--c-btn)] px-4 py-2 font-mono-tech text-[10px] lg:text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors group-hover:bg-[var(--c-accent)] whitespace-nowrap">
              Admit One
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        <div className="relative h-full w-full overflow-hidden rounded-lg border border-[var(--c-accent)]/25 bg-[#080606] shadow-[0_16px_40px_rgba(0,0,0,0.9)]">
          <TvBroadcastScreen
            mode={tvMode}
            imageSrc={project.image}
            imageAlt={project.imageAlt}
            videoSrc={project.videoSrc}
          />
        </div>
      </div>
    </Link>
  );
}

/** Mobile: Full-Viewport Edge-to-Edge 9:16 Theater Booth */
function MobileFullscreenCarnivalBooth({
  project,
  tvMode,
}: {
  project: CarnivalProject;
  tvMode: "noise" | "bands";
}) {
  return (
    <Link
      href={project.href}
      className="group relative block w-full h-[100dvh] shrink-0 overflow-hidden bg-[#080606] select-none focus:outline-none"
    >
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "max(100vw, calc(100dvh * 0.55814))",
          height: "max(100dvh, calc(100vw * 1.79167))",
        }}
      >
        <img
          src="/assets/carnival/booth-frame.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,6,6,0.55) 0%, transparent 14%, transparent 88%, rgba(8,6,6,0.65) 100%)",
          }}
        />

        <div className="absolute inset-x-[21%] top-[16.4%] z-10 text-center">
          <p className="font-rye text-sm tracking-[0.14em] text-[var(--c-ink)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.98)]">
            {project.act} <span className="text-[var(--c-accent)]">·</span> {project.year}
          </p>
        </div>

        <div className="absolute left-[20%] right-[20%] top-[28.2%] bottom-[38.2%] z-10 overflow-hidden rounded-sm bg-[#0D0A0A] shadow-[inset_0_0_24px_rgba(0,0,0,0.85)]">
          <TvBroadcastScreen
            mode={tvMode}
            imageSrc={project.image}
            imageAlt={project.imageAlt}
            videoSrc={project.videoSrc}
          />
        </div>

        <div className="absolute inset-x-[16.5%] top-[64.5%] bottom-[11%] z-10 flex flex-col justify-between rounded-lg bg-[#090707]/90 px-4 py-3 border border-[var(--c-accent)]/25">
          <div className="space-y-1">
            <p className="font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[var(--c-accent)] truncate">
              {project.category}
            </p>
            <h3 className="font-spirax text-lg leading-[1.18] text-[var(--c-ink)] line-clamp-2">
              {project.title}
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-2 border-y border-[var(--c-ink)]/12 py-1.5">
            {project.metrics.map((m) => (
              <div key={m.label} className="min-w-0">
                <p className="font-rye text-xs leading-none text-[var(--c-ink)] whitespace-nowrap">
                  {m.value}
                </p>
                <p className="mt-1 font-mono-tech text-[7.5px] uppercase tracking-[0.08em] text-[var(--c-muted)] truncate">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[var(--c-muted)] whitespace-nowrap shrink-0">
              Case Study {project.num}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--c-btn)] px-3 py-1 font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#FAF7F2] whitespace-nowrap shrink-0 group-hover:bg-[var(--c-accent)] transition-colors">
              Admit One
              <ArrowUpRight className="h-3 w-3 shrink-0" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function CarnivalBooths() {
  const prefersReduced = useReducedMotion();
  const scrollWrapperRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: scrollWrapperRef,
    offset: ["start start", "end end"],
  });

  // 6 booths × 100vw -> pan from 0vw to -500vw reliably with native sticky
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `-${(CARNIVAL_PROJECTS.length - 1) * 100}vw`]
  );
  // Gently fade out the scroll-cue doll as user arrives at the final booth (ACT VI)
  const dollOpacity = useTransform(scrollYProgress, [0, 0.84, 0.96], [1, 1, 0]);

  return (
    <section id="booths" className="relative w-full bg-transparent text-[var(--c-ink)]">
      {/* Desktop: Clean Edge-to-Edge 600dvh Sticky Scroll Track */}
      <div
        ref={scrollWrapperRef}
        className="hidden md:block relative w-full"
        style={{ height: `${CARNIVAL_PROJECTS.length * 100}dvh` }}
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex w-max items-stretch gap-0 will-change-transform"
          >
            {CARNIVAL_PROJECTS.map((project, idx) => (
              <FullscreenCarnivalBooth
                key={project.id}
                project={project}
                tvMode={idx % 2 === 0 ? "noise" : "bands"}
              />
            ))}
          </motion.div>

          {/* Animated Bellhop Doll Scroll Guide in Bottom-Left (1.5x Size) */}
          <motion.div
            style={{ opacity: dollOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute left-2 lg:left-3 bottom-0 z-20 w-[186px] lg:w-[228px] select-none"
          >
            <motion.div
              animate={
                prefersReduced
                  ? undefined
                  : {
                      x: [0, 6, 0],
                      y: [0, -5, 0],
                      rotate: [-1.5, 2.5, -1.5],
                    }
              }
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src="/assets/carnival/carnivaldoll.webp"
                alt=""
                loading="lazy"
                className="w-full h-auto object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.95)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Mobile: Full-Viewport Edge-to-Edge Vertical Booth Stack */}
      <div className="flex md:hidden flex-col gap-0">
        {CARNIVAL_PROJECTS.map((project, idx) => (
          <MobileFullscreenCarnivalBooth
            key={project.id}
            project={project}
            tvMode={idx % 2 === 0 ? "noise" : "bands"}
          />
        ))}
      </div>
    </section>
  );
}
