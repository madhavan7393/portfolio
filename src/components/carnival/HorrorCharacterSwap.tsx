"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export type CharacterSoundType = "laugh" | "musicbox" | "whisper" | "violin";

function playCharacterSound(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  soundType: CharacterSoundType
) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;

    if (soundType === "musicbox") {
      // Broken detuned music-box notes winding down
      const notes = [
        { t: 0.0, f: 1046.5, endF: 1046.5, dur: 0.22 },
        { t: 0.14, f: 987.77, endF: 987.77, dur: 0.22 },
        { t: 0.28, f: 880.0, endF: 790.0, dur: 0.42 },
      ];
      notes.forEach(({ t, f, endF, dur }) => {
        const start = now + t;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, start);
        if (endF !== f) osc.frequency.exponentialRampToValueAtTime(endF, start + dur);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.14, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      });
      return;
    }

    if (soundType === "whisper") {
      // Ghostly cold breath / blown-out flame whisper
      const len = Math.floor(ctx.sampleRate * 0.45);
      const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(650, now);
      filter.frequency.exponentialRampToValueAtTime(1450, now + 0.16);
      filter.frequency.exponentialRampToValueAtTime(480, now + 0.44);
      filter.Q.setValueAtTime(3.6, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);

      noise.connect(filter).connect(gain).connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.45);
      return;
    }

    if (soundType === "violin") {
      // Strong Insidious-style piercing bowed-string cluster
      const filter = ctx.createBiquadFilter();
      filter.type = "highshelf";
      filter.frequency.setValueAtTime(1800, now);
      filter.gain.setValueAtTime(6, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
      filter.connect(gain).connect(ctx.destination);

      [783.99, 830.61, 1567.98].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const vib = ctx.createOscillator();
        const vibGain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.exponentialRampToValueAtTime(f * (idx === 1 ? 1.03 : 0.985), now + 0.65);
        vib.frequency.setValueAtTime(28, now);
        vibGain.gain.setValueAtTime(18, now);
        vib.connect(vibGain).connect(osc.frequency);
        osc.connect(filter);
        osc.start(now);
        vib.start(now);
        osc.stop(now + 0.7);
        vib.stop(now + 0.7);
      });
      return;
    }

    // Default: eerie descending carnival laugh
    const syllables = [
      { t: 0.0, f: 420, dur: 0.085 },
      { t: 0.11, f: 390, dur: 0.08 },
      { t: 0.21, f: 355, dur: 0.08 },
      { t: 0.31, f: 320, dur: 0.085 },
      { t: 0.42, f: 285, dur: 0.095 },
      { t: 0.54, f: 245, dur: 0.13 },
    ];
    syllables.forEach(({ t, f, dur }) => {
      const start = now + t;
      const osc = ctx.createOscillator();
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      const formant = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(f, start);
      osc.frequency.exponentialRampToValueAtTime(f * 0.84, start + dur);

      vib.frequency.setValueAtTime(19, start);
      vibGain.gain.setValueAtTime(16, start);
      vib.connect(vibGain).connect(osc.frequency);

      formant.type = "bandpass";
      formant.frequency.setValueAtTime(f * 2.1, start);
      formant.Q.setValueAtTime(4.5, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      osc.connect(formant).connect(gain).connect(ctx.destination);
      osc.start(start);
      vib.start(start);
      osc.stop(start + dur + 0.02);
      vib.stop(start + dur + 0.02);
    });
  } catch {
    // Ignore autoplay-blocked audio contexts before first gesture
  }
}

interface HorrorCharacterSwapProps {
  baseSrc: string;
  hoverSrc: string;
  alt?: string;
  className?: string;
  forcedHover?: boolean;
  /** Disables mouse hover triggers so swaps only happen via `forcedHover`. */
  disableHover?: boolean;
  priority?: boolean;
  /** Transform anchor used when enlarging 1.5x on hover so standing figures grow upward cleanly. */
  origin?: "bottom" | "bottom-left" | "bottom-right" | "center";
  soundType?: CharacterSoundType;
}

const ORIGIN_MAP: Record<NonNullable<HorrorCharacterSwapProps["origin"]>, string> = {
  bottom: "bottom center",
  "bottom-left": "bottom left",
  "bottom-right": "bottom right",
  center: "center center",
};

/**
 * Interactive horror character figure that preloads its alternate expression
 * (`characterhover*`), snapping cleanly to the angry portrait at 1.5x scale
 * with a quick 160ms horizontal + skewX glitch flicker.
 */
export function HorrorCharacterSwap({
  baseSrc,
  hoverSrc,
  alt = "",
  className = "",
  forcedHover = false,
  disableHover = false,
  priority = false,
  origin = "bottom",
  soundType = "laugh",
}: HorrorCharacterSwapProps) {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const active = (!disableHover && hovered) || forcedHover;

  return (
    <motion.div
      onMouseEnter={
        disableHover
          ? undefined
          : () => {
            setHovered(true);
            if (!prefersReduced) playCharacterSound(audioCtxRef, soundType);
          }
      }
      onMouseLeave={disableHover ? undefined : () => setHovered(false)}
      style={{ transformOrigin: ORIGIN_MAP[origin] }}
      animate={
        active && !prefersReduced
          ? { scale: 1.5, y: -4, x: [0, -6, 5, 0], skewX: [0, -8, 6, 0] }
          : { scale: 1, y: 0, x: 0, skewX: 0 }
      }
      transition={
        prefersReduced
          ? { duration: 0 }
          : active
            ? { duration: 0.16, ease: "linear" }
            : { duration: 0.2, ease: "easeOut" }
      }
      className={`relative select-none ${disableHover ? "cursor-default" : "cursor-pointer"} ${active ? "z-40" : ""
        } ${className}`}
    >
      {/* Pre-rendered Base & Hover Layers Prevent Any Flash When Swapping */}
      <img
        src={baseSrc}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className={`w-full h-auto object-contain transition-opacity duration-100 ${active ? "opacity-0" : "opacity-100"
          } drop-shadow-[0_22px_38px_rgba(0,0,0,0.96)]`}
      />

      <img
        src={hoverSrc}
        alt=""
        aria-hidden="true"
        loading={priority ? "eager" : "lazy"}
        className={`pointer-events-none absolute inset-0 w-full h-full object-contain transition-opacity duration-100 ${active ? "opacity-100" : "opacity-0"
          } drop-shadow-[0_0_26px_rgba(255,46,38,0.48)]`}
      />
    </motion.div>
  );
}
