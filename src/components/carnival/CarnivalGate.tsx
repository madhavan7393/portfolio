"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SplitFlapText } from "@/components/carnival/SplitFlapText";

interface CarnivalGateProps {
  onEnter: () => void;
  onCoinInsert?: () => void;
}

export function CarnivalGate({ onEnter, onCoinInsert }: CarnivalGateProps) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "crank" | "rating" | "fading">("idle");
  const [headHovered, setHeadHovered] = useState(false);

  useEffect(() => {
    if (!headHovered) return;
    const t = window.setTimeout(() => setHeadHovered(false), 2600);
    return () => window.clearTimeout(t);
  }, [headHovered]);
  const crankVideoRef = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);

  const finishGate = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setPhase("fading");
    onEnter();
  };

  const triggerEnter = () => {
    if (phase !== "idle") return;
    onCoinInsert?.();

    if (prefersReduced) {
      finishGate();
      return;
    }

    setPhase("crank");
  };

  // Phase 2: Play booth-crank-open.mp4 -> transition to Green-Band Rating Card
  useEffect(() => {
    if (phase !== "crank") return;
    const v = crankVideoRef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {
        setPhase("rating");
      });
    }
    const safety = window.setTimeout(() => {
      setPhase((p) => (p === "crank" ? "rating" : p));
    }, 4400);
    return () => window.clearTimeout(safety);
  }, [phase]);

  // Phase 3: Show Green-Band Rating Card (~2.3s) -> hand off seamlessly to Hero gate-opening.mp4
  useEffect(() => {
    if (phase !== "rating") return;
    const timer = window.setTimeout(finishGate, 2300);
    return () => window.clearTimeout(timer);
  }, [phase]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0B0807] text-[#EAE0D2] select-none transition-opacity duration-500 ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Phase 1 & 2: Shared 16:9 Stage (locked aspect + scale-[1.14] hides corner watermark on both) */}
      {(phase === "idle" || phase === "crank") && (
        <div
          onClick={phase === "idle" ? triggerEnter : undefined}
          role={phase === "idle" ? "button" : undefined}
          tabIndex={phase === "idle" ? 0 : undefined}
          onKeyDown={
            phase === "idle"
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    triggerEnter();
                  }
                }
              : undefined
          }
          aria-label={phase === "idle" ? "Click to activate the carnival booth" : undefined}
          className={`relative flex h-full w-full items-center justify-center overflow-hidden ${
            phase === "idle" ? "cursor-pointer" : ""
          }`}
        >
          <div className="relative min-w-full min-h-full aspect-video shrink-0 scale-[1.14]">
            {phase === "idle" && (
              <>
                <img
                  src="/assets/carnival/videoboothbg.webp"
                  alt="Vintage wooden carnival booth in a dimly lit room"
                  className="h-full w-full object-cover"
                />

                {/* Automaton Character Locked Inside the Wooden Booth Window */}
                <div
                  onMouseEnter={() => setHeadHovered(true)}
                  onMouseLeave={() => setHeadHovered(false)}
                  className="absolute left-[45.7%] top-[39.1%] w-[8.2%] h-[23.1%] overflow-hidden rounded-[2px] bg-[#080505] shadow-[inset_0_0_16px_rgba(0,0,0,0.92)]"
                >
                  <video
                    src="/assets/carnival/automaton-idle.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover object-top scale-[1.45]"
                  />
                </div>
              </>
            )}

            {phase === "crank" && (
              <video
                ref={crankVideoRef}
                src="/assets/carnival/booth-crank-open.mp4"
                autoPlay
                muted
                playsInline
                preload="auto"
                onEnded={() => setPhase("rating")}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 42% at 50% 44%, transparent 22%, rgba(6,5,5,0.58) 72%, rgba(5,4,4,0.96) 100%), linear-gradient(180deg, rgba(6,5,5,0.88) 0%, rgba(6,5,5,0.16) 28%, rgba(6,5,5,0.12) 55%, rgba(6,5,5,0.88) 78%, rgba(5,4,4,0.98) 100%)",
            }}
          />

          <AnimatePresence>
            {phase === "idle" && headHovered && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="pointer-events-none fixed inset-x-4 bottom-16 sm:bottom-20 z-30 flex justify-center"
              >
                <SplitFlapText text="You really want to start this?" />
              </motion.div>
            )}
          </AnimatePresence>

          {phase === "idle" && (
            <a
              href="https://old.madhvan.site/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="absolute top-6 right-6 z-30 rounded-full border border-[#EAE0D2]/40 bg-[#0A0707]/65 backdrop-blur-sm px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#EAE0D2]/90 hover:bg-[#EAE0D2] hover:text-[#0A0707] transition-colors"
            >
              No Drama →
            </a>
          )}

          {phase === "idle" && (
            <p className="pointer-events-none absolute bottom-7 sm:bottom-9 inset-x-4 text-center font-spirax text-[clamp(1rem,2.2vw,1.45rem)] leading-[1.45] text-[#EE2B24] drop-shadow-[0_4px_18px_rgba(0,0,0,0.96)]">
              <span className="font-rye text-[1.3em] leading-none align-baseline mr-0.5">C</span>
              lick me... if you&apos;re brave enough
            </p>
          )}

          {phase === "crank" && (
            <button
              type="button"
              onClick={finishGate}
              className="absolute top-5 right-5 z-30 rounded-full border border-[#EAE0D2]/25 bg-[#080606]/70 px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#EAE0D2]/85 backdrop-blur-md hover:border-[#EE2B24] hover:text-white transition cursor-pointer"
            >
              Skip →
            </button>
          )}
        </div>
      )}

      {/* Phase 3: Designer MPAA Green-Band Rating Screen */}
      {phase === "rating" && (
        <div className="fixed inset-0 z-20 flex flex-col items-center justify-center bg-[#0C6B29] px-5 text-white text-center font-sans">
          <div className="max-w-2xl w-full space-y-6 drop-shadow-[0_2px_2px_rgba(0,0,0,0.45)]">
            <div className="space-y-1.5 tracking-[0.06em] uppercase">
              <p className="text-xs sm:text-sm font-medium">
                THE FOLLOWING <span className="font-extrabold text-sm sm:text-base">PREVIEW</span> HAS BEEN APPROVED FOR
              </p>
              <p className="text-sm sm:text-base font-extrabold tracking-[0.1em]">
                ALL PRODUCT TEAMS &amp; FOUNDERS
              </p>
              <p className="text-[11px] sm:text-xs font-medium">
                BY THE GUILD OF DESIGN ENGINEERS, INC.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.08em] uppercase">
                THE PORTFOLIO ADVERTISED HAS BEEN RATED
              </p>

              <div className="mx-auto max-w-lg border-2 border-white">
                <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[76px_1fr] border-b-2 border-white">
                  <div className="flex items-center justify-center border-r-2 border-white py-2 font-serif text-3xl sm:text-4xl font-black">
                    R
                  </div>
                  <div className="flex flex-col justify-center px-3 py-1.5 text-center">
                    <p className="text-base sm:text-xl font-extrabold tracking-[0.14em] uppercase leading-tight">
                      RESTRICTED
                    </p>
                    <p className="text-[8.5px] sm:text-[10px] tracking-[0.04em] uppercase border-t border-white/70 mt-1 pt-0.5">
                      CONTAINS UNFILTERED UX RESEARCH, SYSTEMS THINKING &amp; SHIPPED CODE
                    </p>
                  </div>
                </div>
                <div className="px-3 py-1.5 text-[10px] sm:text-xs font-bold tracking-[0.1em] uppercase">
                  COMPLEX WORKFLOWS, EMPATHY &amp; HORROR-GRADE CRAFT
                </div>
              </div>
            </div>

            <div className="mx-auto max-w-lg flex items-center justify-between text-[10px] sm:text-xs font-semibold tracking-[0.04em] pt-1">
              <span>madhavan.site</span>
              <span>v.MMXXVI · ARCHIVE</span>
            </div>
          </div>

          <button
            type="button"
            onClick={finishGate}
            className="absolute top-5 right-5 rounded-full border border-white/40 bg-black/25 px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white hover:bg-black/45 transition cursor-pointer"
          >
            Skip →
          </button>
        </div>
      )}
    </div>
  );
}
