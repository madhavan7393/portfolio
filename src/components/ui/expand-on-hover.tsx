"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { AnimatedMetric } from "@/components/ui/animated-metric";
import { cn } from "@/lib/utils";

export interface ExpandProjectMetric {
  value: string;
  label: string;
}

export interface ExpandProjectItem {
  id: string;
  num: string;
  year: string;
  category: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  href: string;
  image: string;
  imageAlt: string;
  metrics: ExpandProjectMetric[];
}

interface ExpandOnHoverProjectsProps {
  items: ExpandProjectItem[];
  className?: string;
  onActiveChange?: (activeIndex: number) => void;
}

export function ExpandOnHoverProjects({
  items,
  className,
  onActiveChange,
}: ExpandOnHoverProjectsProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const handleActivate = (idx: number) => {
    setActiveIndex(idx);
    onActiveChange?.(idx);
  };

  return (
    <div className={cn("w-full", className)}>
      {/* Desktop: Skiper52 Horizontal Expand-on-Hover Strips */}
      <div className="hidden md:flex w-full h-[520px] lg:h-[560px] items-stretch gap-2.5">
        {items.map((item, idx) => {
          const isActive = activeIndex === idx;
          return (
            <motion.div
              key={item.id}
              onMouseEnter={() => handleActivate(idx)}
              onFocus={() => handleActivate(idx)}
              animate={{
                flexGrow: isActive ? 4.4 : 0.72,
              }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "relative min-w-[68px] basis-0 overflow-hidden rounded-3xl border transition-colors duration-300",
                isActive
                  ? "border-[#1F1A14]/20 shadow-[0_22px_50px_rgba(31,26,20,0.12)]"
                  : "border-[#D9CEB8] hover:border-[#9A3F1B]/40"
              )}
            >
              <Link
                href={item.href}
                aria-label={`${item.num} ${item.title} — Open case study`}
                className="paint-focus group relative block h-full w-full overflow-hidden"
              >
                {/* Background Project Image */}
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out",
                    isActive ? "scale-[1.01] group-hover:scale-[1.03]" : "scale-105 brightness-[0.86] saturate-[0.85]"
                  )}
                />

                {/* Top & Bottom Scrims */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 transition-opacity duration-300",
                    isActive
                      ? "bg-gradient-to-t from-[#18130E]/95 via-[#18130E]/45 to-[#18130E]/20"
                      : "bg-gradient-to-b from-[#18130E]/65 via-[#18130E]/25 to-[#18130E]/85"
                  )}
                />

                {/* Top Badge Row (always visible) */}
                <div className="relative z-10 flex items-center justify-between px-4 pt-4">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.14em] uppercase backdrop-blur-md transition-colors",
                      isActive
                        ? "bg-[#FAF7F2]/90 text-[#1F1A14]"
                        : "bg-[#18130E]/55 text-[#F2ECE1]/90 border border-[#F2ECE1]/15"
                    )}
                  >
                    <span>{item.num}</span>
                    {isActive && <span>· {item.year}</span>}
                  </span>

                  {isActive && (
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#1F1A14] shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#9A3F1B] group-hover:text-[#FAF7F2]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  )}
                </div>

                {/* Collapsed Vertical Label */}
                {!isActive && (
                  <div className="absolute inset-x-0 bottom-5 z-10 flex flex-col items-center justify-end pointer-events-none">
                    <span
                      className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#F2ECE1]/90 whitespace-nowrap"
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                      }}
                    >
                      {item.shortLabel}
                    </span>
                  </div>
                )}

                {/* Expanded Bottom Content: Title, Subtext, Numbers & Data */}
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      key={`content-${item.id}`}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0 z-10 p-6 lg:p-7"
                    >
                      <div className="max-w-2xl space-y-3">
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#E6C78B]">
                          {item.category}
                        </p>

                        <h3 className="font-marcellus text-[clamp(1.45rem,2.3vw,2.05rem)] leading-[1.15] tracking-[-0.015em] text-[#FAF7F2]">
                          {item.title}
                        </h3>

                        <p className="line-clamp-2 text-[13.5px] lg:text-[14.5px] leading-[1.55] text-[#EDE5D7]/88">
                          {item.subtitle}
                        </p>

                        {/* Numbers & Data Strip */}
                        <div className="pt-3 mt-3 border-t border-[#FAF7F2]/18 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-5 lg:gap-7">
                            {item.metrics.map((metric) => (
                              <div key={metric.label}>
                                <p className="font-marcellus text-lg lg:text-xl leading-none text-[#FAF7F2]">
                                  <AnimatedMetric value={metric.value} />
                                </p>
                                <p className="mt-1 font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#E6C78B]/90">
                                  {metric.label}
                                </p>
                              </div>
                            ))}
                          </div>

                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] px-3.5 py-1.5 font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#1F1A14] transition-colors group-hover:bg-[#9A3F1B] group-hover:text-[#FAF7F2]">
                            Read Case Study
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile & Tablet (< md): Tap-to-Expand Vertical Accordion Cards */}
      <div className="flex md:hidden flex-col gap-3">
        {items.map((item, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div
              key={item.id}
              className={cn(
                "overflow-hidden rounded-2xl border transition-colors",
                isActive ? "border-[#1F1A14]/25 bg-[#18130E]" : "border-[#D9CEB8] bg-[#FAF7F2]"
              )}
            >
              {!isActive ? (
                <button
                  type="button"
                  onClick={() => handleActivate(idx)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono-tech text-[11px] font-semibold text-[#9A3F1B] shrink-0">
                      {item.num}
                    </span>
                    <span className="font-marcellus text-base text-[#1F1A14] truncate">
                      {item.title}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#786B59] shrink-0">
                    {item.year}
                  </span>
                </button>
              ) : (
                <Link href={item.href} className="relative block h-[360px] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#18130E]/95 via-[#18130E]/55 to-[#18130E]/20"
                  />
                  <div className="relative z-10 flex h-full flex-col justify-between p-4">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#FAF7F2]/90 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#1F1A14]">
                        {item.num} · {item.year}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#1F1A14]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-[#E6C78B]">
                        {item.category}
                      </p>
                      <h3 className="font-marcellus text-xl leading-tight text-[#FAF7F2]">
                        {item.title}
                      </h3>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#EDE5D7]/88">
                        {item.subtitle}
                      </p>
                      <div className="pt-2.5 border-t border-[#FAF7F2]/18 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-4">
                          {item.metrics.slice(0, 2).map((metric) => (
                            <div key={metric.label}>
                              <p className="font-marcellus text-base leading-none text-[#FAF7F2]">
                                <AnimatedMetric value={metric.value} />
                              </p>
                              <p className="mt-0.5 font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[#E6C78B]/90">
                                {metric.label}
                              </p>
                            </div>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF7F2] px-3 py-1 font-mono-tech text-[10px] font-medium uppercase tracking-[0.12em] text-[#1F1A14]">
                          Open <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
