"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Snowfall from "react-snowfall";
import { AnimatePresence, motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import { workshopAudio } from "@/lib/workshopAudio";
import { SplitFlapText } from "@/components/carnival/SplitFlapText";
import { CarnivalGate } from "@/components/carnival/CarnivalGate";
import { CarnivalHero } from "@/components/carnival/CarnivalHero";
import { CarnivalBooths } from "@/components/carnival/CarnivalBooths";
import { SpiralCoasterDivider } from "@/components/carnival/SpiralCoasterDivider";
import { CarnivalAbout, CarnivalFaq } from "@/components/carnival/CarnivalAbout";
import { CarnivalFooter } from "@/components/carnival/CarnivalFooter";
import { CarnivalHorrorBook } from "@/components/carnival/CarnivalHorrorBook";
import { CarnivalPaintingsGallery } from "@/components/carnival/CarnivalPaintingsGallery";
import { CARNIVAL_PAINTINGS } from "@/data/carnival-paintings";
import { CARNIVAL_PROJECTS } from "@/data/carnival-projects";

const TARGET_VOLUME = 0.34;

const GHOST_PURE_WHITE_STYLE = {
  "--c-ink": "#FFFFFF",
  "--c-body": "#E4E4E7",
  "--c-muted": "#A1A1AA",
  "--c-accent": "#FF2E26",
  "--c-btn": "#DC2626",
  "--c-border": "#3B1E1E",
} as React.CSSProperties;

export function CarnivalHomeClient() {
  const router = useRouter();
  const [entered, setEntered] = useState(false);
  const [playGateVideo, setPlayGateVideo] = useState(false);
  const [soundPlaying, setSoundPlaying] = useState(false);
  const [showBehindMsg, setShowBehindMsg] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    // Only bypass the intro gate when navigating back to a specific section hash (e.g. /#booths);
    // normal page reloads always start fresh from the Automaton Gate.
    if (typeof window !== "undefined" && window.location.hash) {
      setEntered(true);
      setPlayGateVideo(false);
    }
    if (typeof window !== "undefined" && sessionStorage.getItem("carnival_behind_msg") === "1") {
      sessionStorage.removeItem("carnival_behind_msg");
      setShowBehindMsg(true);
      const witchAudio = new Audio("/assets/carnival/sfx/witch.mp3");
      witchAudio.volume = 0.75;
      witchAudio.play().catch(() => {});
    }
    if (typeof window !== "undefined") {
      const preloadCreep = new Audio("/assets/carnival/sfx/creepsong.mp3");
      preloadCreep.preload = "auto";
    }
    return () => {
      if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!showBehindMsg) return;
    const t = window.setTimeout(() => setShowBehindMsg(false), 2000);
    return () => window.clearTimeout(t);
  }, [showBehindMsg]);

  // Preload all landing page images quietly while user is at the Automaton Gate
  useEffect(() => {
    const urls = [
      "/assets/carnival/madhavan-mirror.webp",
      "/assets/carnival/theater-booth.webp",
      "/assets/carnival/carnivaldoll.webp",
      "/assets/carnival/cover.webp",
      "/assets/carnival/page-1.webp",
      "/assets/carnival/page-2.webp",
      "/assets/carnival/page-3.webp",
      "/assets/carnival/page-4.webp",
      "/assets/carnival/page-5.webp",
      "/assets/carnival/page-6.webp",
      "/assets/carnival/page-7.webp",
      ...CARNIVAL_PROJECTS.map((p) => p.image),
      ...CARNIVAL_PAINTINGS.map((p) => p.src),
    ];

    const preload = () => {
      urls.forEach((src) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = src;
      });
    };

    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (typeof ric === "function") {
      ric(preload);
    } else {
      const t = window.setTimeout(preload, 250);
      return () => window.clearTimeout(t);
    }
  }, []);

  const fadeAudioTo = (target: number, onComplete?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);

    const startVol = audio.volume;
    const steps = 24;
    let step = 0;
    fadeTimerRef.current = window.setInterval(() => {
      step++;
      const t = step / steps;
      audio.volume = Math.min(1, Math.max(0, startVol + (target - startVol) * t));
      if (step >= steps) {
        if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
        onComplete?.();
      }
    }, 60);
  };

  const startThemeAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        setSoundPlaying(true);
        workshopAudio.setEnabled(true);
        fadeAudioTo(TARGET_VOLUME);
      })
      .catch(() => {
        setSoundPlaying(false);
      });
  };

  const toggleSound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (soundPlaying) {
      workshopAudio.setEnabled(false);
      fadeAudioTo(0, () => {
        audio.pause();
        setSoundPlaying(false);
      });
      if (typeof window !== "undefined") {
        sessionStorage.setItem("carnival_404_msg", "music");
      }
      router.push("/do-not-enter");
    } else {
      startThemeAudio();
    }
  };

  const handleEnter = () => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("carnival_entered", "1");
    }
    setPlayGateVideo(true);
    setEntered(true);
  };

  const handleReplayGate = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setSoundPlaying(false);
    setPlayGateVideo(false);
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("carnival_entered");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setEntered(false);
  };

  return (
    <div
      style={GHOST_PURE_WHITE_STYLE}
      className="relative min-h-screen bg-[#080808] text-[var(--c-ink)] font-jakarta selection:bg-[var(--c-accent)]/35 selection:text-[var(--c-ink)]"
    >
      <img
        src="/assets/carnival/dark-grain-bg.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover opacity-100"
      />
      <audio ref={audioRef} src="/assets/carnival/carnival-theme.mp3" loop preload="auto" />

      {!entered && <CarnivalGate onEnter={handleEnter} onCoinInsert={startThemeAudio} />}

      {/* Discreet Floating Sound Toggle (top-right) */}
      {entered && (
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundPlaying}
          aria-label={soundPlaying ? "Mute background music" : "Play background music"}
          title={soundPlaying ? "Mute Carnival Theme" : "Play Carnival Theme"}
          className={`fixed top-5 right-5 z-40 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-full border backdrop-blur-md transition-colors cursor-pointer ${soundPlaying
            ? "border-[var(--c-accent)]/75 bg-[#120B0B]/85 text-[var(--c-accent)]"
            : "border-[var(--c-border)] bg-[#0D0909]/80 text-[var(--c-muted)] hover:text-[var(--c-ink)]"
            }`}
        >
          {soundPlaying ? (
            <Volume2 className="w-4 h-4" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      )}

      <main id="top" className="relative z-10 opacity-100">
        <CarnivalHero entered={entered} playGateVideo={playGateVideo} showSnow />
        {entered && (
          <div className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[15]">
              <Snowfall
                snowflakeCount={206}
                speed={[0, 0.5]}
                wind={[-1, 0.5]}
                radius={[0.5, 1.5]}
                color="#dee4fd"
              />
            </div>
            <CarnivalAbout />
            <SpiralCoasterDivider />
            <CarnivalBooths />
            <CarnivalPaintingsGallery />
            <CarnivalFaq />
            <CarnivalHorrorBook />
            <CarnivalFooter onReplayGate={handleReplayGate} />
          </div>
        )}
      </main>

      <AnimatePresence>
        {showBehindMsg && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="pointer-events-none fixed inset-x-4 bottom-6 z-40 flex justify-center"
          >
            <SplitFlapText text="I'm already behind your back" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
