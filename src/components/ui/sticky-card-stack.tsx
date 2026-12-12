"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ExpandProjectItem } from "@/components/ui/expand-on-hover";

interface StickyCardProps {
  item: ExpandProjectItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onFirstCardHover?: (active: boolean) => void;
}

function StickyProjectCard({
  item,
  index,
  total,
  progress,
  onFirstCardHover,
}: StickyCardProps) {
  const prefersReduced = useReducedMotion();

  const targetScale = 1 - (total - 1 - index) * 0.035;
  const rangeStart = index / total;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div
      className="sticky flex items-start justify-center pb-8 sm:pb-12"
      style={{
        top: `calc(5.25rem + ${index * 14}px)`,
      }}
    >
      <motion.div
        style={prefersReduced ? undefined : { scale, transformOrigin: "top center" }}
        className="w-full"
      >
        <Link
          href={item.href}
          onMouseEnter={index === 0 ? () => onFirstCardHover?.(true) : undefined}
          onMouseLeave={index === 0 ? () => onFirstCardHover?.(false) : undefined}
          onFocus={index === 0 ? () => onFirstCardHover?.(true) : undefined}
          onBlur={index === 0 ? () => onFirstCardHover?.(false) : undefined}
          className="paint-focus group block w-full overflow-hidden rounded-3xl border border-[#D9CEB8] bg-[#FAF7F2] shadow-[0_20px_50px_-18px_rgba(31,26,20,0.16)] transition-colors duration-300 hover:border-[#9A3F1B]/45"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-6 lg:gap-8 p-6 sm:p-8 items-center">
            {/* Left: Editorial Text + Numbers */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full bg-[#EFE7D8] px-3 py-1 font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6B4A1B]">
                  {item.num} · {item.year}
                </span>
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#9A3F1B]">
                  {item.category}
                </span>
              </div>

              <h3 className="font-marcellus text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.15] tracking-[-0.015em] text-[#1F1A14]">
                {item.title}
              </h3>

              <p className="text-sm sm:text-[15px] leading-[1.68] text-[#5B4F41] max-w-[52ch]">
                {item.subtitle}
              </p>

              {/* Verified Numbers & CTA Row */}
              <div className="pt-4 mt-2 border-t border-[#E6DEC9] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                  {item.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-marcellus text-lg sm:text-xl leading-none text-[#1F1A14]">
                        {metric.value}
                      </p>
                      <p className="mt-1 font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-[#786B59]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1F1A14] px-4 py-2 font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors group-hover:bg-[#9A3F1B]">
                  Read Case Study
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>

            {/* Right: Project Visual */}
            <div className="relative overflow-hidden rounded-2xl border border-[#D9CEB8] bg-[#EFE7D8] aspect-[16/10]">
              <img
                src={item.image}
                alt={item.imageAlt}
                loading={index === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

interface StickyCardStackProps {
  items: ExpandProjectItem[];
  onFirstCardHover?: (active: boolean) => void;
}

export function StickyCardStack({ items, onFirstCardHover }: StickyCardStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative w-full">
      {items.map((item, idx) => (
        <StickyProjectCard
          key={item.id}
          item={item}
          index={idx}
          total={items.length}
          progress={scrollYProgress}
          onFirstCardHover={onFirstCardHover}
        />
      ))}
    </div>
  );
}
