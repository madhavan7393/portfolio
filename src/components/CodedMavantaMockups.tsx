"use client";

import React, { useState, useEffect } from "react";
import {
  Mic,
  Shield,
  Lock,
  QrCode,
  Check,
  FileSpreadsheet,
  AlertCircle,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Share2,
  FileText,
  Volume2,
} from "lucide-react";

export function CodedMavantaMockups() {
  const [activeTab, setActiveTab] = useState<
    "split-note" | "geofence" | "gst" | "mobile-chat"
  >("split-note");

  // --- Split Note State ---
  const [noteMood, setNoteMood] = useState<"Positive" | "Stable" | "Challenging">(
    "Positive"
  );
  const [goalProgress, setGoalProgress] = useState<number>(75);
  const [dictating, setDictating] = useState<boolean>(false);
  const [saveStatus, setSaveStatus] = useState<string>("Saved 0ms ago · Local-First");
  const [customNote, setCustomNote] = useState<string>(
    "Aarav initiated 6 independent verbal requests during structured play stations using tactile cue cards. Latency between cue and response dropped to <1.5s when visual zoom cards remained fixed."
  );

  // --- Triple Lock Geofence State ---
  const [qrToken, setQrToken] = useState<string>("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjbGluaWNJZCI6Im1hdmFudGEtY2hlbm5haSIsImV4cCI6MTc5NTY3MzgxNH0");
  const [countdown, setCountdown] = useState<number>(14);
  const [scanning, setScanning] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<{
    status: "idle" | "success" | "verifying";
    distance: number;
    lock1: boolean;
    lock2: boolean;
    lock3: boolean;
    timestamp?: string;
  }>({
    status: "idle",
    distance: 8.4,
    lock1: true,
    lock2: true,
    lock3: true,
  });

  // Countdown timer for rotating QR
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setQrToken(
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." +
              Math.random().toString(36).substring(2, 15) +
              Math.random().toString(36).substring(2, 15)
          );
          return 15;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSimulateScan = () => {
    setScanning(true);
    setScanResult({
      status: "verifying",
      distance: 8.4,
      lock1: false,
      lock2: false,
      lock3: false,
    });

    setTimeout(() => {
      setScanResult((prev) => ({ ...prev, lock1: true }));
    }, 300);

    setTimeout(() => {
      setScanResult((prev) => ({ ...prev, lock2: true }));
    }, 600);

    setTimeout(() => {
      setScanResult({
        status: "success",
        distance: 8.4,
        lock1: true,
        lock2: true,
        lock3: true,
        timestamp: new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      });
      setScanning(false);
    }, 900);
  };

  // --- GST Split Engine State ---
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: boolean }>({
    item1: true, // Speech therapy (Exempt)
    item2: true, // Sensory tube (Taxable)
    item3: false, // OT Bilateral (Exempt)
    item4: false, // Weighted blanket (Taxable)
  });

  const billingCatalog = [
    {
      id: "item1",
      name: "Pediatric Speech-Language Session (45m)",
      code: "SAC 999312",
      type: "clinical",
      price: 1800,
      taxRate: 0,
      taxCategory: "Exempt · CBIC Notif 12/2017",
    },
    {
      id: "item2",
      name: "Sensory Oral-Motor Chewy Tube (Pack of 3)",
      code: "HSN 9503",
      type: "retail",
      price: 450,
      taxRate: 0.18,
      taxCategory: "Taxable 18% (9% CGST + 9% SGST)",
    },
    {
      id: "item3",
      name: "Occupational Therapy Sensory Integration (60m)",
      code: "SAC 999312",
      type: "clinical",
      price: 2200,
      taxRate: 0,
      taxCategory: "Exempt · CBIC Notif 12/2017",
    },
    {
      id: "item4",
      name: "Calming Weighted Lap Pad 2.5kg",
      code: "HSN 9404",
      type: "retail",
      price: 2600,
      taxRate: 0.12,
      taxCategory: "Taxable 12% (6% CGST + 6% SGST)",
    },
  ];

  const clinicalItems = billingCatalog.filter(
    (item) => selectedItems[item.id] && item.type === "clinical"
  );
  const retailItems = billingCatalog.filter(
    (item) => selectedItems[item.id] && item.type === "retail"
  );

  const clinicalTotal = clinicalItems.reduce((acc, curr) => acc + curr.price, 0);
  const retailBase = retailItems.reduce((acc, curr) => acc + curr.price, 0);
  const retailTax = retailItems.reduce(
    (acc, curr) => acc + curr.price * curr.taxRate,
    0
  );
  const retailTotal = retailBase + retailTax;

  // --- Mobile Chat Omni-Core State ---
  const [chatLog, setChatLog] = useState<
    { sender: "user" | "bot"; text: string; tag?: string }[]
  >([
    {
      sender: "user",
      text: "Book Aarav K. for Speech Therapy tomorrow at 4:00 PM and prep today's vector progress report.",
    },
    {
      sender: "bot",
      text: "Slot confirmed: Tuesday 4:00 PM with Senior SLP Lakshmi (Room 2). Zero calendar conflict detected.",
      tag: "Calendar State Reconciled ✓",
    },
    {
      sender: "bot",
      text: "In-memory jsPDF compiled in 3.8ms (Zero DOM screenshot dependencies, 100% Dark-Mode safe). Ready for WhatsApp Web Share.",
      tag: "Vector Report Generated (184 KB)",
    },
  ]);

  const handleSimulateChat = (command: string) => {
    if (command === "emergency_cancel") {
      setChatLog((prev) => [
        ...prev,
        { sender: "user", text: "Cancel 4 PM appointment — parent notified traffic delay." },
        {
          sender: "bot",
          text: "Appointment flagged 'Late Cancellation'. Released Room 2; therapist attendance ledger updated with 0ms UI lock.",
          tag: "State Reconciled (No Reschedule Penalty)",
        },
      ]);
    } else if (command === "voice_note") {
      setChatLog((prev) => [
        ...prev,
        {
          sender: "user",
          text: "[Whisper LPU Voice Memo 12s]: Advised mother on tactile dinner routine. Goal 2 reached 80% criteria.",
        },
        {
          sender: "bot",
          text: "Transcription ingested via Groq LPU (₹0.08). Attached to Aarav's Milestone Matrix under Phase 2.",
          tag: "Auto-Saved to Mumbai ap-south-1",
        },
      ]);
    } else if (command === "send_report") {
      setChatLog((prev) => [
        ...prev,
        { sender: "user", text: "Forward clinical milestone PDF to parent's WhatsApp." },
        {
          sender: "bot",
          text: "Invoked navigator.share() with File payload. Parent received official signed document with QR verification stamp.",
          tag: "Web Share API Dispatched ✓",
        },
      ]);
    }
  };

  return (
    <div className="my-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] overflow-hidden shadow-sm">
      {/* Top Header & Tab Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[var(--border)] bg-[var(--bg-elevated)]">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            LIVE CODED ARCHITECTURE · INTERACTIVE SPECIMENS
          </span>
          <h4 className="font-serif-display text-2xl mt-0.5 text-[var(--fg)]">
            Four Core Operational Engines
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "split-note", label: "01 · Split Note & Groq AI" },
            { id: "geofence", label: "02 · Triple-Lock QR" },
            { id: "gst", label: "03 · Dual-Stream GST" },
            { id: "mobile-chat", label: "04 · Conversational Core" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id as typeof activeTab)}
              className={`px-3 py-1.5 rounded-lg font-mono-tech text-[11px] uppercase tracking-[0.1em] border transition cursor-pointer font-medium ${
                activeTab === t.id
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white shadow-xs"
                  : "border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-7 bg-[var(--bg)]">
        {/* TAB 1: ASYMMETRIC SPLIT NOTE */}
        {activeTab === "split-note" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--fg-muted)] pb-2 border-b border-[var(--border)]">
              <span className="font-mono-tech text-[11px] text-[var(--fg)]">
                Problem Solved: <strong>Eliminating 8.5-min modal forms</strong> between back-to-back therapy sessions.
              </span>
              <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                82% Faster Documentation
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:p-5">
              {/* Left Context Column: Fixed Goal Matrix */}
              <div className="lg:col-span-5 space-y-4 border-b lg:border-b-0 lg:border-r border-[var(--border)] pb-4 lg:pb-0 lg:pr-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded bg-[var(--accent)]/10 text-[var(--accent)] font-semibold border border-[var(--accent)]/20">
                    Phase 2 · Speech-Language
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--fg-muted)]">
                    Session #14 of 24
                  </span>
                </div>

                <div>
                  <h5 className="text-sm font-semibold text-[var(--fg)]">Aarav K. (5y 2m)</h5>
                  <p className="text-xs text-[var(--fg-muted)] mt-1 leading-relaxed">
                    <strong>Active SMART Goal:</strong> Spontaneous 2-word requests using tactile cue cards without echo prompting.
                  </p>
                </div>

                {/* Interactive Progress Slider */}
                <div className="p-3.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)] font-medium">
                      Objective Goal Mastery
                    </span>
                    <span className="font-mono-tech font-bold text-[var(--accent)]">
                      {goalProgress}% Criteria
                    </span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={goalProgress}
                    onChange={(e) => {
                      setGoalProgress(Number(e.target.value));
                      setSaveStatus("Optimistic local commit · Syncing delta...");
                      setTimeout(() => setSaveStatus("Saved 0ms ago · Local-First"), 600);
                    }}
                    className="w-full accent-[var(--accent)] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[var(--fg-muted)] font-mono-tech">
                    <span>Baseline (20%)</span>
                    <span>Target (80%)</span>
                    <span>Mastery (100%)</span>
                  </div>
                </div>

                {/* Session Mood Tracker */}
                <div className="p-3.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] space-y-2">
                  <span className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)] font-medium block">
                    Session Regulation &amp; Mood Trend
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(["Positive", "Stable", "Challenging"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setNoteMood(m);
                          setSaveStatus("Optimistic local commit · Syncing delta...");
                          setTimeout(() => setSaveStatus("Saved 0ms ago · Local-First"), 600);
                        }}
                        className={`py-1.5 px-2 text-[10px] font-mono-tech uppercase rounded border transition cursor-pointer font-medium text-center ${
                          noteMood === m
                            ? "bg-[var(--accent)] text-white border-[var(--accent)] shadow-xs"
                            : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Documentation Column */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--fg)] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[var(--accent)]" />
                    Clinical Documentation Sheet
                  </span>

                  {/* Groq Whisper Dictation Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setDictating(!dictating);
                      if (!dictating) {
                        setCustomNote((prev) =>
                          prev +
                          " [Groq Whisper LPU V3 Turbo]: Recommending phase 2 carrier phrase modeling next Tuesday."
                        );
                        setSaveStatus("Whisper stream ingested (240ms) · ₹0.08");
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-mono-tech uppercase border cursor-pointer font-semibold transition ${
                      dictating
                        ? "bg-rose-600 text-white border-rose-600 animate-pulse shadow-sm"
                        : "border-[var(--border-strong)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5" />
                    {dictating ? "Groq Whisper Recording (₹0.08)" : "Test Voice Dictation (Groq)"}
                  </button>
                </div>

                <textarea
                  value={customNote}
                  onChange={(e) => {
                    setCustomNote(e.target.value);
                    setSaveStatus("Typing... Local-first auto-save");
                  }}
                  onBlur={() => setSaveStatus("Saved 0ms ago · Local-First")}
                  rows={4}
                  className="w-full text-xs leading-relaxed p-3.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] focus:outline-none focus:border-[var(--accent)] font-sans"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)] text-[10px] font-mono-tech uppercase">
                  <span className="text-[var(--fg-muted)] flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-500" />
                    {saveStatus}
                  </span>
                  <span className="text-[var(--accent)] font-medium">
                    Mood: {noteMood} · Goal: {goalProgress}% ✓
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TRIPLE-LOCK ATTENDANCE */}
        {activeTab === "geofence" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--fg-muted)] pb-2 border-b border-[var(--border)]">
              <span className="font-mono-tech text-[11px] text-[var(--fg)]">
                Problem Solved: <strong>WebAuthn biometric failures</strong> across regional Android tablets &amp; staging domains.
              </span>
              <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                100% Device Compatibility · Zero Fraud
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Front Desk Terminal QR Display */}
              <div className="lg:col-span-5 p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] flex flex-col items-center justify-center text-center space-y-3">
                <div className="flex items-center justify-between w-full text-xs pb-2 border-b border-[var(--border)]">
                  <span className="font-mono-tech text-[10px] uppercase text-[var(--fg-muted)]">
                    Terminal: Front Desk Reception
                  </span>
                  <span className="font-mono-tech text-[10px] font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <RefreshCw className={`w-3 h-3 ${countdown <= 3 ? "animate-spin" : ""}`} />
                    Expires in {countdown}s
                  </span>
                </div>

                {/* Animated QR Specimen */}
                <div className="relative p-4 rounded-xl bg-white border-2 border-slate-900 shadow-sm">
                  <QrCode className="w-28 h-28 text-slate-950" />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="w-6 h-6 rounded-full bg-emerald-600 border-2 border-white flex items-center justify-center text-[10px] text-white font-bold">
                      M
                    </span>
                  </div>
                </div>

                <p className="font-mono-tech text-[9px] text-[var(--fg-subtle)] truncate max-w-xs">
                  JWT: {qrToken.substring(0, 36)}...
                </p>

                <button
                  type="button"
                  onClick={handleSimulateScan}
                  disabled={scanning}
                  className="w-full py-2 px-3 rounded-lg bg-[var(--accent)] text-white text-xs font-mono-tech uppercase tracking-wider font-semibold hover:opacity-90 transition cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                >
                  {scanning ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Evaluating Triple-Lock...
                    </>
                  ) : (
                    <>
                      <QrCode className="w-3.5 h-3.5" />
                      Simulate Specialist Scan
                    </>
                  )}
                </button>
              </div>

              {/* Real-time Verification Stack */}
              <div className="lg:col-span-7 p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] flex flex-col justify-between space-y-3">
                <div>
                  <h5 className="text-xs font-semibold uppercase tracking-wider font-mono-tech text-[var(--fg-muted)] mb-3">
                    Verification Pipeline Execution
                  </h5>

                  <div className="space-y-2.5">
                    {/* Lock 1 */}
                    <div
                      className={`p-3 rounded-lg border transition ${
                        scanResult.lock1
                          ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-800 dark:text-emerald-200"
                          : "border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          Lock 1 · Time-Volatile Cryptographic JWT
                        </span>
                        {scanResult.lock1 && (
                          <span className="font-mono-tech text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                            TOKEN VALID (≤15s) ✓
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[var(--fg-muted)] mt-1">
                        Token auto-expires every 15s. Photo replays and WhatsApp screenshots are rejected instantly.
                      </p>
                    </div>

                    {/* Lock 2 */}
                    <div
                      className={`p-3 rounded-lg border transition ${
                        scanResult.lock2
                          ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-800 dark:text-emerald-200"
                          : "border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          Lock 2 · Haversine Spatial Geofence
                        </span>
                        {scanResult.lock2 && (
                          <span className="font-mono-tech text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                            8.4 METERS (≤15m TARGET) ✓
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[var(--fg-muted)] mt-1">
                        Calculates phone GPS vs clinic coordinates. Verifies physical presence without fingerprint scanners.
                      </p>
                    </div>

                    {/* Lock 3 */}
                    <div
                      className={`p-3 rounded-lg border transition ${
                        scanResult.lock3
                          ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-800 dark:text-emerald-200"
                          : "border-[var(--border)] bg-[var(--bg)] text-[var(--fg-muted)]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          Lock 3 · Authenticated Tenant Session Token
                        </span>
                        {scanResult.lock3 && (
                          <span className="font-mono-tech text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                            ROLE: SPECIALIST (VERIFIED) ✓
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[var(--fg-muted)] mt-1">
                        Signed by specialist JWT credentials stored in encrypted browser memory.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Final Status Strip */}
                <div className="p-3 rounded-lg bg-[var(--bg)] border border-[var(--border)] flex items-center justify-between text-xs font-mono-tech">
                  <span className="text-[var(--fg-muted)]">
                    Audit Status:{" "}
                    <strong className="text-[var(--fg)]">
                      {scanResult.status === "success"
                        ? "SHIFT CLOCKED · 0ms MUTATION"
                        : "READY FOR SCAN"}
                    </strong>
                  </span>
                  {scanResult.timestamp && (
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                      {scanResult.timestamp} IST
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DUAL-STREAM GST ENGINE */}
        {activeTab === "gst" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--fg-muted)] pb-2 border-b border-[var(--border)]">
              <span className="font-mono-tech text-[11px] text-[var(--fg)]">
                Problem Solved: <strong>Audits &amp; penalties</strong> caused by mixing tax-exempt clinical care with taxable retail equipment.
              </span>
              <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                100% Tax &amp; GST Compliance
              </span>
            </div>

            {/* Catalog Selector */}
            <div className="space-y-2">
              <span className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)] font-medium block">
                Toggle Line Items in Mixed Cart:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {billingCatalog.map((item) => {
                  const checked = selectedItems[item.id] || false;
                  return (
                    <label
                      key={item.id}
                      className={`p-3 rounded-lg border text-xs flex items-start gap-3 cursor-pointer transition ${
                        checked
                          ? "border-[var(--accent)] bg-[var(--accent)]/5 text-[var(--fg)]"
                          : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] opacity-75"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) =>
                          setSelectedItems({
                            ...selectedItems,
                            [item.id]: e.target.checked,
                          })
                        }
                        className="mt-0.5 accent-[var(--accent)]"
                      />
                      <div className="space-y-0.5 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[var(--fg)]">{item.name}</span>
                          <span className="font-mono-tech font-bold">₹{item.price}</span>
                        </div>
                        <div className="flex items-center gap-2 font-mono-tech text-[10px]">
                          <span
                            className={`px-1.5 py-0.2 rounded font-semibold ${
                              item.type === "clinical"
                                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                : "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                            }`}
                          >
                            {item.code}
                          </span>
                          <span className="text-[var(--fg-muted)]">{item.taxCategory}</span>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Realtime Dual Stream Output */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Stream A: Bill of Supply */}
              <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-emerald-500/20">
                  <div className="space-y-0.5">
                    <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded bg-emerald-600 text-white font-bold">
                      Stream A · Bill of Supply
                    </span>
                    <h6 className="text-xs font-semibold text-emerald-950 dark:text-emerald-200 mt-1">
                      Series: BOS-2026-0014
                    </h6>
                  </div>
                  <FileSpreadsheet className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>

                <div className="text-xs space-y-1.5 text-[var(--fg)]">
                  {clinicalItems.length === 0 ? (
                    <p className="text-[var(--fg-muted)] italic">No clinical items selected.</p>
                  ) : (
                    clinicalItems.map((ci) => (
                      <div key={ci.id} className="flex justify-between">
                        <span>{ci.name}</span>
                        <span className="font-mono-tech font-semibold">₹{ci.price}</span>
                      </div>
                    ))
                  )}
                </div>

                <div className="pt-2 border-t border-emerald-500/20 space-y-1 font-mono-tech text-xs">
                  <div className="flex justify-between text-[var(--fg-muted)] text-[11px]">
                    <span>Statutory Tax (GST @ 0%):</span>
                    <span>₹0.00 (EXEMPT)</span>
                  </div>
                  <div className="flex justify-between font-bold text-sm text-emerald-700 dark:text-emerald-300">
                    <span>Clinical Bill Total:</span>
                    <span>₹{clinicalTotal}</span>
                  </div>
                  <p className="text-[10px] text-[var(--fg-subtle)] pt-1 italic">
                    Stamped: SAC 999312 · RCI Licensed Practitioner Exemption
                  </p>
                </div>
              </div>

              {/* Stream B: Tax Invoice */}
              <div className="p-4 rounded-xl border border-blue-500/30 bg-blue-500/5 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-blue-500/20">
                  <div className="space-y-0.5">
                    <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded bg-blue-600 text-white font-bold">
                      Stream B · Tax Invoice
                    </span>
                    <h6 className="text-xs font-semibold text-blue-950 dark:text-blue-200 mt-1">
                      Series: INV-2026-0009
                    </h6>
                  </div>
                  <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>

                <div className="text-xs space-y-1.5 text-[var(--fg)]">
                  {retailItems.length === 0 ? (
                    <p className="text-[var(--fg-muted)] italic">No commercial retail items selected.</p>
                  ) : (
                    retailItems.map((ri) => (
                      <div key={ri.id} className="flex justify-between">
                        <span>{ri.name}</span>
                        <span className="font-mono-tech font-semibold">₹{ri.price}</span>
                      </div>
                    ))
                  )}
                </div>

                <div className="pt-2 border-t border-blue-500/20 space-y-1 font-mono-tech text-xs">
                  <div className="flex justify-between text-[var(--fg-muted)] text-[11px]">
                    <span>Itemized CGST + SGST:</span>
                    <span>₹{retailTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-sm text-blue-700 dark:text-blue-300">
                    <span>Commercial Invoice Total:</span>
                    <span>₹{retailTotal.toFixed(2)}</span>
                  </div>
                  <p className="text-[10px] text-[var(--fg-subtle)] pt-1 italic">
                    Computer generated · Frozen JSON statutory audit snapshot
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CONVERSATIONAL OMNI-CORE */}
        {activeTab === "mobile-chat" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--fg-muted)] pb-2 border-b border-[var(--border)]">
              <span className="font-mono-tech text-[11px] text-[var(--fg)]">
                Problem Solved: <strong>Replacing 200 mobile menus</strong> with a high-velocity conversational state machine.
              </span>
              <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-semibold">
                6,040+ Lines React Core · &lt;5ms Vector PDFs
              </span>
            </div>

            <div className="max-w-xl mx-auto rounded-xl border-2 border-[var(--border-strong)] bg-[var(--bg-elevated)] overflow-hidden shadow-sm">
              <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--bg)] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                  <span className="text-xs font-semibold text-[var(--fg)]">
                    Māvanta Mobile Omni-Core (Handheld PWA)
                  </span>
                </div>
                <span className="font-mono-tech text-[10px] text-[var(--fg-muted)]">
                  useChatbotLogic.ts
                </span>
              </div>

              {/* Chat Thread */}
              <div className="p-4 space-y-3 min-h-[220px] max-h-[300px] overflow-y-auto text-xs bg-[var(--bg)]">
                {chatLog.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${
                      msg.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-[var(--accent)] text-white"
                          : "bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--fg)]"
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.tag && (
                      <span className="font-mono-tech text-[9px] text-[var(--accent)] mt-1 px-1 font-semibold flex items-center gap-1">
                        <Check className="w-3 h-3" /> {msg.tag}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Interactive Dispatcher Controls */}
              <div className="p-3 bg-[var(--bg-elevated)] border-t border-[var(--border)] space-y-2">
                <span className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)] font-medium block">
                  Simulate Practitioner Voice/Chat Prompts:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleSimulateChat("voice_note")}
                    className="px-2.5 py-1 text-[11px] font-mono-tech rounded border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-[var(--fg)] transition cursor-pointer flex items-center gap-1"
                  >
                    <Mic className="w-3 h-3 text-[var(--accent)]" /> Voice Dictation Note
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSimulateChat("emergency_cancel")}
                    className="px-2.5 py-1 text-[11px] font-mono-tech rounded border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-[var(--fg)] transition cursor-pointer flex items-center gap-1"
                  >
                    <AlertCircle className="w-3 h-3 text-amber-500" /> Cancel Appointment
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSimulateChat("send_report")}
                    className="px-2.5 py-1 text-[11px] font-mono-tech rounded border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-[var(--fg)] transition cursor-pointer flex items-center gap-1"
                  >
                    <Share2 className="w-3 h-3 text-blue-500" /> WhatsApp Vector PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
