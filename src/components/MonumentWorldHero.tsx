"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { workshopAudio } from "@/lib/workshopAudio";

interface MonumentWorldHeroProps {
  audioEnabled: boolean;
  onStrikeReveal: () => void;
}

/**
 * Hieroglyphs (1st View) -> Scroll / Click -> Real Google Flow Lightning Explosion -> Plus Jakarta Sans
 * 1. Initial Load: Rotating carved sandstone plinth + Madhavan's name & description in NewGardiner Hieroglyphs.
 * 2. On First Scroll or Click: Crossfades smoothly into cleaned lightning_plinth_strike.mp4 (trimmed right to 0.72s
 *    before impact so strike hits at ~280ms), trembles briefly at frame 1.00s, and transforms the Hieroglyphs
 *    into Plus Jakarta Sans (Trustt scale) while revealing the 4-item Hieroglyph Header.
 * 3. Continued Scroll: Glides inside the sunlit limestone compass sanctuary (Stage 2).
 */
export function MonumentWorldHero({
  audioEnabled,
  onStrikeReveal,
}: MonumentWorldHeroProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const stage1Ref = useRef<HTMLDivElement | null>(null);
  const heroUiRef = useRef<HTMLDivElement | null>(null);
  const rotPlinthRef = useRef<HTMLVideoElement | null>(null);
  const strikeVideoRef = useRef<HTMLVideoElement | null>(null);
  const plinthGroupRef = useRef<HTMLDivElement | null>(null);

  const stage2Ref = useRef<HTMLDivElement | null>(null);
  const videoWrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const caption0Ref = useRef<HTMLDivElement | null>(null);
  const caption1Ref = useRef<HTMLDivElement | null>(null);
  const caption2Ref = useRef<HTMLDivElement | null>(null);

  const [strikeStarted, setStrikeStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [tremor, setTremor] = useState(false);

  const strikeStartedRef = useRef(false);
  const revealedRef = useRef(false);
  const lastPhaseRef = useRef<number>(0);

  const completeImpactReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setRevealed(true);
    setTremor(true);
    onStrikeReveal();
    if (audioEnabled) workshopAudio.playDialDetent();
    setTimeout(() => setTremor(false), 280);
  }, [audioEnabled, onStrikeReveal]);

  const triggerStrike = useCallback(
    (fromClick = false) => {
      if (strikeStartedRef.current) return;
      strikeStartedRef.current = true;
      setStrikeStarted(true);

      const strikeVid = strikeVideoRef.current;
      if (strikeVid) {
        try {
          strikeVid.currentTime = 0.72;
        } catch {
          // ignore if metadata not yet loaded
        }
        // Only unmute if triggered directly by user click & audio toggle is active;
        // scroll triggers must stay muted to satisfy browser autoplay policies cleanly.
        strikeVid.muted = !(fromClick && audioEnabled);
        strikeVid.play().catch(() => {
          strikeVid.muted = true;
          strikeVid.play().catch(() => completeImpactReveal());
        });
      } else {
        completeImpactReveal();
      }

      // Safety fallback in case video takes a moment on slow networks
      setTimeout(() => {
        completeImpactReveal();
      }, 2600);
    },
    [audioEnabled, completeImpactReveal]
  );

  useEffect(() => {
    const vid = strikeVideoRef.current;
    if (!vid) return;
    const onTime = () => {
      if (strikeStartedRef.current && !revealedRef.current && vid.currentTime >= 2.65) {
        completeImpactReveal();
      }
    };
    vid.addEventListener("timeupdate", onTime);
    return () => vid.removeEventListener("timeupdate", onTime);
  }, [completeImpactReveal]);

  useEffect(() => {
    let rafId = 0;
    let current = 0;
    let target = 0;
    let lastSeekTime = -1;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
    const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
    const easeInOut = (t: number) => t * t * (3 - 2 * t);

    const computeTarget = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const totalScrollable = Math.max(rect.height - window.innerHeight, 1);
      target = clamp01(-rect.top / totalScrollable);
    };

    const tick = () => {
      computeTarget();
      current = prefersReduced ? target : current + (target - current) * 0.14;

      if (current > 0.012 && !strikeStartedRef.current) {
        triggerStrike(false);
      }

      const phase = current < 0.3 ? 0 : current < 0.65 ? 1 : 2;
      if (phase !== lastPhaseRef.current) {
        lastPhaseRef.current = phase;
        if (audioEnabled) workshopAudio.playDialDetent();
      }

      // Gently lift & fade revealed hero typography just before Stage 2 enters
      const uiOut = easeInOut(range(current, 0.22, 0.34));
      const uiOp = (1 - uiOut).toFixed(3);
      if (heroUiRef.current) {
        heroUiRef.current.style.opacity = uiOp;
        heroUiRef.current.style.transform = `translate3d(0, ${(-uiOut * 28).toFixed(1)}px, 0)`;
      }

      // Gently push camera forward into the broken stone right before Stage 2
      const zoomP = easeInOut(range(current, 0.2, 0.42));
      if (plinthGroupRef.current) {
        const scale = 1 + zoomP * 0.26;
        plinthGroupRef.current.style.transform = `scale(${scale.toFixed(3)})`;
      }

      // Crossfade into Stage 2 sunlit limestone sanctuary
      const stage2Reveal = easeInOut(range(current, 0.32, 0.44));
      if (stage1Ref.current) {
        stage1Ref.current.style.opacity = (1 - stage2Reveal).toFixed(3);
        stage1Ref.current.style.pointerEvents = stage2Reveal > 0.8 ? "none" : "auto";
      }
      if (stage2Ref.current) {
        stage2Ref.current.style.opacity = stage2Reveal.toFixed(3);
      }
      if (videoWrapRef.current) {
        const hallScale = 1.06 - easeInOut(range(current, 0.32, 0.94)) * 0.06;
        videoWrapRef.current.style.transform = `scale(${hallScale.toFixed(3)})`;
      }

      // Scrub limestone_sanctuary_scroll.mp4 cleanly from 3.4s -> duration
      const vid = videoRef.current;
      if (vid && vid.readyState >= 2 && vid.duration && !Number.isNaN(vid.duration)) {
        const vidP = range(current, 0.32, 0.96);
        const startOffset = Math.min(3.4, vid.duration * 0.34);
        const targetTime = startOffset + vidP * (vid.duration - startOffset);
        if (Math.abs(targetTime - lastSeekTime) > 0.02) {
          vid.currentTime = targetTime;
          lastSeekTime = targetTime;
        }
      }

      if (caption0Ref.current) {
        const c0 = range(current, 0.44, 0.5) * (1 - range(current, 0.6, 0.65));
        caption0Ref.current.style.opacity = c0.toFixed(3);
      }
      if (caption1Ref.current) {
        const c1 = range(current, 0.64, 0.7) * (1 - range(current, 0.8, 0.85));
        caption1Ref.current.style.opacity = c1.toFixed(3);
      }
      if (caption2Ref.current) {
        const c2 = range(current, 0.84, 0.9) * (1 - range(current, 0.96, 1.0));
        caption2Ref.current.style.opacity = c2.toFixed(3);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [audioEnabled, triggerStrike]);

  return (
    <section
      id="monument"
      ref={trackRef}
      className="relative h-[440vh] bg-[#e9e6d3] text-[#1a1815] select-none"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* =============================================================== */}
        {/* STAGE 1 · ROTATING PLINTH + HIEROGLYPHS -> LIGHTNING EXPLODE    */}
        {/* =============================================================== */}
        <div
          ref={stage1Ref}
          onClick={() => triggerStrike(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") triggerStrike(true);
          }}
          aria-label="Scroll or click to strike the sandstone plinth with lightning"
          className={`absolute inset-0 z-30 flex items-center justify-center overflow-hidden cursor-pointer ${
            tremor ? "impact-tremor" : ""
          }`}
          style={{
            background:
              "linear-gradient(180deg, #ede9d7 0%, #eae6d4 55%, #e9e6d3 100%)",
          }}
        >
          {/* Shared 16:9 Stage holding aligned Rotating Plinth + Lightning Strike Clip */}
          <div
            ref={plinthGroupRef}
            className="relative w-full max-w-[1200px] aspect-[16/9] will-change-transform flex items-center justify-center"
            style={{
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(180deg, transparent 0%, black 14%, black 88%, transparent 100%)",
              maskImage:
                "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(180deg, transparent 0%, black 14%, black 88%, transparent 100%)",
              WebkitMaskComposite: "source-in",
              maskComposite: "intersect",
            }}
          >
            {/* Idle Layer: Rotating Sandstone Plinth aligned cleanly over frame 0:00 of strike clip */}
            <video
              ref={rotPlinthRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster="/assets/monument/hero_plinth_rot_poster.webp"
              aria-label="Rotating ancient carved cream sandstone pedestal fractured with golden kintsugi seams"
              className={`absolute bottom-[3.5%] left-1/2 -translate-x-[53%] w-[58%] aspect-[16/9] object-contain pointer-events-none transition-opacity duration-200 ${
                strikeStarted ? "opacity-0" : "opacity-100"
              }`}
              style={{
                WebkitMaskImage: "url(/assets/monument/hero_plinth_mask.png)",
                maskImage: "url(/assets/monument/hero_plinth_mask.png)",
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
              }}
            >
              <source src="/assets/monument/hero_plinth_rot_loop.mp4" type="video/mp4" />
            </video>

            {/* Strike Layer: Cleaned Google Flow Lightning Strike & Natural Stone Shatter */}
            <video
              ref={strikeVideoRef}
              muted
              playsInline
              preload="auto"
              poster="/assets/monument/lightning_plinth_poster.webp"
              aria-label="Natural lightning striking and shattering the carved sandstone plinth"
              className={`w-full h-full object-contain pointer-events-none transition-opacity duration-200 ${
                strikeStarted ? "opacity-100" : "opacity-0"
              }`}
            >
              <source src="/assets/monument/lightning_plinth_strike.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Text Block: Hieroglyphs in Upper Sky on Load -> Giant Center MADHAVAN Inside Crater on Impact */}
          <div
            ref={heroUiRef}
            className={`pointer-events-none absolute inset-x-4 z-40 text-center flex flex-col items-center will-change-transform transition-all duration-500 ${
              !revealed
                ? "top-[11%] sm:top-[13%]"
                : "inset-y-0 justify-center pt-8 sm:pt-12"
            }`}
          >
            {!revealed ? (
              <div className="space-y-3 transition-opacity duration-200">
                <p
                  className="font-hieroglyph text-lg sm:text-xl tracking-[0.3em] text-[#8a5d14]"
                  aria-hidden="true"
                >
                  {"\u{131F3} \u{1309D} \u{132BD}"}
                </p>
                <h1 className="font-hieroglyph text-4xl sm:text-6xl tracking-[0.22em] text-[#1a1815] leading-tight">
                  {"\u{13153}\u{1313F}\u{130A7}\u{13254}\u{1313F}\u{13191}\u{13216}"}
                </h1>
                <p className="font-hieroglyph text-xl sm:text-2xl tracking-[0.24em] text-[#564e44] leading-relaxed">
                  {"\u{13250} \u{133DE} \u{13303} \u{13080} \u{1334B} \u{133DB} \u{132F9}"}
                </p>
              </div>
            ) : (
              <div className="font-jakarta flex flex-col items-center animate-in fade-in zoom-in-95 duration-500">
                <span className="trustt-badge border border-[#d8cab2] bg-[#fffcf6]/95 text-[#1a1815] shadow-sm">
                  Designer &amp; Builder
                </span>
                <h1
                  className="font-marcellus uppercase tracking-[0.04em] leading-[0.88] text-[clamp(3.4rem,11.5vw,10.5rem)] mt-4 select-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, #161411 0%, #242019 66%, rgba(45, 38, 28, 0.28) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  MADHAVAN
                </h1>
                <p className="trustt-body mt-4 max-w-[580px] text-[#3f4441]">
                  Shaping raw complexity into clear, human-centered software.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* =============================================================== */}
        {/* STAGE 2 · SCROLL-SCRUBBED SUNLIT LIMESTONE INSIDE PASSAGE        */}
        {/* =============================================================== */}
        <div
          ref={stage2Ref}
          style={{ opacity: 0 }}
          className="absolute inset-0 z-20 flex items-center justify-center bg-[#eee8d8] overflow-hidden pointer-events-none"
        >
          <div
            ref={videoWrapRef}
            className="relative w-full h-full will-change-transform flex items-center justify-center"
          >
            <video
              ref={videoRef}
              muted
              playsInline
              preload="auto"
              poster="/assets/monument/limestone_poster.webp"
              className="w-full h-full object-cover"
            >
              <source src="/assets/monument/limestone_sanctuary_scroll.mp4" type="video/mp4" />
            </video>
          </div>

          {/* James-Chugh-Inspired Archival Story Cards Over Limestone Interior */}
          <div
            ref={caption0Ref}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-10 left-5 sm:left-10 max-w-[440px] rounded-2xl border border-[#cbb99b] bg-[#fffcf6]/95 backdrop-blur-md p-6 shadow-[0_20px_50px_rgba(32,24,10,0.16)] space-y-3"
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#e8decb]">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8a5d14]">
                01 / About Myself · The Garage Bench
              </span>
              <span className="font-hieroglyph text-lg text-[#1a1815]" aria-hidden="true">
                {"\u{1309D}\u{1334B}"}
              </span>
            </div>
            <h3 className="font-marcellus text-2xl sm:text-[28px] text-[#1a1815] leading-[1.15]">
              Before pixels, I rebuilt my own car by hand.
            </h3>
            <p className="font-sans text-sm text-[#4d5350] leading-[1.6]">
              Working inside mechanical seams taught me a rule I never broke: sleek paint hides nothing when pressure hits a weak joint.
            </p>
          </div>

          <div
            ref={caption1Ref}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-10 right-5 sm:right-10 max-w-[440px] rounded-2xl border border-[#cbb99b] bg-[#fffcf6]/95 backdrop-blur-md p-6 shadow-[0_20px_50px_rgba(32,24,10,0.16)] space-y-3"
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#e8decb]">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8a5d14]">
                02 / About Myself · Endurance &amp; Stone
              </span>
              <span className="font-hieroglyph text-lg text-[#1a1815]" aria-hidden="true">
                {"\u{13250}\u{133DE}"}
              </span>
            </div>
            <h3 className="font-marcellus text-2xl sm:text-[28px] text-[#1a1815] leading-[1.15]">
              Shaped by survival cinema and carved history.
            </h3>
            <p className="font-sans text-sm text-[#4d5350] leading-[1.6]">
              Just like ancient stone temples still stand after centuries, I design and code software meant to hold together under real-world chaos.
            </p>
          </div>

          <div
            ref={caption2Ref}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-10 left-5 sm:left-10 max-w-[440px] rounded-2xl border border-[#cbb99b] bg-[#fffcf6]/95 backdrop-blur-md p-6 shadow-[0_20px_50px_rgba(32,24,10,0.16)] space-y-3"
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#e8decb]">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8a5d14]">
                03 / About Myself · Into the Six Doors
              </span>
              <span className="font-hieroglyph text-lg text-[#1a1815]" aria-hidden="true">
                {"\u{131F3}\u{132F9}"}
              </span>
            </div>
            <h3 className="font-marcellus text-2xl sm:text-[28px] text-[#1a1815] leading-[1.15]">
              From Chennai to clinics, mandis, and classrooms.
            </h3>
            <p className="font-sans text-sm text-[#4d5350] leading-[1.6]">
              Ahead are six carved doorways—each holding a live system I designed or engineered from scratch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
