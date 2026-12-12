"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

interface MotionVideoCardProps {
  reelNum: string;
  src: string;
  isGif?: boolean;
  title: string;
  intent: string;
  inkNote: string;
  tools: string[];
}

function FilmReelCard({
  reelNum,
  src,
  isGif,
  title,
  intent,
  inkNote,
  tools,
}: MotionVideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (isGif) return;
    const el = cardRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            vid.play().then(() => setPlaying(true)).catch(() => { });
          } else {
            vid.pause();
            setPlaying(false);
          }
        }
      },
      { threshold: [0, 0.35, 0.7] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isGif]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => { });
      setPlaying(true);
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  return (
    <div
      ref={cardRef}
      className="border border-[var(--border-strong)] bg-[var(--bg-card)] flex flex-col"
    >
      <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--border)] font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
        <span className="text-[var(--accent)]">{reelNum}</span>
        <span>{tools.join(" · ")}</span>
      </div>

      <div className="relative aspect-[16/10] bg-black overflow-hidden border-b border-[var(--border)]">
        {isGif ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={src} alt={title} className="w-full h-full object-cover" />
        ) : (
          <video
            ref={videoRef}
            src={src}
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
        )}

        {!isGif && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause reel" : "Play reel"}
            className="absolute bottom-3 right-3 w-8 h-8 bg-[#0d0a08]/85 border border-white/25 text-white flex items-center justify-center hover:border-[var(--accent)] transition cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
        <div>
          <h4 className="font-serif-display text-2xl">{title}</h4>
          <p className="text-xs text-[var(--fg-muted)] mt-1.5 leading-relaxed">
            {intent}
          </p>
        </div>
        <p className="font-ink-note text-xl text-[var(--accent-bright)] pt-1">
          {inkNote}
        </p>
      </div>
    </div>
  );
}

export function MotionGallery() {
  const [hoveredPriority, setHoveredPriority] = useState(false);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Coded Micro-Motion Reel */}
        <div
          onMouseEnter={() => setHoveredPriority(true)}
          onMouseLeave={() => setHoveredPriority(false)}
          onClick={() => setHoveredPriority((v) => !v)}
          className="border border-[var(--border-strong)] bg-[var(--bg-card)] flex flex-col justify-between cursor-pointer"
        >
          <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--border)] font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
            <span className="text-[var(--accent)]">REEL 01 // CODED INTENT</span>
            <span>HOVER OR TAP STATE</span>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-center bg-[var(--bg-elevated)] border-b border-[var(--border)]">
            <div className="border border-[var(--border-strong)] bg-[var(--bg)] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">4:00 PM · Speech Evaluation</p>
                  <p className="font-mono-tech text-[11px] text-[var(--fg-muted)] mt-0.5">
                    Aarav K. · Room 2 · Therapist Cockpit
                  </p>
                </div>
                <span className="px-3 py-1.5 bg-[var(--accent)] text-white font-mono-tech text-[10px] uppercase tracking-[0.12em]">
                  START SESSION
                </span>
              </div>
              <div
                className={`grid transition-all duration-300 ${hoveredPriority
                  ? "grid-rows-[1fr] opacity-100 mt-4 pt-3 border-t border-[var(--border)]"
                  : "grid-rows-[0fr] opacity-0"
                  }`}
              >
                <div className="overflow-hidden flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)]">
                    Intent revealed:
                  </span>
                  <div className="flex gap-2">
                    <span className="px-2.5 py-1 border border-[var(--border-strong)] text-[11px] font-mono-tech">
                      MARK COMPLETE
                    </span>
                    <span className="px-2.5 py-1 border border-[#8e3b2e] text-[#d96b34] text-[11px] font-mono-tech">
                      NO SHOW
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 space-y-1.5">
            <h4 className="font-serif-display text-2xl">
              Māvanta Priority Card Hover Dynamics
            </h4>
            <p className="text-xs text-[var(--fg-muted)] leading-relaxed">
              Secondary destructive actions stay hidden until deliberate intent—protecting therapists from accidental clicks between sessions.
            </p>
            <p className="font-ink-note text-xl text-[var(--accent-bright)] pt-1">
              Motion as calm restraint, not decoration.
            </p>
          </div>
        </div>

        <FilmReelCard
          reelNum="REEL 02 // FIELD ALIGNMENT"
          src="/assets/motion/tnau-card-sorting.gif"
          isGif
          title="TNAU Faculty Card-Sort Choreography"
          intent="Animated visual sorting inside remote Coimbatore stakeholder calls helped agricultural professors prioritize 15 competing modules fast."
          inkNote="Professors agreed verbally—motion forced real choices."
          tools={["FIGJAM", "STAKEHOLDER LAB"]}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FilmReelCard
          reelNum="REEL 03 // PRECISION"
          src="/assets/motion/toolseffect.mp4"
          title="Vernier & Caliper Rhythm"
          intent="Exploring mechanical grid tolerances translated into rhythmic state transitions."
          inkNote="Measure twice before moving pixels."
          tools={["MOTION STUDY", "35% VIEWPORT"]}
        />
        <FilmReelCard
          reelNum="REEL 04 // PACING"
          src="/assets/motion/I_want_to_202602101258_5qbko.mp4"
          title="Low-Arousal Kinetic Pacing"
          intent="Calm easing study designed to prevent sensory overload in pediatric & assistive tools."
          inkNote="Slow breath beats snappy bounce."
          tools={["ASSISTIVE PACING"]}
        />
        <FilmReelCard
          reelNum="REEL 05 // PSYCHOLOGY"
          src="/assets/motion/Whisk_m2yknty5ety5eznk1iy2etytegojrtllfgm40ym.mp4"
          title="Cognitive Spectrum Flow"
          intent="Visualizing how fact-based vs intuitive mental models respond to color & warmth."
          inkNote="Socionics & perception in motion."
          tools={["VISUAL METAPHOR"]}
        />
      </div>
    </div>
  );
}
