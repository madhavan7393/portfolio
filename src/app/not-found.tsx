"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { SplitFlapText } from "@/components/carnival/SplitFlapText";

export default function NotFound() {
  const router = useRouter();
  const [mode, setMode] = useState<"default" | "music" | "silent" | "escaped">("default");
  const [playingCrank, setPlayingCrank] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [headHovered, setHeadHovered] = useState(false);

  useEffect(() => {
    if (!headHovered) return;
    const t = window.setTimeout(() => setHeadHovered(false), 2600);
    return () => window.clearTimeout(t);
  }, [headHovered]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const msg = sessionStorage.getItem("carnival_404_msg");
    if (msg === "music" || msg === "silent" || msg === "escaped") {
      setMode(msg);
      sessionStorage.removeItem("carnival_404_msg");
    }
  }, []);

  useEffect(() => {
    const shouldLoop = (playingCrank && mode === "silent") || mode === "escaped";
    const shouldPlayOnce =
      mode === "music" || mode === "default" || (mode === "silent" && !playingCrank);
    if (!shouldLoop && !shouldPlayOnce) return;

    const src = shouldLoop
      ? "/assets/carnival/sfx/witch.mp3"
      : "/assets/carnival/sfx/creepsong.mp3";
    const audio = new Audio(src);
    audio.preload = "auto";
    audio.loop = shouldLoop;
    audio.volume = 0.75;
    audio.play().catch(() => {});
    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [playingCrank, mode]);

  useEffect(() => {
    if (!playingCrank) return;
    const t = window.setTimeout(() => {
      setFadingOut(true);
    }, 4500);
    return () => window.clearTimeout(t);
  }, [playingCrank]);

  useEffect(() => {
    if (!fadingOut) return;
    const t = window.setTimeout(() => {
      if (mode === "silent" && typeof window !== "undefined") {
        sessionStorage.setItem("carnival_behind_msg", "1");
        sessionStorage.setItem("carnival_booth_escaped", "1");
      }
      router.push("/#top");
    }, 550);
    return () => window.clearTimeout(t);
  }, [fadingOut, mode, router]);

  return (
    <main
      onClick={() => {
        if (mode === "escaped") {
          setFadingOut(true);
        } else if (!playingCrank) {
          setPlayingCrank(true);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Return to homepage"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (mode === "escaped") {
            setFadingOut(true);
          } else if (!playingCrank) {
            setPlayingCrank(true);
          }
        }
      }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-[#060505] text-[#EAE0D2] px-5 py-8 sm:py-10 select-none cursor-pointer"
    >
      {playingCrank && (
        <audio
          src="/assets/carnival/Insidious1.mp3"
          autoPlay
          ref={(el) => {
            if (el) el.volume = 0.5;
          }}
        />
      )}
      {mode === "escaped" && !fadingOut && (
        <audio
          src="/assets/carnival/Insidious2.mp3"
          autoPlay
          ref={(el) => {
            if (el) {
              el.volume = 0.5;
              el.play().catch(() => {
                const resume = () => {
                  el.play().catch(() => {});
                  window.removeEventListener("pointerdown", resume);
                };
                window.addEventListener("pointerdown", resume, { once: true });
              });
            }
          }}
        />
      )}

      {playingCrank && (
        <motion.div
          initial={{ opacity: 0, scale: 1.24 }}
          animate={{ opacity: 1, scale: 1.36 }}
          transition={{
            opacity: { duration: 0.45, ease: "easeOut" },
            scale: { duration: 4.8, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 overflow-hidden bg-[#060505]"
        >
          <video
            src={
              mode === "silent"
                ? "/assets/carnival/booth-crank-open12.mp4"
                : "/assets/carnival/booth-crank-open1.mp4"
            }
            autoPlay
            playsInline
            onEnded={() => setFadingOut(true)}
            className="h-full w-full object-cover"
          />
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: fadingOut ? 1 : 0 }}
            transition={{ duration: 0.55, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0 bg-[#060505]"
          />
        </motion.div>
      )}
      {/* Background: Exact 1st Page Automaton Booth Stage (16:9 locked, watermark cropped out) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <div className="relative min-w-full min-h-full aspect-video shrink-0 scale-[1.14]">
          <img
            src="/assets/carnival/videoboothbg.webp"
            alt=""
            className="pointer-events-none h-full w-full object-cover"
          />

          {/* Looping Automaton Inside the Booth Window (Hidden when escaped) */}
          <div
            onMouseEnter={mode === "escaped" ? undefined : () => setHeadHovered(true)}
            onMouseLeave={mode === "escaped" ? undefined : () => setHeadHovered(false)}
            className="absolute left-[45.7%] top-[39.1%] w-[8.2%] h-[23.1%] overflow-hidden rounded-[2px] bg-[#080505] shadow-[inset_0_0_16px_rgba(0,0,0,0.92)]"
          >
            {mode !== "escaped" && (
              <video
                src="/assets/carnival/automaton-idle.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="pointer-events-none h-full w-full object-cover object-top scale-[1.45]"
              />
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {headHovered && !playingCrank && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pointer-events-none fixed inset-x-4 bottom-24 sm:bottom-28 z-30 flex justify-center"
          >
            <SplitFlapText text="You really want to start this?" />
          </motion.div>
        )}
      </AnimatePresence>

      {mode === "music" && !playingCrank && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            router.push("/#top");
          }}
          className="fixed top-6 right-6 z-40 rounded-full border border-[#EAE0D2]/40 bg-[#0A0707]/65 backdrop-blur-sm px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#EAE0D2]/90 hover:bg-[#EAE0D2] hover:text-[#0A0707] transition-colors cursor-pointer"
        >
          I am Sorry
        </button>
      )}

      {/* Vignette: Darkens ceiling & lower floor cleanly while leaving Automaton clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 68% 42% at 50% 44%, transparent 22%, rgba(6,5,5,0.58) 72%, rgba(5,4,4,0.96) 100%), linear-gradient(180deg, rgba(6,5,5,0.88) 0%, rgba(6,5,5,0.16) 28%, rgba(6,5,5,0.12) 55%, rgba(6,5,5,0.88) 78%, rgba(5,4,4,0.98) 100%)",
        }}
      />

      {/* Top: 'Big mistake' on mute trapdoor, 'Stop clicking.' on footer booth, empty on escaped, '?' + '404' on normal 404 */}
      {mode === "music" ? (
        <header className="relative z-10 flex flex-col items-center text-center">
          <h1 className="mt-2 font-spirax text-[clamp(2.4rem,5vw,4rem)] leading-none tracking-[0.04em] text-[#EE2B24] drop-shadow-[0_0_26px_rgba(238,43,36,0.45)]">
            Big mistake
          </h1>
        </header>
      ) : mode === "silent" ? (
        <header className="relative z-10 flex flex-col items-center text-center">
          <h1 className="mt-2 font-spirax text-[clamp(2.4rem,5vw,4rem)] leading-none tracking-[0.04em] text-[#EE2B24] drop-shadow-[0_0_26px_rgba(238,43,36,0.45)]">
            Stop!
          </h1>
        </header>
      ) : mode === "escaped" ? (
        <div aria-hidden="true" />
      ) : (
        <header className="relative z-10 flex flex-col items-center text-center">
          <span className="font-rye text-sm text-[#EE2B24] opacity-90">?</span>
          <h1 className="mt-1 font-spirax text-[clamp(3rem,6vw,4.75rem)] leading-none tracking-[0.06em] text-[#EE2B24] drop-shadow-[0_0_26px_rgba(238,43,36,0.45)]">
            404
          </h1>
        </header>
      )}

      {/* Center spacer keeps the Automaton head unobstructed */}
      <div aria-hidden="true" className="min-h-[34vh] sm:min-h-[38vh]" />

      {/* Bottom Whisper */}
      {mode === "escaped" ? (
        <p className="relative z-10 whitespace-nowrap text-center font-spirax text-[clamp(0.95rem,3vw,1.8rem)] leading-[1.38] text-[#EE2B24] drop-shadow-[0_4px_18px_rgba(0,0,0,0.96)]">
          <span className="font-rye text-[1.4em] leading-none align-baseline mr-0.5">I</span>
          &nbsp;am with you! See you in the dark.
        </p>
      ) : mode === "silent" ? (
        <p className="relative z-10 max-w-2xl mx-auto px-4 text-center font-spirax text-[clamp(1rem,2.2vw,1.45rem)] leading-[1.45] text-[#EE2B24] drop-shadow-[0_4px_18px_rgba(0,0,0,0.96)]">
          <span className="font-rye text-[1.3em] leading-none align-baseline mr-0.5">T</span>
          his will be the last time you see me
        </p>
      ) : (
        <p className="relative z-10 whitespace-nowrap text-center font-spirax text-[clamp(0.88rem,3.1vw,1.8rem)] leading-[1.38] text-[#EE2B24] drop-shadow-[0_4px_18px_rgba(0,0,0,0.96)]">
          {mode === "music" ? (
            <>
              <span className="font-rye text-[1.4em] leading-none align-baseline mr-0.5">Y</span>
              ou really think you can avoid my music?
            </>
          ) : (
            <>
              <span className="font-rye text-[1.4em] leading-none align-baseline mr-0.5">H</span>
              allucinating? You aren&apos;t supposed to be here.
            </>
          )}
        </p>
      )}
    </main>
  );
}
