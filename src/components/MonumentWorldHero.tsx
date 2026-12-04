"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Compass, Film, Sparkles, Volume2, VolumeX, Wrench } from "lucide-react";
import { ChiseledWordmark } from "./ChiseledWordmark";
import { workshopAudio } from "@/lib/workshopAudio";

interface MonumentWorldHeroProps {
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onJumpToChronicle: () => void;
  onJumpToWork: () => void;
  onJumpToLab: () => void;
}

/**
 * 100% Sunlit Cream Travertine Experience:
 * p 0.00–0.09: Text & side cards gently lift & clear away, leaving ONLY the rotating cream plinth.
 * p 0.06–0.32: The SAME rotating plinth smoothly centers & scales up cleanly (zero size jump / zero duplicate plinth).
 * p 0.25–1.00: Seamless crossfade at matching closeup rim (3.5s) straight inside the carved N-E-S-W compass hall (0:06-0:10).
 */
export function MonumentWorldHero({
  audioEnabled,
  onToggleAudio,
  onJumpToChronicle,
  onJumpToWork,
  onJumpToLab,
}: MonumentWorldHeroProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const stage1Ref = useRef<HTMLDivElement | null>(null);
  const heroUiRef = useRef<HTMLDivElement | null>(null);
  const leftBeaconsRef = useRef<HTMLDivElement | null>(null);
  const rightBeaconsRef = useRef<HTMLDivElement | null>(null);
  const heroCueRef = useRef<HTMLButtonElement | null>(null);
  const plinthWrapRef = useRef<HTMLDivElement | null>(null);
  const stage2Ref = useRef<HTMLDivElement | null>(null);
  const videoWrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const caption0Ref = useRef<HTMLDivElement | null>(null);
  const caption1Ref = useRef<HTMLDivElement | null>(null);

  const [hoveredBeacon, setHoveredBeacon] = useState<string | null>(null);
  const lastPhaseRef = useRef<number>(0);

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

      const phase = current < 0.25 ? 0 : current < 0.65 ? 1 : 2;
      if (phase !== lastPhaseRef.current) {
        lastPhaseRef.current = phase;
        if (audioEnabled) workshopAudio.playDialDetent();
      }

      // 1. Clear hero title + side cards + scroll cue cleanly BEFORE plinth zooms (prevents text/card overlap!)
      const uiOut = easeInOut(range(current, 0.0, 0.09));
      const uiOp = (1 - uiOut).toFixed(3);
      if (heroUiRef.current) {
        heroUiRef.current.style.opacity = uiOp;
        heroUiRef.current.style.transform = `translate3d(0, ${(-uiOut * 28).toFixed(1)}px, 0)`;
      }
      if (leftBeaconsRef.current) {
        leftBeaconsRef.current.style.opacity = uiOp;
        leftBeaconsRef.current.style.transform = `translate3d(${(-uiOut * 28).toFixed(1)}px, -50%, 0)`;
      }
      if (rightBeaconsRef.current) {
        rightBeaconsRef.current.style.opacity = uiOp;
        rightBeaconsRef.current.style.transform = `translate3d(${(uiOut * 28).toFixed(1)}px, -50%, 0)`;
      }
      if (heroCueRef.current) {
        heroCueRef.current.style.opacity = uiOp;
      }

      // 2. Smoothly center & zoom the SAME rotating Stage 1 plinth cleanly without any snap jump
      if (stage1Ref.current && plinthWrapRef.current) {
        const zoomT = easeInOut(range(current, 0.03, 0.34));
        const s1FadeOut = range(current, 0.26, 0.38);
        // Move plinth center up slightly toward vertical viewport center as text exits, and scale 1.0 -> 2.35
        const shiftY = -zoomT * 90;
        const scale = 1.0 + zoomT * 1.35;
        plinthWrapRef.current.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        stage1Ref.current.style.opacity = (1 - s1FadeOut).toFixed(3);
        stage1Ref.current.style.pointerEvents = s1FadeOut > 0.85 ? "none" : "auto";
      }

      // 3. Reveal Stage 2 starting from 3.4s (closeup gold-cracked stone rim entrance -> 0:06 compass hall -> 0:08 murals!)
      // Starting at ~3.4s skips the distant duplicate wide plinth (0:00-0:03) so there is zero double-plinth snap!
      if (stage2Ref.current && videoWrapRef.current) {
        const s2In = easeInOut(range(current, 0.24, 0.38));
        stage2Ref.current.style.opacity = s2In.toFixed(3);
        stage2Ref.current.style.pointerEvents = s2In < 0.12 ? "none" : "auto";

        const settleScale = 1.08 - range(current, 0.24, 0.55) * 0.08;
        videoWrapRef.current.style.transform = `scale(${settleScale.toFixed(3)})`;

        const vid = videoRef.current;
        if (vid && vid.readyState >= 2 && Number.isFinite(vid.duration) && vid.duration > 4) {
          const entryOffsetSec = Math.min(3.4, vid.duration * 0.34);
          const remainingSec = Math.max(vid.duration - 0.08 - entryOffsetSec, 1);
          const vProg = range(current, 0.24, 0.96);
          const targetTime = entryOffsetSec + vProg * remainingSec;
          if (Math.abs(targetTime - lastSeekTime) > 0.015) {
            lastSeekTime = targetTime;
            vid.currentTime = targetTime;
          }
        }
      }

      // 4. Narrative caption panels synced inside the sunlit compass chamber (0:06-0:10)
      if (caption0Ref.current && caption1Ref.current) {
        const c0 = range(current, 0.52, 0.62) * (1 - range(current, 0.72, 0.78));
        const c1 = range(current, 0.76, 0.84);

        caption0Ref.current.style.opacity = c0.toFixed(3);
        caption0Ref.current.style.transform = `translate3d(0, ${((1 - c0) * 14).toFixed(1)}px, 0)`;

        caption1Ref.current.style.opacity = c1.toFixed(3);
        caption1Ref.current.style.transform = `translate3d(0, ${((1 - c1) * 14).toFixed(1)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    computeTarget();
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [audioEnabled]);

  const scrollToProgress = (pct: number) => {
    if (!trackRef.current) return;
    const absTop = trackRef.current.getBoundingClientRect().top + window.scrollY;
    const total = Math.max(trackRef.current.offsetHeight - window.innerHeight, 1);
    window.scrollTo({ top: absTop + total * pct, behavior: "smooth" });
    if (audioEnabled) workshopAudio.playDialDetent();
  };

  return (
    <section
      ref={trackRef}
      id="monument"
      className="relative h-[300vh] sm:h-[340vh] w-full bg-[#eee8d8]"
    >
      {/* Sticky Warm Limestone Viewport */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#eee8d8]">
        {/* Top Floating Kural-Style Daylight Pill Header */}
        <header className="absolute top-4 sm:top-6 inset-x-0 z-50 px-4 sm:px-8 pointer-events-none">
          <div className="max-w-[980px] mx-auto pointer-events-auto rounded-full border border-[#c9b99c]/70 bg-[#fffcf6]/86 backdrop-blur-xl shadow-[0_12px_34px_rgba(52,38,18,0.08),inset_0_1px_0_rgba(255,255,255,0.94)] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => scrollToProgress(0)}
              className="flex items-center gap-2.5 text-left cursor-pointer group"
            >
              <span className="w-7 h-7 rounded-full border border-[#9c6d1e]/60 bg-[#f6efe2] text-[#8a5d14] group-hover:bg-[#1a1815] group-hover:text-[#f6efe2] flex items-center justify-center font-monument text-xs font-bold transition-colors">
                M
              </span>
              <span className="font-monument text-sm sm:text-base tracking-[0.06em] font-semibold text-[#1a1815]">
                Madhavan
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-7 font-sans text-[13px] font-medium text-[#574f44]">
              <button
                type="button"
                onClick={() => scrollToProgress(0.64)}
                className="hover:text-[#8a5d14] transition-colors cursor-pointer"
              >
                Inside Stone
              </button>
              <button
                type="button"
                onClick={onJumpToChronicle}
                className="hover:text-[#8a5d14] transition-colors cursor-pointer"
              >
                Chronicle
              </button>
              <button
                type="button"
                onClick={onJumpToWork}
                className="hover:text-[#8a5d14] transition-colors cursor-pointer"
              >
                Work [05]
              </button>
              <button
                type="button"
                onClick={onJumpToLab}
                className="hover:text-[#8a5d14] transition-colors cursor-pointer"
              >
                Live Lab
              </button>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleAudio}
                aria-label="Toggle tactile mechanical audio"
                className={`md:hidden w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                  audioEnabled
                    ? "border-[#9c6d1e] bg-[#9c6d1e]/15 text-[#9c6d1e]"
                    : "border-[#1a1815]/15 text-[#574f44]"
                }`}
              >
                {audioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={onJumpToWork}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1815] hover:bg-[#8a5d14] text-[#f7f2e8] px-4 py-1.5 text-xs sm:text-[13px] font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer"
              >
                Explore Work <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </header>

        {/* =============================================================== */}
        {/* STAGE 1 · SUNLIT CREAM HERO + CHISELED WORDMARK + ROTATING STONE */}
        {/* =============================================================== */}
        <div
          ref={stage1Ref}
          className="absolute inset-0 z-30 flex flex-col items-center justify-between pt-20 sm:pt-24 pb-24 sm:pb-20 px-5 sm:px-10 will-change-transform"
          style={{
            background:
              "linear-gradient(180deg, #f5f0e4 0%, #efe9da 42%, #eee8d8 100%)",
          }}
        >
          <div ref={heroUiRef} className="relative z-20 text-center w-full max-w-[660px] mx-auto space-y-1.5 will-change-transform">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#8a5d14] font-medium">
              Chennai · Architecting Systems Under Pressure &amp; Time
            </p>

            <ChiseledWordmark tone="dark-ink" className="max-w-[560px] mx-auto" />

            <p className="font-sans text-xs sm:text-[15.5px] text-[#564e44] max-w-[54ch] mx-auto leading-relaxed">
              Product designer &amp; hands-on builder — shaped by car self-repair, enduring survival cinema, and Indian architectural history.
            </p>
          </div>

          <div className="relative z-10 w-full max-w-[1220px] flex-1 flex items-center justify-center my-1">
            {/* Left Floating Daylight Stone Beacons */}
            <div ref={leftBeaconsRef} className="hidden lg:flex flex-col gap-9 absolute left-2 xl:left-6 top-1/2 -translate-y-1/2 z-20 will-change-transform">
              {[
                {
                  id: "measure",
                  icon: Compass,
                  label: "Ancient Measure",
                  note: "Architectural dividers & Konark stone proportions before pixels.",
                  delayClass: "orb-float-a",
                },
                {
                  id: "mechanic",
                  icon: Wrench,
                  label: "Open The Block",
                  note: "Diagnose failure inside the seam—engines, RLS SQL & workflows.",
                  delayClass: "orb-float-b",
                },
              ].map((b) => {
                const Icon = b.icon;
                const active = hoveredBeacon === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onMouseEnter={() => {
                      setHoveredBeacon(b.id);
                      if (audioEnabled) workshopAudio.playDialDetent();
                    }}
                    onMouseLeave={() => setHoveredBeacon(null)}
                    onClick={() => scrollToProgress(0.64)}
                    className={`${b.delayClass} text-left max-w-[215px] rounded-2xl border transition-all duration-200 px-3.5 py-2.5 backdrop-blur-md cursor-pointer ${
                      active
                        ? "border-[#8a5d14] bg-[#fffcf6] shadow-[0_14px_34px_rgba(45,32,12,0.12)]"
                        : "border-[#c7b79a]/65 bg-[#faf5eb]/82 hover:border-[#8a5d14]/70"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-[#8a5d14]">
                      <Icon className="w-3.5 h-3.5" />
                      <span className="font-monument text-[11px] uppercase tracking-[0.12em] font-semibold">
                        {b.label}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#574f44] leading-snug mt-1">
                      {b.note}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Clean Centered Continuously Rotating 3D Stone Plinth */}
            <div
              ref={plinthWrapRef}
              className="relative w-full max-w-[650px] sm:max-w-[720px] aspect-[16/9] will-change-transform flex items-center justify-center"
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster="/assets/monument/hero_plinth_rot_poster.webp"
                aria-label="Rotating ancient carved cream sandstone pedestal fractured with golden kintsugi seams"
                className="w-full h-full object-contain select-none pointer-events-none"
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
            </div>

            {/* Right Floating Cinema & Systems Beacons */}
            <div ref={rightBeaconsRef} className="hidden lg:flex flex-col gap-9 absolute right-2 xl:right-6 top-1/2 -translate-y-1/2 z-20 will-change-transform">
              {[
                {
                  id: "cinema",
                  icon: Film,
                  label: "Pressure & Time",
                  note: "Step inside the sunlit stone chamber to view the murals.",
                  delayClass: "orb-float-b",
                  targetPct: 0.78,
                },
                {
                  id: "systems",
                  icon: Sparkles,
                  label: "5 Shipped Systems",
                  note: "Clinics, farmers, students, kirana & offline voice.",
                  delayClass: "orb-float-a",
                  targetPct: -1,
                },
              ].map((b) => {
                const Icon = b.icon;
                const active = hoveredBeacon === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onMouseEnter={() => {
                      setHoveredBeacon(b.id);
                      if (audioEnabled) workshopAudio.playDialDetent();
                    }}
                    onMouseLeave={() => setHoveredBeacon(null)}
                    onClick={() =>
                      b.targetPct < 0 ? onJumpToWork() : scrollToProgress(b.targetPct)
                    }
                    className={`${b.delayClass} text-left max-w-[215px] rounded-2xl border transition-all duration-200 px-3.5 py-2.5 backdrop-blur-md cursor-pointer ${
                      active
                        ? "border-[#8a5d14] bg-[#fffcf6] shadow-[0_14px_34px_rgba(45,32,12,0.12)]"
                        : "border-[#c7b79a]/65 bg-[#faf5eb]/82 hover:border-[#8a5d14]/70"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-[#8a5d14]">
                      <Icon className="w-3.5 h-3.5" />
                      <span className="font-monument text-[11px] uppercase tracking-[0.12em] font-semibold">
                        {b.label}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#574f44] leading-snug mt-1">
                      {b.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            ref={heroCueRef}
            type="button"
            onClick={() => scrollToProgress(0.64)}
            className="relative z-20 inline-flex items-center gap-2 rounded-full border border-[#8a5d14]/40 bg-[#fffcf6]/90 px-4 py-1.5 font-mono-tech text-[10px] sm:text-[10.5px] uppercase tracking-[0.14em] text-[#1a1815] hover:border-[#8a5d14] hover:text-[#8a5d14] shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Scroll inside the stone</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#8a5d14]" />
          </button>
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

          {/* Gentle Daylight Frosted Story Panels Over the Compass & Fresco Sanctuary (0:06-0:10) */}
          <div
            ref={caption0Ref}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-20 left-5 sm:left-10 max-w-md rounded-2xl border border-[#c9b99c]/85 bg-[#fffcf6]/90 backdrop-blur-md px-5 py-4 shadow-[0_14px_38px_rgba(45,32,12,0.12)]"
          >
            <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-[#8a5d14] flex items-center gap-2">
              <span className="font-hieroglyph text-sm text-[#1a1815]" aria-hidden="true">
                {"\u{1309D}\u{1334B}"}
              </span>
              <span>Inside the Stone · 01 Compass &amp; Measure</span>
            </p>
            <h3 className="font-monument text-xl sm:text-2xl text-[#1a1815] mt-1 leading-tight">
              Diagnose the block before painting the shell.
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#4e463c] mt-1.5 leading-relaxed">
              Repairing my own car by hand taught me why sleek surfaces fail whenever unseen seams crack under stress.
            </p>
          </div>

          <div
            ref={caption1Ref}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-20 left-5 sm:left-10 max-w-md rounded-2xl border border-[#c9b99c]/85 bg-[#fffcf6]/90 backdrop-blur-md px-5 py-4 shadow-[0_14px_38px_rgba(45,32,12,0.12)]"
          >
            <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-[#8a5d14] flex items-center gap-2">
              <span className="font-hieroglyph text-sm text-[#1a1815]" aria-hidden="true">
                {"\u{13250}\u{133DE}"}
              </span>
              <span>Inside the Stone · 02 Stone to Ink</span>
            </p>
            <h3 className="font-monument text-xl sm:text-2xl text-[#1a1815] mt-1 leading-tight">
              Pressure &amp; time expose what truly holds.
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#4e463c] mt-1.5 leading-relaxed">
              Ahead: five systems across hospitals, farmer mandis, classrooms, kirana counters &amp; Indian voice tech.
            </p>
          </div>

          <button
            type="button"
            onClick={onJumpToChronicle}
            className="pointer-events-auto absolute bottom-20 right-5 sm:right-10 z-30 rounded-full border border-[#8a5d14]/45 bg-[#fffcf6]/90 backdrop-blur-md px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#1a1815] hover:border-[#8a5d14] hover:text-[#8a5d14] shadow-sm transition-colors cursor-pointer"
          >
            Rosetta Chronicle ↓
          </button>
        </div>
      </div>
    </section>
  );
}
