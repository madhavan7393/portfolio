"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Snowfall from "react-snowfall";
import { HorrorCharacterSwap } from "@/components/carnival/HorrorCharacterSwap";

const ROLES = ["Design Engineer", "Data-Driven Designer", "Senior UX Architect"];

interface CarnivalHeroProps {
  entered: boolean;
  playGateVideo: boolean;
  showSnow?: boolean;
}

export function CarnivalHero({ entered, playGateVideo, showSnow = true }: CarnivalHeroProps) {
  const prefersReduced = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);
  const [videoFadingOut, setVideoFadingOut] = useState(false);
  const [videoUnmounted, setVideoUnmounted] = useState(false);
  const [textRevealed, setTextRevealed] = useState(false);
  const gateVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  // Pre-buffer gate-opening.mp4 under the gate, reveal Hero text at 2.15s,
  // then smoothly cross-dissolve video -> still over 1.0s ease-in-out
  useEffect(() => {
    if (!entered) {
      setTextRevealed(false);
      setVideoFadingOut(false);
      setVideoUnmounted(false);
      return;
    }

    if (!playGateVideo || prefersReduced) {
      setTextRevealed(true);
      setVideoFadingOut(true);
      setVideoUnmounted(true);
      return;
    }

    setVideoFadingOut(false);
    setVideoUnmounted(false);
    setTextRevealed(false);

    const v = gateVideoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {
        setTextRevealed(true);
        setVideoFadingOut(true);
      });
    }

    const textTimer = window.setTimeout(() => setTextRevealed(true), 2150);
    const fadeTimer = window.setTimeout(() => setVideoFadingOut(true), 4100);
    const unmountTimer = window.setTimeout(() => setVideoUnmounted(true), 5350);
    return () => {
      window.clearTimeout(textTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [entered, playGateVideo, prefersReduced]);

  // Cleanly unmount <video> 1.05s after crossfade starts (only once videoFadingOut flips true)
  useEffect(() => {
    if (!videoFadingOut || videoUnmounted) return;
    const t = window.setTimeout(() => setVideoUnmounted(true), 1100);
    return () => window.clearTimeout(t);
  }, [videoFadingOut, videoUnmounted]);

  const showText = entered && (textRevealed || !playGateVideo || Boolean(prefersReduced));
  const shouldKeepVideoMounted = !prefersReduced && !videoUnmounted && (!entered || playGateVideo);

  const riseFromMist = (delay: number) =>
    prefersReduced
      ? { animate: { opacity: showText ? 1 : 0 } }
      : {
          initial: { y: 56, opacity: 0, filter: "blur(6px)" },
          animate: showText
            ? { y: 0, opacity: 1, filter: "blur(0px)" }
            : { y: 56, opacity: 0, filter: "blur(6px)" },
          transition: showText
            ? { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const }
            : { duration: 0 },
        };

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-[#080808] text-[var(--c-ink)] flex items-center justify-center pt-16 pb-12">
      {/* Pixel-Locked Park Still Underneath */}
      <img
        src="/assets/carnival/carnival-park-hero.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      {/* Gate-Opening Video: Cross-dissolves seamlessly (1.0s ease-in-out) onto carnival-park-hero.webp */}
      {shouldKeepVideoMounted && (
        <video
          ref={gateVideoRef}
          src="/assets/carnival/gate-opening.mp4"
          muted
          playsInline
          preload="auto"
          onTimeUpdate={(e) => {
            if (!entered) return;
            const v = e.currentTarget;
            if (v.currentTime >= 2.15 && !textRevealed) {
              setTextRevealed(true);
            }
            if (v.duration && v.currentTime >= v.duration - 0.9 && !videoFadingOut) {
              setVideoFadingOut(true);
            }
          }}
          onEnded={() => {
            if (!entered) return;
            setTextRevealed(true);
            setVideoFadingOut(true);
          }}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
            videoFadingOut ? "opacity-0" : "opacity-100"
          }`}
        />
      )}

      {/* Ground Mist & Contrast Scrim Rising Gently When Text Appears */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[2] transition-opacity duration-1000 ease-in-out ${
          showText ? "opacity-100" : "opacity-25"
        }`}
        style={{
          background:
            "linear-gradient(180deg, rgba(10,9,9,0.44) 0%, rgba(10,9,9,0.68) 48%, rgba(8,8,8,0.92) 100%)",
        }}
      />

      {/* Ambient Snowfall (react-snowfall with exact calibrated values) */}
      {showText && showSnow && !prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]">
          <Snowfall
            snowflakeCount={150}
            speed={[0.5, 3]}
            wind={[-0.5, 2]}
            radius={[0.5, 2]}
            color="#dee4fd"
          />
        </div>
      )}

      {/* Character 1: Enlarged Opaque Gas-Mask Carnival Visitor Swapping to characterhover1 on Hover */}
      {showText && (
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: "easeOut" }}
          className="hidden lg:block absolute left-[1.5%] xl:left-[3%] bottom-0 z-20 w-[220px] xl:w-[270px]"
        >
          <HorrorCharacterSwap
            baseSrc="/assets/carnival/character1.webp"
            hoverSrc="/assets/carnival/characterhover1.webp"
            origin="bottom-left"
            priority
          />
        </motion.div>
      )}

      {/* Character 6: Fire Gentleman Swapping to characterhover6 at 1.5x Scale on Hover */}
      {showText && (
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: "easeOut" }}
          className="hidden lg:block absolute right-[1.5%] xl:right-[3%] bottom-0 z-20 w-[220px] xl:w-[270px]"
        >
          <HorrorCharacterSwap
            baseSrc="/assets/carnival/character6.webp"
            hoverSrc="/assets/carnival/characterhover6.webp"
            origin="bottom-right"
            priority
          />
        </motion.div>
      )}

      {/* Typography Emerging Upward Out of the Ground Mist (looser line-box prevents Spirax g/y descender clipping) */}
      <div className="relative z-10 max-w-5xl mx-auto w-full px-5 sm:px-8">
        <div className="space-y-5 text-center">
          <div className="overflow-hidden">
            <motion.p
              {...riseFromMist(0.05)}
              className="font-rye text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[var(--c-accent)] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
            >
              v.MMXXVI · Senior Product Designer
            </motion.p>
          </div>

          <h1 className="font-spirax text-[clamp(2.85rem,6.4vw,5.4rem)] leading-[1.16] tracking-[0.01em] text-[var(--c-ink)] drop-shadow-[0_8px_32px_rgba(0,0,0,0.94)]">
            <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
              <motion.span {...riseFromMist(0.14)} className="block">
                I&apos;m Madhavan,
              </motion.span>
            </span>

            <span className="block min-h-[1.22em] overflow-hidden pb-[0.22em] -mb-[0.22em] text-[var(--c-accent)] drop-shadow-[0_0_28px_rgba(255,46,38,0.3)]">
              <motion.span {...riseFromMist(0.24)} className="block">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROLES[roleIdx]}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block text-[clamp(3rem,6.9vw,5.9rem)] leading-[1.2]"
                  >
                    {ROLES[roleIdx]}
                  </motion.span>
                </AnimatePresence>
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-[0.24em] -mb-[0.24em]">
              <motion.span {...riseFromMist(0.34)} className="block">
                crafting systems.
              </motion.span>
            </span>
          </h1>

          {/* Lynn Fisher-inspired Playbill Index */}
          <motion.nav
            {...riseFromMist(0.48)}
            aria-label="Carnival playbill index"
            className="max-w-md mx-auto pt-4 space-y-2.5 text-left"
          >
            {[
              { label: "BEHIND THE MIRROR", roman: "I", href: "#mirror" },
              { label: "THE SIX BOOTHS", roman: "II", href: "#booths" },
              { label: "HOW I WORK", roman: "III", href: "#faq" },
              { label: "CONTACT BOOTH", roman: "IV", href: "#contact" },
            ].map((entry) => (
              <a
                key={entry.roman}
                href={entry.href}
                className="group/idx flex items-baseline gap-3 py-0.5 font-mono-tech text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[var(--c-body)] transition-colors hover:text-[var(--c-accent)]"
              >
                <span className="shrink-0 transition-transform duration-200 group-hover/idx:translate-x-1">
                  {entry.label}
                </span>
                <span
                  aria-hidden="true"
                  className="flex-1 border-b border-dotted border-[var(--c-border)] transition-colors group-hover/idx:border-[var(--c-accent)]"
                />
                <span className="shrink-0 font-rye text-sm tracking-[0.12em] text-[var(--c-accent)]">
                  {entry.roman}
                </span>
              </a>
            ))}
          </motion.nav>
        </div>
      </div>
    </section>
  );
}
