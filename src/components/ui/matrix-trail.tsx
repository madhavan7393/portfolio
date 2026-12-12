"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface MatrixTrailProps {
  className?: string;
  children?: React.ReactNode;
  /** Primary glyph color */
  color?: string;
  /** Secondary highlight glyph color near cursor */
  highlightColor?: string;
  /** Background fade color (rgb/hex) */
  backgroundColor?: string;
  /** Cell size in px */
  cellSize?: number;
  /** Characters to render in the trail */
  characters?: string;
}

const DEFAULT_CHARS = "𓂀𓃭𓆣𓇋𓈖𓊹𓋹𓏏𓅓𓄿𓂧𓉔0123456789ABCDEF";

export function MatrixTrail({
  className,
  children,
  color = "#B8893A",
  highlightColor = "#8C5818",
  backgroundColor = "#F2ECE1",
  cellSize = 22,
  characters = DEFAULT_CHARS,
}: MatrixTrailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;

    interface Cell {
      char: string;
      alpha: number;
      highlight: number;
    }

    let grid: Cell[] = [];
    const charList = Array.from(characters);
    const randomChar = () =>
      charList[Math.floor(Math.random() * charList.length)] ?? "·";

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / cellSize);
      rows = Math.ceil(height / cellSize);
      grid = Array.from({ length: cols * rows }, () => ({
        char: randomChar(),
        alpha: 0,
        highlight: 0,
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    const activateRadius = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const centerCol = Math.floor(x / cellSize);
      const centerRow = Math.floor(y / cellSize);
      const radius = 3;

      for (let r = centerRow - radius; r <= centerRow + radius; r++) {
        if (r < 0 || r >= rows) continue;
        for (let c = centerCol - radius; c <= centerCol + radius; c++) {
          if (c < 0 || c >= cols) continue;
          const dist = Math.hypot(c - centerCol, r - centerRow);
          if (dist <= radius) {
            const idx = r * cols + c;
            const cell = grid[idx];
            if (!cell) continue;
            const intensity = Math.max(0.15, 1 - dist / (radius + 0.5));
            cell.alpha = Math.max(cell.alpha, intensity * 0.72);
            cell.highlight = Math.max(cell.highlight, intensity);
            if (Math.random() < 0.45) {
              cell.char = randomChar();
            }
          }
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      activateRadius(e.clientX, e.clientY);
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });

    let frame = 0;
    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${Math.floor(cellSize * 0.62)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Occasional ambient shimmer so the canvas feels alive even before hover
      if (frame % 12 === 0 && grid.length > 0) {
        const idx = Math.floor(Math.random() * grid.length);
        const cell = grid[idx];
        if (cell) {
          cell.alpha = Math.max(cell.alpha, 0.22);
          cell.char = randomChar();
        }
      }

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cell = grid[r * cols + c];
          if (!cell || cell.alpha <= 0.01) continue;

          if (frame % 4 === 0 && Math.random() < 0.08) {
            cell.char = randomChar();
          }

          ctx.globalAlpha = cell.alpha;
          ctx.fillStyle = cell.highlight > 0.45 ? highlightColor : color;
          ctx.fillText(
            cell.char,
            c * cellSize + cellSize / 2,
            r * cellSize + cellSize / 2
          );

          cell.alpha *= 0.945;
          cell.highlight *= 0.9;
        }
      }
      ctx.globalAlpha = 1;

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", handlePointerMove);
    };
  }, [cellSize, characters, color, highlightColor, backgroundColor]);

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full overflow-hidden", className)}
      style={{ backgroundColor }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
