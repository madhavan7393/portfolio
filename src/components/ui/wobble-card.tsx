"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface WobbleCardProps {
  children: React.ReactNode;
  containerClassName?: string;
  className?: string;
}

export function WobbleCard({
  children,
  containerClassName,
  className,
}: WobbleCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const { clientX, clientY } = event;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (clientX - (rect.left + rect.width / 2)) / 24;
    const y = (clientY - (rect.top + rect.height / 2)) / 24;
    setMousePosition({ x, y });
  };

  return (
    <motion.section
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        setMousePosition({ x: 0, y: 0 });
      }}
      style={{
        transform: isHovering
          ? `translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0) scale3d(1.01, 1.01, 1)`
          : "translate3d(0px, 0px, 0) scale3d(1, 1, 1)",
        transition: "transform 0.14s ease-out",
      }}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-[#D9CEB8] bg-[#FAF6ED]/90 shadow-[0_12px_32px_rgba(31,26,20,0.06)]",
        containerClassName
      )}
    >
      <div
        style={{
          transform: isHovering
            ? `translate3d(${-mousePosition.x * 0.45}px, ${-mousePosition.y * 0.45}px, 0)`
            : "translate3d(0px, 0px, 0)",
          transition: "transform 0.14s ease-out",
        }}
        className={cn("relative h-full w-full", className)}
      >
        {children}
      </div>
    </motion.section>
  );
}
