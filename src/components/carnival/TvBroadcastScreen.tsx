"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface TvBroadcastScreenProps {
  mode: "noise" | "bands";
  imageSrc: string;
  imageAlt: string;
  videoSrc?: string;
}

/**
 * Analog CRT monitor inside each Booth window: displays animated TV white-noise
 * snow (`noise`) or SMPTE broadcast bars (`bands`) at rest, clearing immediately
 * into the live project image or video clip when the booth card is hovered.
 */
export function TvBroadcastScreen({
  mode,
  imageSrc,
  imageAlt,
  videoSrc,
}: TvBroadcastScreenProps) {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 180;
    const h = 112;
    canvas.width = w;
    canvas.height = h;
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;

    let rafId = 0;
    let lastDraw = 0;

    const drawNoise = (now: number) => {
      // Throttle noise to ~20fps so horizontal booth scrolling stays silky-smooth
      if (now - lastDraw >= 48) {
        lastDraw = now;
        for (let i = 0; i < data.length; i += 4) {
          const v = (Math.random() * 255) | 0;
          // Subtle cool television phosphor tint
          data[i] = v * 0.94;
          data[i + 1] = v * 0.95;
          data[i + 2] = Math.min(255, v * 1.04);
          data[i + 3] = mode === "noise" ? 255 : 46;
        }
        ctx.putImageData(imgData, 0, 0);
      }
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawNoise);
      }
    };

    drawNoise(performance.now());
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mode, prefersReduced]);

  return (
    <div className="group/tv relative h-full w-full overflow-hidden bg-[#070606]">
      {/* Underlying Case Study Media (Video / GIF / Image) revealed ONLY on TV screen hover */}
      {videoSrc ? (
        <video
          src={videoSrc}
          poster={imageSrc}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/tv:scale-[1.04]"
        />
      ) : (
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/tv:scale-[1.04]"
        />
      )}

      {/* Resting TV Signal Layer: Clears away ONLY when hovering over the screen itself */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-100 transition-opacity duration-200 ease-out group-hover/tv:opacity-0"
      >
        {/* Even Acts: SMPTE Broadcast Color Bands */}
        {mode === "bands" && (
          <div className="absolute inset-0 flex flex-col">
            {/* Main 7-Column Color Bars */}
            <div className="flex-1 grid grid-cols-7">
              <div className="bg-[#DFDFDF]" />
              <div className="bg-[#E6DF24]" />
              <div className="bg-[#28E2E2]" />
              <div className="bg-[#23DC23]" />
              <div className="bg-[#DF24DF]" />
              <div className="bg-[#E22525]" />
              <div className="bg-[#2424E0]" />
            </div>
            {/* Lower Calibration Bar Strip */}
            <div className="h-[14%] grid grid-cols-7">
              <div className="bg-[#1B2A52]" />
              <div className="bg-[#DFDFDF]" />
              <div className="bg-[#2B154A]" />
              <div className="bg-[#131313]" />
              <div className="bg-[#0B0B0B]" />
              <div className="bg-[#1E1E1E]" />
              <div className="bg-[#080808]" />
            </div>
          </div>
        )}

        {/* Animated Monochrome Phosphor Static Noise Overlay */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ imageRendering: "pixelated" }}
        />

        {/* CRT Scanlines + Recessed Glass Vignette */}
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(0,0,0,0.45) 0px, rgba(0,0,0,0.45) 1px, transparent 1px, transparent 3px)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 92% 92% at 50% 50%, transparent 58%, rgba(4,3,3,0.72) 100%)",
          }}
        />
      </div>
    </div>
  );
}
