"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 md:grid-cols-3 md:auto-rows-[minmax(16rem,1fr)] gap-4 sm:gap-5",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BentoGridItem({
  className,
  title,
  description,
  header,
  meta,
  badge,
  href,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  meta?: React.ReactNode;
  badge?: React.ReactNode;
  href: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
}) {
  return (
    <Link
      href={href}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      className={cn(
        "paint-focus paint-card group/bento relative flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6 transition duration-300 hover:shadow-[0_18px_40px_rgba(31,26,20,0.08)]",
        className
      )}
    >
      <div className="flex-1 min-h-[10rem] w-full overflow-hidden rounded-2xl border border-[#1F1A14]/8 bg-[#EFE7D8]/70">
        {header}
      </div>

      <div className="mt-4 flex flex-col gap-2 transition duration-200 group-hover/bento:translate-x-1">
        {(meta || badge) && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            {meta}
            {badge}
          </div>
        )}

        <div className="flex items-start justify-between gap-3">
          <h3 className="font-marcellus text-[clamp(1.15rem,1.6vw,1.5rem)] leading-[1.2] tracking-[-0.015em] text-[#1F1A14]">
            {title}
          </h3>
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#1F1A14]/12 bg-[#FAF7F2] text-[#5B4F41] transition duration-200 group-hover/bento:border-[#9A3F1B]/35 group-hover/bento:bg-[#9A3F1B] group-hover/bento:text-[#FAF7F2]">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        {description && (
          <p className="line-clamp-2 text-[13px] sm:text-[14px] leading-[1.55] text-[#5B4F41]">
            {description}
          </p>
        )}
      </div>
    </Link>
  );
}
