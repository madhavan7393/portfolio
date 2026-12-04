"use client";

import React, { useState } from "react";
import { RotateCcw, Volume2 } from "lucide-react";

interface Tile {
  id: string;
  role: "subject" | "object" | "verb" | "sensory";
  ta: string;
  en: string;
  tone: string;
}

const TILES: Tile[] = [
  { id: "amma", role: "subject", ta: "அம்மா", en: "Mom", tone: "bg-[#f3ece1] border-[#8e3b2e] text-[#14100b]" },
  { id: "thatha", role: "subject", ta: "தாத்தா", en: "Grandpa", tone: "bg-[#f3ece1] border-[#8e3b2e] text-[#14100b]" },
  { id: "poori", role: "object", ta: "பூரி", en: "Poori", tone: "bg-[#eae0d0] border-[#b84a24] text-[#14100b]" },
  { id: "dosai", role: "object", ta: "தோசை", en: "Dosa", tone: "bg-[#eae0d0] border-[#b84a24] text-[#14100b]" },
  { id: "thanni", role: "object", ta: "தண்ணீர்", en: "Water", tone: "bg-[#eae0d0] border-[#3c5a6e] text-[#14100b]" },
  { id: "venum", role: "verb", ta: "வேணும்", en: "Want", tone: "bg-[#e3ebdf] border-[#2d6a4f] text-[#14100b]" },
  { id: "satham", role: "sensory", ta: "ரொம்ப சத்தம்", en: "Too Loud!", tone: "bg-[#f5dada] border-[#98263e] text-[#14100b]" },
];

function buildNaturalSov(selected: Tile[]) {
  if (selected.length === 0) {
    return {
      rawOrder: "Tap tiles below in any order (even Verb before Noun)",
      tamil: "பூரி வேணும் — tap tiles to test Tamil SOV assembly",
      hindi: "",
      english: "",
      note: "Traditional Western AACs output broken English SVO ('வேணும் பூரி'). Kural normalizes into Subject-Object-Verb.",
      emergency: false,
    };
  }

  const rawOrder = selected.map((t) => `${t.ta} (${t.en})`).join(" + ");
  const subject = selected.find((t) => t.role === "subject");
  const obj = selected.find((t) => t.role === "object");
  const verb = selected.find((t) => t.role === "verb");
  const sensory = selected.find((t) => t.role === "sensory");

  if (sensory) {
    const prefixTa = subject ? `${subject.ta}, ` : "";
    const prefixEn = subject ? `${subject.en}, ` : "";
    return {
      rawOrder,
      tamil: `${prefixTa}இங்க ரொம்ப சத்தமா இருக்கு, அமைதியா இருக்கலாமா?`,
      hindi: `${subject?.id === "amma" ? "अम्मा, " : ""}यहाँ बहुत शोर है, शांत कर दीजिए।`,
      english: `${prefixEn}It's too loud here, please make it quiet.`,
      note: "Sensory overload shortcut bypasses multi-step syntax and alerts caregivers immediately.",
      emergency: true,
    };
  }

  if (obj) {
    const subTa = subject ? `${subject.ta}, எனக்கு ` : "எனக்கு ";
    const subHi = subject ? `${subject.id === "amma" ? "अम्मा, मुझे " : "दादाजी, मुझे "}` : "मुझे ";
    const subEn = subject ? `${subject.en}, I ` : "I ";

    const objHiMap: Record<string, string> = {
      poori: "पूरी",
      dosai: "डोसा",
      thanni: "पानी",
    };

    return {
      rawOrder,
      tamil: `${subTa}${obj.ta} ${verb ? verb.ta : "வேணும்"}.`,
      hindi: `${subHi}${objHiMap[obj.id] || obj.en} चाहिए।`,
      english: `${subEn}want ${obj.en}.`,
      note:
        selected[0]?.role === "verb"
          ? "SOV Auto-Fix: Verb tapped first → Kural reordered into natural Tamil Subject-Object-Verb!"
          : "Natural SOV grammar constructed across Tamil, Hindi, and English simultaneously.",
      emergency: false,
    };
  }

  return {
    rawOrder,
    tamil: selected.map((t) => t.ta).join(" "),
    hindi: selected.map((t) => t.en).join(" "),
    english: selected.map((t) => t.en).join(" "),
    note: "Add an item (பூரி / தோசை / தண்ணீர்) to see SOV sentence inflection.",
    emergency: false,
  };
}

export function KuralSovPlayground({ compact = false }: { compact?: boolean }) {
  const [picked, setPicked] = useState<Tile[]>([TILES[5], TILES[2]]);
  const [oneToOneCausality, setOneToOneCausality] = useState(true);
  const [zoomFlash, setZoomFlash] = useState<string | null>(null);

  const output = buildNaturalSov(picked);

  const toggleTile = (tile: Tile) => {
    setZoomFlash(tile.ta);
    setTimeout(() => setZoomFlash(null), 650);

    setPicked((prev) => {
      if (prev.some((t) => t.id === tile.id)) {
        return prev.filter((t) => t.id !== tile.id);
      }
      return [...prev.slice(-2), tile];
    });

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const text = oneToOneCausality ? tile.en : buildNaturalSov([...picked, tile]).english;
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
      } catch {
        // ignore audio restriction
      }
    }
  };

  return (
    <div
      className={`border border-[#8e3b2e]/50 bg-[#f3ece1] text-[#14100b] ${compact ? "p-4" : "p-5 sm:p-6"
        } relative overflow-hidden`}
    >
      {zoomFlash && (
        <div className="pointer-events-none absolute top-3 right-3 px-3 py-1 bg-[#8e3b2e] text-white text-xs font-bold shadow">
          {zoomFlash}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[#14100b]/15">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 bg-[#8e3b2e] text-white font-mono-tech text-[10px] uppercase tracking-[0.14em]">
            LIVE SOV ENGINE
          </span>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em]">
            Tamil · Hindi · EN
          </span>
        </div>

        <button
          type="button"
          onClick={() => setOneToOneCausality((v) => !v)}
          className="px-2.5 py-1 border border-[#14100b]/35 font-mono-tech text-[10px] uppercase tracking-[0.1em] cursor-pointer hover:bg-black/5"
        >
          1-to-1 Causality: {oneToOneCausality ? "ON" : "OFF"}
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {TILES.map((tile) => {
          const isSelected = picked.some((t) => t.id === tile.id);
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => toggleTile(tile)}
              className={`min-h-[48px] px-3.5 py-2 border-2 text-left transition active:scale-95 cursor-pointer ${tile.tone
                } ${isSelected ? "ring-2 ring-[#8e3b2e] shadow-md -translate-y-0.5" : "opacity-85 hover:opacity-100"}`}
            >
              <div className="font-tamil text-sm font-bold leading-tight">{tile.ta}</div>
              <div className="text-[10px] font-mono-tech uppercase opacity-75">
                {tile.en} · {tile.role}
              </div>
            </button>
          );
        })}
      </div>

      <div
        className={`border p-4 transition ${output.emergency
          ? "bg-rose-100 border-[#98263e]"
          : "bg-white/90 border-[#14100b]/25"
          }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="font-mono-tech text-[10px] text-[#6c6054]">
            Tap sequence: {output.rawOrder}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined" && "speechSynthesis" in window && output.english) {
                  window.speechSynthesis.cancel();
                  window.speechSynthesis.speak(new SpeechSynthesisUtterance(output.english));
                }
              }}
              className="p-1.5 bg-[#8e3b2e] text-white hover:bg-[#6e2a20] cursor-pointer"
              aria-label="Speak sentence"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPicked([])}
              className="p-1.5 border border-[#14100b]/30 hover:bg-black/5 cursor-pointer"
              aria-label="Reset tiles"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="font-tamil text-lg font-bold tracking-tight text-[#14100b]">
          {output.tamil}
        </p>
        {output.hindi && (
          <p className="text-xs text-[#4b3e33] mt-0.5">
            {output.hindi} · <span className="italic">{output.english}</span>
          </p>
        )}
        <p className="font-ink-note text-xl text-[#8e3b2e] mt-2">
          {output.note}
        </p>
      </div>
    </div>
  );
}
