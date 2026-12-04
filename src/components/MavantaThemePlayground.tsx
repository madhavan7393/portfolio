"use client";

import React, { useState } from "react";
import { ArrowUpRight, Palette, Layers } from "lucide-react";

/**
 * Authentic Clinic White-Label Color & Radius Engine from Clinic OS (brandingUtils.ts).
 * Strictly focused on therapy clinic branding options (no multi-industry spa/gym/pets fluff).
 */
const CLINIC_COLOR_PRESETS = [
  {
    id: "signature",
    name: "Māvanta Signature",
    clinicExample: "Ārogyam Child Development Centre",
    primary: "#002F1F",
    foreground: "#B2F0D1",
    surface: "#F7FAF8",
    border: "#D4E4DC",
    radiusPx: 4,
    radiusLabel: "4px · Sleek (Default)",
  },
  {
    id: "workspace-blue",
    name: "Workspace Blue",
    clinicExample: "Spandana Speech & Neuro Rehab",
    primary: "#498BDC",
    foreground: "#FFFFFF",
    surface: "#F5F9FE",
    border: "#D4E4F7",
    radiusPx: 6,
    radiusLabel: "6px · Balanced",
  },
  {
    id: "terracotta",
    name: "Terracotta",
    clinicExample: "Kural Pediatric Intervention Studio",
    primary: "#AD6549",
    foreground: "#FFFFFF",
    surface: "#FCF8F6",
    border: "#EDDCD4",
    radiusPx: 8,
    radiusLabel: "8px · Soft",
  },
  {
    id: "charcoal",
    name: "Charcoal",
    clinicExample: "NeuroVita Diagnostics & OT",
    primary: "#404040",
    foreground: "#FFFFFF",
    surface: "#F8F8F8",
    border: "#E0E0E0",
    radiusPx: 0,
    radiusLabel: "0px · Sharp",
  },
  {
    id: "deep-plum",
    name: "Deep Plum",
    clinicExample: "Prana Sensory & Behavioral Clinic",
    primary: "#633E74",
    foreground: "#FFFFFF",
    surface: "#FAF7FC",
    border: "#E6DCEF",
    radiusPx: 4,
    radiusLabel: "4px · Sleek",
  },
  {
    id: "ocean-mist",
    name: "Ocean Mist",
    clinicExample: "Marina Early Intervention Hub",
    primary: "#467F90",
    foreground: "#FFFFFF",
    surface: "#F5FAFB",
    border: "#D5E6EB",
    radiusPx: 6,
    radiusLabel: "6px · Balanced",
  },
];

const ALLOWED_RADII = [
  { px: 0, label: "0px Sharp" },
  { px: 4, label: "4px Sleek" },
  { px: 6, label: "6px Balanced" },
  { px: 8, label: "8px Soft" },
];

export function MavantaThemePlayground() {
  const [selected, setSelected] = useState(CLINIC_COLOR_PRESETS[0]);
  const [radiusPx, setRadiusPx] = useState<number>(CLINIC_COLOR_PRESETS[0].radiusPx);

  return (
    <div className="my-6 border border-[var(--border-strong)] bg-[var(--bg-card)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[var(--border)] bg-[var(--bg-elevated)]">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)] font-semibold flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5" />
            WHITE-LABEL CLINIC BRANDING ENGINE // BRANDINGUTILS.TS
          </span>
          <h4 className="font-serif-display text-2xl sm:text-3xl mt-0.5 text-[var(--fg)] uppercase">
            Clinic Color Presets &amp; Guarded Geometry
          </h4>
        </div>

        <a
          href="https://mavanta.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--fg)] text-[var(--bg)] font-mono-tech text-[10px] uppercase tracking-[0.14em] font-semibold hover:opacity-90 transition"
        >
          MAVANTA.IN <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>

      <div className="p-5 sm:p-6 space-y-5 bg-[var(--bg)]">
        {/* Preset Selector */}
        <div className="space-y-2">
          <span className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)] block">
            Clinic Brand Palette (From 18 Production Presets + Custom Hex):
          </span>
          <div className="flex flex-wrap gap-2">
            {CLINIC_COLOR_PRESETS.map((preset) => {
              const active = preset.id === selected.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setSelected(preset);
                    setRadiusPx(preset.radiusPx);
                  }}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.1em] border transition cursor-pointer ${
                    active
                      ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)] font-semibold"
                      : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-white/25 shrink-0"
                    style={{ backgroundColor: preset.primary }}
                  />
                  {preset.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Guarded Radius Selector (parseAndSanitizeRadius) */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-2 border-y border-[var(--border)]">
          <span className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)] flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[var(--accent)]" />
            Sanitized Radius Guard (Rejects extreme 28px–448px values):
          </span>
          <div className="flex flex-wrap gap-1.5">
            {ALLOWED_RADII.map((r) => (
              <button
                key={r.px}
                type="button"
                onClick={() => setRadiusPx(r.px)}
                className={`px-2.5 py-1 font-mono-tech text-[10px] uppercase border cursor-pointer transition ${
                  radiusPx === r.px
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white font-semibold"
                    : "border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live White-Labeled Clinic Header & Invoice Preview */}
        <div
          className="p-5 sm:p-6 border transition-all duration-200"
          style={{
            backgroundColor: selected.surface,
            borderColor: selected.border,
            borderRadius: `${radiusPx * 1.5}px`,
            color: "#111613",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/10">
            <div className="flex items-center gap-2.5">
              <div
                className="w-7 h-7 flex items-center justify-center font-mono-tech text-xs font-bold"
                style={{
                  backgroundColor: selected.primary,
                  color: selected.foreground,
                  borderRadius: `${radiusPx}px`,
                }}
              >
                M
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{selected.clinicExample}</p>
                <p className="font-mono-tech text-[10px] text-slate-500 uppercase">
                  SAC 999312 · DPDP Mumbai ap-south-1
                </p>
              </div>
            </div>

            <span
              className="px-2.5 py-1 font-mono-tech text-[10px] uppercase font-semibold"
              style={{
                backgroundColor: selected.primary,
                color: selected.foreground,
                borderRadius: `${radiusPx}px`,
              }}
            >
              Active Clinic Token
            </span>
          </div>

          <div className="py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-900">
                Pediatric OT &amp; Speech Documentation Workspace
              </p>
              <p className="text-xs text-slate-600">
                Custom palette hydrates clinic portals, parent progress PDFs, and GST Bills of Supply without breaking WCAG contrast.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="px-3.5 py-2 font-mono-tech text-[10px] uppercase font-semibold cursor-pointer"
                style={{
                  backgroundColor: selected.primary,
                  color: selected.foreground,
                  borderRadius: `${radiusPx}px`,
                }}
              >
                Save Session Note
              </button>
              <button
                type="button"
                className="px-3.5 py-2 font-mono-tech text-[10px] uppercase font-semibold border bg-white text-slate-800 cursor-pointer"
                style={{
                  borderColor: selected.border,
                  borderRadius: `${radiusPx}px`,
                }}
              >
                Export Vector PDF
              </button>
            </div>
          </div>
        </div>

        <div className="p-3 bg-[var(--bg-elevated)] border border-[var(--border)] font-mono-tech text-[10px] text-[var(--fg-muted)] flex flex-wrap items-center justify-between gap-2">
          <span>--theme-primary: <strong className="text-[var(--fg)]">{selected.primary}</strong></span>
          <span>--theme-fg: <strong className="text-[var(--fg)]">{selected.foreground}</strong></span>
          <span>DEFAULT_RADIUS: <strong className="text-[var(--fg)]">{radiusPx}px</strong></span>
        </div>
      </div>
    </div>
  );
}
