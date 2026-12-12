import React from "react";
import { CaseStudyShell } from "@/components/CaseStudyShell";
import { ZoomablePlate } from "@/components/ZoomablePlate";
import { CodedMavantaMockups } from "@/components/CodedMavantaMockups";
import { MavantaThemePlayground } from "@/components/MavantaThemePlayground";
import { ArrowUpRight, CheckCircle2, ShieldAlert, Cpu, Sparkles, Database, FileText } from "lucide-react";

const TOC = [
  { id: "hero", num: "00", label: "Overview & Scale" },
  { id: "paradox", num: "01", label: "The Problem Paradox" },
  { id: "architecture", num: "02", label: "4-Portal Architecture" },
  { id: "interactive-engines", num: "03", label: "Interactive Engines" },
  { id: "mobile-pivot", num: "04", label: "Mobile & Vector PDF" },
  { id: "failures-fixes", num: "05", label: "6 Production Hurdles" },
  { id: "outcomes", num: "06", label: "Measurable Impact" },
  { id: "design-builder", num: "07", label: "Design Builder & Blade" },
  { id: "appendix", num: "08", label: "Regulatory Appendix" },
];

const RESEARCH_DRAWER = [
  { id: "r1", num: "01", title: "DPDP 2023 & CBIC SAC 999312" },
  { id: "r2", num: "02", title: "Multi-Tenant RLS & 78 Migrations" },
  { id: "r3", num: "03", title: "AI Systems Co-Architect Stack" },
];

export default function MavantaCaseStudyPage() {
  return (
    <CaseStudyShell
      projectTitle="Clinic OS / Māvanta"
      projectSub="Vertical-Aware Multi-Tenant Clinical ERP · 2025–Present"
      brandAccent="#0f5132"
      toc={TOC}
      researchItems={RESEARCH_DRAWER}
      tldrSummary={{
        problem:
          "Specialized therapy clinics (pediatric OT, speech, physical rehab) ran 6–24 month developmental care on paper binders, unencrypted WhatsApp threads, and spreadsheets mixing tax-exempt therapy with taxable retail goods.",
        role: "Co-Founder, Lead Product Designer & Systems Builder (2,120+ commits, 88,000+ LOC TypeScript, 78 SQL migrations).",
        keyDecision:
          "Isolated 4 role-specific cockpits behind unified auth, converted dense mobile ERP tables into a 6,040-line conversational state machine, replaced html2canvas with an in-memory vector jsPDF engine (<5ms), and built a 3-tier polymorphic token system.",
        outcome:
          "82% faster session notes (8.5m → <90s), 87% faster initial load (6.2s → 780ms), ₹0.08 Groq Whisper dictation, and 100% statutory GST & DPDP compliance.",
      }}
      prevCase={{
        href: "/work/tnau-agricart",
        title: "TNAU AgriCart GovTech Platform",
        tag: "GovTech · Multi-Vendor",
      }}
      nextCase={{
        href: "/work/skill-lync",
        title: "Scaling An EdTech Ecosystem",
        tag: "EdTech · 0 to 1",
      }}
    >
      {/* 00 HERO SECTION */}
      <section id="hero" className="scroll-mt-12 pb-12 border-b border-[var(--border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 font-mono-tech text-[11px] font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Shipped Production Platform · mavanta.in
            </div>

            <h1 className="font-serif-display text-4xl sm:text-6xl leading-[1.05] text-[var(--fg)]">
              Unifying specialized clinical practices in <span className="italic">one cohesive system.</span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed">
              Pediatric occupational therapy, speech pathology, and neurodevelopmental clinics were losing hours daily to physical paper binders, WhatsApp chaos, and GST billing discrepancies. I designed and engineered <strong>Māvanta (Clinic OS)</strong>—a multi-tenant, role-isolated practice operations platform purpose-built for Indian regulatory and mobile reality.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[var(--border)]">
              <div>
                <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)] font-medium">Role</p>
                <p className="text-xs font-semibold mt-0.5 text-[var(--fg)]">Product Designer &amp; Systems Builder</p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)] font-medium">Scale of Code</p>
                <p className="text-xs font-semibold mt-0.5 text-[var(--fg)]">2,120 Commits · 88k LOC</p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)] font-medium">Architecture</p>
                <p className="text-xs font-semibold mt-0.5 text-[var(--fg)]">Next.js 16 · Supabase · Zustand</p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)] font-medium">Production URL</p>
                <a
                  href="https://mavanta.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[var(--accent)] inline-flex items-center gap-1 mt-0.5 hover:underline"
                >
                  mavanta.in <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ZoomablePlate
              src="/assets/mavanta/story_unified_hub_1786164285530.png"
              title="From Fragmented Channels to 1 Unified Clinic Hub"
              tag="Visual Thesis"
              caption="Replacing disconnected whiteboards, WhatsApp chats, Word docs, and Excel sheets with a role-isolated operational cockpit."
              defaultAnnotations={false}
            />
          </div>
        </div>

        {/* High-Impact Metric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-8">
          {[
            { num: "82%", label: "Faster session notes", sub: "8.5 min → <90s via voice + split UI" },
            { num: "87%", label: "Faster initial render", sub: "6.2s → 780ms tiered hydration" },
            { num: "₹0.08", label: "Voice AI scribing / note", sub: "Groq LPU Whisper Large V3 Turbo" },
            { num: "100%", label: "Statutory GST compliance", sub: "Automated SAC 999312 BOS vs INV" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="p-4 sm:p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-xs"
            >
              <p className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
                {kpi.num}
              </p>
              <p className="text-xs font-semibold text-[var(--fg)] mt-1">
                {kpi.label}
              </p>
              <p className="text-[11px] text-[var(--fg-muted)] mt-0.5 leading-snug">
                {kpi.sub}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 01 PROBLEM PARADOX */}
      <section id="paradox" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <div className="space-y-2">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
            01 · The Problem Space
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
            The Market Paradox: Why acute-care EHRs fail longitudinal therapy clinics
          </h2>
        </div>

        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          Field inquiry across multidisciplinary pediatric and rehabilitation clinics revealed a commercial paradox. Clinic owners spend heavily on customer acquisition (often allocating $2,000–$5,000+ monthly on Meta and Google Ads) to acquire families whose lifetime care extends over 6 to 24 months. Yet on the operational floor, staff execute daily care on physical whiteboards, Word files, unencrypted WhatsApp threads, and non-compliant Excel bills.
        </p>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[var(--bg-elevated)] border-b border-[var(--border)] font-mono-tech text-[11px] uppercase text-[var(--fg-muted)]">
              <tr>
                <th className="p-4 font-semibold">Dimension</th>
                <th className="p-4 font-semibold">Generic Acute-Care EHR (Epic/Practo)</th>
                <th className="p-4 font-semibold">Specialized Therapy Reality</th>
                <th className="p-4 font-semibold text-[var(--accent)]">Māvanta (Clinic OS) Solution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <td className="p-4 font-semibold text-[var(--fg)]">Care Paradigm</td>
                <td className="p-4 text-[var(--fg-muted)]">Episodic single-visit (Doctor → Rx → Discharge).</td>
                <td className="p-4 text-[var(--fg-muted)]">Longitudinal, multi-month care with evolving SMART goals.</td>
                <td className="p-4 font-medium text-[var(--fg)]"><strong>Universal Clinical Program Builder:</strong> Milestone-contingent roadmaps.</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--fg)]">Assessment Model</td>
                <td className="p-4 text-[var(--fg-muted)]">Static text fields or ICD-10 diagnostic checklists.</td>
                <td className="p-4 text-[var(--fg-muted)]">Standardized developmental batteries (Sensory Profile, Vanderbilt ADHD).</td>
                <td className="p-4 font-medium text-[var(--fg)]"><strong>Dynamic Assessment Engine:</strong> 69 validated schemas with radar charts &amp; automated score bands.</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--fg)]">Tax &amp; Retail Mix</td>
                <td className="p-4 text-[var(--fg-muted)]">Pure hospital pharmacy or standard commercial billing.</td>
                <td className="p-4 text-[var(--fg-muted)]">Hybrid mix of tax-exempt therapy sessions and taxable sensory tools.</td>
                <td className="p-4 font-medium text-[var(--fg)]"><strong>Dual-Stream GST Engine:</strong> Segregates SAC 999312 Bills of Supply from Tax Invoices.</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--fg)]">Device Access</td>
                <td className="p-4 text-[var(--fg-muted)]">Tethered desktop monitors in consultation rooms.</td>
                <td className="p-4 text-[var(--fg-muted)]">Therapists moving across sensory mats, swings, and gyms.</td>
                <td className="p-4 font-medium text-[var(--fg)]"><strong>Conversational Mobile Core:</strong> 6,040-line React omni-core + &lt;5ms vector PDFs.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 02 4-PORTAL ARCHITECTURE */}
      <section id="architecture" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <div className="space-y-2">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
            02 · Information Architecture
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
            Four role-isolated cockpits behind one authentication router
          </h2>
          <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
            Our research proved that <strong>universal forms paralyze staff</strong>. Forcing a receptionist to parse clinical milestone graphs—or asking an occupational therapist to balance GST ledgers—spikes error rates. Māvanta isolates roles into four dedicated workspaces with strict cryptographic boundaries:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              role: "Super Admin Control Tower (/superadmin)",
              desc: "Global multi-tenant health telemetry, subscription tier overrides, digitally signed B2B MSAs with IP audit logs, and nuclear purge protection safeguards.",
              badge: "Platform Governance",
            },
            {
              role: "Clinic Owner Executive Suite (/dashboard)",
              desc: "Executive KPIs (MRR, retention, session yield), Polymorphic White-Labeling Studio, Dual-Mode Store (POS Mode vs Margin Audit Mode), and full JSON/CSV backups.",
              badge: "Business Operations",
            },
            {
              role: "Specialist & Therapist Cockpit",
              desc: "Longitudinal client dossiers, Asymmetric Split-Column Note Engine, 69 standardized diagnostic instruments with radar charts, and documentation backlog tracking.",
              badge: "Clinical Care",
            },
            {
              role: "Front Desk Coordination Hub",
              desc: "Conflict-free multi-room calendar scheduler, automated GST SAC 999312 BOS vs INV billing split, duplicate-guarded intake, and Triple-Lock QR shift logs.",
              badge: "Front Office",
            },
          ].map((p) => (
            <div
              key={p.role}
              className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-2 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded bg-[var(--accent)]/10 text-[var(--accent)] font-semibold">
                  {p.badge}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-[var(--fg)]">{p.role}</h3>
              <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
          <ZoomablePlate
            src="/assets/mavanta/story_clinical_toolkit_1786164315104.png"
            title="Universal Clinical Program Builder & Assessment Pipeline"
            tag="Design Logic"
            caption="Protocols clone cleanly per clinic while preserving standardized scoring algorithms (sum, percentage, Vanderbilt ADHD thresholds)."
          />

          <ZoomablePlate
            src="/assets/mavanta/story_finance_clarity_1786164352463.png"
            title="Financial Clarity & Dual-Mode Inventory Studio"
            tag="Operational Guardrails"
            caption="Front-desk POS hides supplier cost margins while giving clinic owners complete margin transparency and tax audit trails."
          />
        </div>
      </section>

      {/* 03 INTERACTIVE ENGINES */}
      <section id="interactive-engines" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <div className="space-y-2">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
            03 · Design Builder Interactive Systems
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
            Interact with the actual production logic
          </h2>
          <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
            Instead of presenting static Figma frames, test the live coded replicas of Māvanta’s four foundational operational engines below:
          </p>
        </div>

        {/* Live Coded Mockup Component */}
        <CodedMavantaMockups />

        {/* Polymorphic Design Token Switcher */}
        <MavantaThemePlayground />
      </section>

      {/* 04 MOBILE PIVOT & VECTOR PDF */}
      <section id="mobile-pivot" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <div className="space-y-2">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
            04 · Mobile Pivot &amp; Vector Report Engine
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
            Replacing 200 mobile menus with a conversational core &amp; &lt;5ms Vector PDFs
          </h2>
          <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
            Shrinking a dense desktop ERP onto a 6-inch phone screen between active therapy sessions failed in contextual observation. Practitioners refused to navigate multi-level navigation trees. We pivoted to a <strong>6,040-line conversational React state machine</strong> (`useChatbotLogic.ts`), paired with a <strong>mathematical in-memory vector jsPDF engine</strong> immune to mobile dark-mode bugs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ZoomablePlate
            src="/assets/mavanta/Assessment_Mani_Vasanth_CLIENT-0926-0001.pdf.png"
            title="Live In-Memory Vector Assessment Output"
            tag="jsPDF <5ms"
            caption="Programmatically rendered with multi-axis radar maps, QR verification seal, and mathematical page-break pagination."
            annotations={[
              {
                id: 1,
                xPercent: 88,
                yPercent: 8,
                title: "Frozen Statutory Verification Seal",
                detail: "Captures a frozen JSON snapshot of clinic details and license numbers ensuring historical audit integrity.",
              },
              {
                id: 2,
                xPercent: 30,
                yPercent: 58,
                title: "Pure Vector Multi-Axis Radar Map",
                detail: "Rendered in memory with zero html2canvas DOM screenshotting—eliminating iOS Safari dark-mode ink capture.",
              },
              {
                id: 3,
                xPercent: 72,
                yPercent: 58,
                title: "Benchmark Severity Gauge",
                detail: "Translates raw diagnostic scores into scannable parent-friendly developmental bands.",
              },
            ]}
          />

          <ZoomablePlate
            src="/assets/mavanta/Program_Mani_Vasanth_CLIENT-0926-0001.pdf.png"
            title="Clinical Care Roadmap in Parent Presentation Mode"
            tag="Dual Mode Output"
            caption="Switches dynamically between clinical audit rigor and parent-reassuring milestone graphics with one click."
          />
        </div>

        <div className="pt-4">
          <ZoomablePlate
            src="/assets/mavanta/story_parent_reports_infographic.webp"
            title="Parent-Facing Visual Progress Infographic Pack"
            tag="Parent Experience"
            caption="Milestone trends and therapy achievements formatted specifically for mobile messaging and parent consultations."
          />
        </div>
      </section>

      {/* 05 6 PRODUCTION HURDLES */}
      <section id="failures-fixes" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <div className="space-y-2">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
            05 · Real-World Engineering Hurdles
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
            Six production failures that shaped the UX &amp; Architecture
          </h2>
          <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
            Building a production platform handling minors&apos; clinical records and financial transactions revealed friction that no Figma mockups could predict. Here is how we engineered solutions for each:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              num: "01",
              title: "Deprecating WebAuthn for Triple-Lock GPS + QR",
              problem:
                "Biometric WebAuthn (TouchID/FaceID) failed on older Android tablets in regional clinics and broke during custom domain preview deployments due to strict top-level HTTPS requirements.",
              fix: "Replaced biometrics with a custom 3-layer lock: 15-second rotating JWT QR code + 15m Haversine GPS spatial verification + authenticated session signature. Achieved 100% device compatibility with zero hardware costs.",
            },
            {
              num: "02",
              title: "Eliminating html2canvas Blank Dark-Mode PDFs",
              problem:
                "Capturing off-screen DOM nodes (left: -9999px) on mobile viewports produced 0×0 blank pages, and system dark mode photographed dark backgrounds onto printed sheets, wasting expensive toner.",
              fix: "Rewrote document generation into an in-memory vector jsPDF engine (<5ms) using pure math coordinates. Integrated navigator.share() for one-tap WhatsApp Web Share dispatch.",
            },
            {
              num: "03",
              title: "16-Table Hydration Freeze (6.2s) → Tiered Local Sync",
              problem:
                "Loading all 16 relational tables on clinic login downloaded 14.2 MB of JSON, causing a 6.2-second browser freeze on regional broadband.",
              fix: "Separated core tenant config (<120 KB) from on-demand paginated appointment queries. Paired Zustand persist with delta timestamps, cutting initial render to 780ms and bandwidth by 78%.",
            },
            {
              num: "04",
              title: "Shared iPad Cross-Tenant State Leaks",
              problem:
                "Practitioners sharing front-desk iPads risked bleeding Clinic A's financial KPIs and patient lists into Clinic B's session due to lingering localStorage cache.",
              fix: "Architected an atomic memory-wipe protocol on logout that replaces state with defaults and purges localStorage keys before navigating to login.",
            },
            {
              num: "05",
              title: "RLS Type Collisions: The stripPrefix() Saga",
              problem:
                "Client IDs used formatted prefixes (CLINIC-9b1d) while Supabase columns used raw UUIDs. PostgreSQL RLS policies silently returned empty arrays without throwing errors, making records vanish.",
              fix: "Deployed SQL migrations explicitly casting tenant parameters (clinic_id::text = auth.jwt()->>'clinic_id') and enforced stripPrefix() normalization across all client query builders.",
            },
            {
              num: "06",
              title: "Indian Data Sovereignty Migration (DPDP 2023)",
              problem:
                "Under India's Digital Personal Data Protection Act of 2023, developmental data of minors cannot be stored offshore. Our initial Supabase instance was in US East.",
              fix: "Migrated the entire database cluster, 78 migration scripts, and storage buckets to Supabase Mumbai (ap-south-1), cutting clinical query latency from ~280ms to <35ms.",
            },
          ].map((h) => (
            <div
              key={h.num}
              className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-2 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase font-bold text-[var(--accent)]">
                  Hurdle {h.num}
                </span>
                <span className="font-mono-tech text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                  Resolved in Production ✓
                </span>
              </div>
              <h3 className="text-sm font-semibold text-[var(--fg)]">{h.title}</h3>
              <p className="text-xs text-[var(--fg-muted)] leading-relaxed">
                <strong>Failure:</strong> {h.problem}
              </p>
              <p className="text-xs text-[var(--fg)] leading-relaxed pt-1 border-t border-[var(--border)]">
                <strong>Resolution:</strong> {h.fix}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4">
          <ZoomablePlate
            src="/assets/mavanta/story_privacy_protection_1786164299580.png"
            title="Privacy Protection, Multi-Tenant RLS & Data Sovereignty"
            tag="Security Architecture"
            caption="Strict PostgreSQL Row-Level Security, atomic tenant isolation, and Mumbai ap-south-1 data hosting ensuring complete statutory compliance."
          />
        </div>
      </section>

      {/* 06 QUANTITATIVE OUTCOMES */}
      <section id="outcomes" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <div className="space-y-2">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
            06 · Quantitative Impact
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
            Measurable operational relief across clinical practices
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[var(--bg-elevated)] border-b border-[var(--border)] font-mono-tech text-[11px] uppercase text-[var(--fg-muted)]">
              <tr>
                <th className="p-4 font-semibold">Metric Indicator</th>
                <th className="p-4 font-semibold">Baseline (Pre-Māvanta)</th>
                <th className="p-4 font-semibold">With Māvanta ERP</th>
                <th className="p-4 font-semibold text-[var(--accent)]">Measurable Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <td className="p-4 font-semibold text-[var(--fg)]">Documentation Latency</td>
                <td className="p-4 text-[var(--fg-muted)]">8.5 min / session (paper binders &amp; Word)</td>
                <td className="p-4 text-[var(--fg)]">&lt;90 seconds (voice dictation + split note UI)</td>
                <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">82% faster notes</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--fg)]">Therapist Admin Time Saved</td>
                <td className="p-4 text-[var(--fg-muted)]">Lost 2.5–3 hours daily on paperwork</td>
                <td className="p-4 text-[var(--fg)]">Saved 65+ hours per clinic monthly</td>
                <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">~15 billable hrs reclaimed / therapist</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--fg)]">Voice AI Scribing Cost</td>
                <td className="p-4 text-[var(--fg-muted)]">$40–$100/mo medical scribes</td>
                <td className="p-4 text-[var(--fg)]">₹0.08–₹0.24 per note via Groq LPU</td>
                <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">98% cost reduction</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--fg)]">Initial Dashboard Load</td>
                <td className="p-4 text-[var(--fg-muted)]">6.2s (14.2 MB full burst fetch)</td>
                <td className="p-4 text-[var(--fg)]">780ms (Tiered hydration + Zustand persist)</td>
                <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">87% faster render</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--fg)]">Statutory GST Discrepancies</td>
                <td className="p-4 text-[var(--fg-muted)]">Frequent tax audits from mixed invoicing</td>
                <td className="p-4 text-[var(--fg)]">0% billing rejections via automated BOS vs INV</td>
                <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">100% tax compliance</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[var(--fg)]">Network Egress Volume</td>
                <td className="p-4 text-[var(--fg-muted)]">14.2 MB per clinic login</td>
                <td className="p-4 text-[var(--fg)]">&lt;1.8 MB with on-demand lazy querying</td>
                <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">78% bandwidth savings</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 07 DESIGN BUILDER REFLECTION */}
      <section id="design-builder" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <div className="space-y-2">
          <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
            07 · Design Builder Principles
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
            What building end-to-end taught me as a systems designer
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-2">
            <h4 className="text-sm font-semibold text-[var(--fg)]">
              1. Contextual Interfaces Beat Universal Forms
            </h4>
            <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
              In enterprise software, designing one &quot;master view&quot; for all roles ensures a mediocre experience for everyone. Isolating the receptionist&apos;s billing cockpit from the clinician&apos;s therapy sheet cut onboarding friction by over 40%.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-2">
            <h4 className="text-sm font-semibold text-[var(--fg)]">
              2. Mobile: Conversational State Beats Nested Trees
            </h4>
            <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
              Shrinking 200 desktop features into mobile menus frustrates users. A conversational omni-core transformed the phone from a compromised viewer into a fast operational remote control.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-2">
            <h4 className="text-sm font-semibold text-[var(--fg)]">
              3. Optimistic UI Paired with Pessimistic Database Rules
            </h4>
            <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
              In clinical settings with intermittent Wi-Fi, the UI must react instantly. Updating local Zustand stores optimistically keeps the specialist moving, while enforcing strict PostgreSQL RLS policies guarantees zero data loss.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-2">
            <h4 className="text-sm font-semibold text-[var(--fg)]">
              4. AI as an Architectural Co-Pilot
            </h4>
            <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
              Integrating AI models (Perplexity, Claude, Google) was never about trivial auto-completion—it was about stress-testing schema boundaries, modeling tax regulations, and verifying data residency before writing production code.
            </p>
          </div>
        </div>
      </section>

      {/* 08 REGULATORY APPENDIX */}
      <section id="appendix" className="pt-12 space-y-4">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--fg-muted)] font-semibold">
          Regulatory &amp; Architectural Deep Dive Appendix
        </p>

        <details id="r1" className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 cursor-pointer">
          <summary className="text-sm font-semibold text-[var(--fg)]">
            01 · DPDP 2023 Data Sovereignty &amp; CBIC GST SAC 999312 Mapping
          </summary>
          <div className="text-xs sm:text-sm text-[var(--fg-muted)] mt-3 leading-relaxed space-y-2">
            <p>
              Migrated all database tables from US East to Mumbai (<code>ap-south-1</code>), reducing clinical query latency from ~280ms to &lt;35ms while satisfying India&apos;s Digital Personal Data Protection Act of 2023 for minors&apos; records.
            </p>
            <p>
              Engineered automated segregation between tax-exempt clinical therapy sessions (SAC 999312 Bills of Supply) and taxable retail tools (Tax Invoices), generating frozen JSON audit metadata snapshots on finalization.
            </p>
          </div>
        </details>

        <details id="r2" className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 cursor-pointer">
          <summary className="text-sm font-semibold text-[var(--fg)]">
            02 · Multi-Tenant PostgreSQL RLS &amp; 78 Schema Migrations
          </summary>
          <div className="text-xs sm:text-sm text-[var(--fg-muted)] mt-3 leading-relaxed space-y-2">
            <p>
              Eliminated silent UUID-vs-TEXT RLS mismatches using universal type-casting policies (`USING (clinic_id::text = auth.jwt()-&gt;&apos;clinic_id&apos;)`) paired with a global <code>stripPrefix()</code> ID normalization utility across 19+ core tables.
            </p>
          </div>
        </details>

        <details id="r3" className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 cursor-pointer">
          <summary className="text-sm font-semibold text-[var(--fg)]">
            03 · AI Co-Architect Workflow (Perplexity → Claude Opus 4.6 → Stitch → Groq)
          </summary>
          <div className="text-xs sm:text-sm text-[var(--fg-muted)] mt-3 leading-relaxed space-y-2">
            <p>
              Employed Perplexity for regulatory edge-case discovery, Claude Opus 4.6 and Google models for relational schema synthesis before writing JSX, Stitch for role-split prototype validation, and Groq LPU Whisper Large V3 Turbo for sub-second clinical voice dictation.
            </p>
          </div>
        </details>
      </section>
    </CaseStudyShell>
  );
}
