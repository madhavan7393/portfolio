"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue } from "motion/react";
import { cn } from "@/lib/utils";

interface FollowerPointerCardProps {
  children: React.ReactNode;
  className?: string;
  title?: React.ReactNode;
}

export function FollowerPointerCard({
  children,
  className,
  title,
}: FollowerPointerCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);
  const [isInside, setIsInside] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsInside(true)}
      onMouseLeave={() => setIsInside(false)}
      className={cn("relative", className)}
    >
      <AnimatePresence>
        {isInside && title && (
          <motion.div
            className="pointer-events-none absolute left-0 top-0 z-40 hidden sm:block"
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
          >
            <div className="translate-x-3 translate-y-3 rounded-full border border-[#D4A340]/45 bg-[#1F1A14]/92 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#FAF6ED] shadow-lg backdrop-blur-sm whitespace-nowrap">
              {title}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </div>
  );
}
