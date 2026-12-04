import React from "react";
import { CaseStudyShell } from "@/components/CaseStudyShell";
import { ZoomablePlate } from "@/components/ZoomablePlate";
import { FlowSnapTrack } from "@/components/FlowSnapTrack";

const TOC = [
  { id: "intro", num: "00", label: "Overview" },
  { id: "audit", num: "01", label: "Diagnostic UX Audit" },
  { id: "video-forums", num: "02", label: "Video & Mentoring" },
  { id: "outcomes", num: "03", label: "Outcomes" },
  { id: "reflections", num: "04", label: "Reflections" },
];

const AUDIT_FLOW = [
  {
    step: "Audit 01",
    title: "Dashboard Navigation & Search",
    src: "/assets/skilllync/dashboard-audit.png",
    note: "Top navbar search collided with inline course search, while overloaded course cards crammed 4 competing links inside tiny tiles.",
    decision: "Unified global/course search and elevated 1-click resume learning.",
  },
  {
    step: "Audit 02",
    title: "Course Video Learning Stage",
    src: "/assets/skilllync/video-audit.png",
    note: "Right-rail distractions ('Refer a Friend', 'Useful Links', 'Profile Completion 100%') competed directly with active Python video playback.",
    decision: "Collapsed non-essential right-rail widgets into contextual tabs.",
  },
  {
    step: "Audit 03",
    title: "Course Info & Tab Overload",
    src: "/assets/skilllync/info-audit.png",
    note: "Tabs split Video, Information, Help, and FAQ awkwardly while repeating left-sidebar actions.",
    decision: "Streamlined metadata inside unified player drawer.",
  },
  {
    step: "Audit 04",
    title: "Forums & Peer Doubt Discovery",
    src: "/assets/skilllync/forums-audit.png",
    note: "Weak typography hierarchy between program names and peer questions made scanning solved technical issues slow.",
    decision: "Structured post cards with clear thread status & code attachments.",
  },
  {
    step: "Audit 05",
    title: "1-on-1 Mentoring Session Booking",
    src: "/assets/skilllync/mentoring-audit.png",
    note: "Empty state ('No Sessions Found') offered zero guidance on how to book a mentor—burying the actual booking CTA inside the cluttered right rail.",
    decision: "Moved Request Mentoring inline into empty states (+34% 1-on-1 sessions).",
  },
];

export default function SkillLyncCaseStudyPage() {
  return (
    <CaseStudyShell
      projectTitle="Skill-Lync LMS"
      projectSub="EdTech Platform · 2021–2022"
      brandAccent="#0284c7"
      toc={TOC}
      tldrSummary={{
        problem:
          "Engineering students struggled with fragmented search bars, cluttered sidebars, and buried 1-on-1 mentoring booking flows inside the core LMS.",
        role: "UI/UX Designer (Competitive analysis, journey mapping, IA restructuring, diagnostic UI audits, and core workflow revamp).",
        keyDecision:
          "Removed redundant 3-column right-rail widgets, consolidated search, and placed mentoring CTAs contextually inside video & empty states.",
        outcome:
          "+34% increase in 1-on-1 student mentoring meetings and +40% improvement in core LMS task completion rates.",
      }}
      prevCase={{
        href: "/work/tnau-agricart",
        title: "Empowering TN Government Agri-Commerce",
        tag: "GovTech",
      }}
      nextCase={{
        href: "/work/queuebuster",
        title: "Omnichannel Retail POS, eStore & Khata",
        tag: "Commerce & POS",
      }}
    >
      {/* 00 OVERVIEW */}
      <section id="intro" className="scroll-mt-12 pb-12 border-b border-[var(--border)] space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 font-mono-tech text-[11px]">
          EdTech Platform · Dec 2021 – Dec 2022
        </div>

        <h1 className="font-serif-display text-4xl sm:text-6xl leading-[1.05]">
          Removing friction from <span className="italic">technical learning &amp; mentoring.</span>
        </h1>

        <p className="text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed max-w-3xl">
          Skill-Lync delivers intensive automotive, mechanical, and software engineering programs. Students faced heavy cognitive friction switching between course videos, challenge submissions, forums, and 1-on-1 mentor bookings.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
          {[
            { num: "+34%", label: "Increase in 1-on-1 student meetings" },
            { num: "+40%", label: "Core LMS task completion rate" },
            { num: "3 → 1", label: "Collapsed competing navigation rails" },
            { num: "5 Flows", label: "End-to-end IA & visual revamp" },
          ].map((k) => (
            <div key={k.label} className="p-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
              <p className="font-serif-display text-3xl sm:text-4xl">{k.num}</p>
              <p className="text-xs text-[var(--fg-muted)] mt-1 leading-snug">{k.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 01 DIAGNOSTIC AUDIT */}
      <section id="audit" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          01 · Diagnostic Audit With Interactive Pins
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Pinpointing exactly why students lost momentum
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          Before proposing new UI, I audited every existing LMS touchpoint to expose duplicated navigation, dead empty states, and visual noise competing with primary learning actions.
        </p>

        <ZoomablePlate
          src="/assets/skilllync/dashboard-audit.png"
          title="Legacy Dashboard Diagnostic Audit (Click Pins to Inspect)"
          tag="Before · Heuristic Audit"
          annotations={[
            {
              id: 1,
              xPercent: 70,
              yPercent: 21,
              title: "Inconsistent Dual Search",
              detail: "Course-level search conflicted with top-bar global search, confusing learners looking for specific modules.",
            },
            {
              id: 2,
              xPercent: 28,
              yPercent: 51,
              title: "Overloaded Course Tile",
              detail: "4 separate text links (Videos, Challenges, Study Plan, FAQ) crowded a single card without a clear primary Resume CTA.",
            },
            {
              id: 3,
              xPercent: 91,
              yPercent: 23,
              title: "Buried Mentoring & Clutter",
              detail: "Critical 'Request Mentoring Session' CTA sat alongside 'Refer a Friend' and '100% Complete' status noise.",
            },
          ]}
        />
      </section>

      {/* 02 FULL 5-SCREEN AUDIT TRACK */}
      <section id="video-forums" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-5">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          02 · Complete 5-Screen Flow Audit
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Every legacy pain-point mapped to an architectural fix
        </h2>

        <FlowSnapTrack
          trackTitle="Skill-Lync Diagnostic Audit → IA Solutions"
          subtitle="Scroll horizontally and zoom any plate to inspect red-lined issues"
          steps={AUDIT_FLOW}
        />
      </section>

      {/* 03 OUTCOMES */}
      <section id="outcomes" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-4">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          03 · Outcomes
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Simplifying information architecture directly lifted engagement
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-2">
            <h3 className="text-base font-semibold text-sky-600 dark:text-sky-400">
              +34% 1-on-1 Student Mentoring Sessions
            </h3>
            <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
              Surfacing mentor booking right inside empty mentoring states and stuck-challenge moments turned passive learners into active mentored students.
            </p>
          </div>
          <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] space-y-2">
            <h3 className="text-base font-semibold text-sky-600 dark:text-sky-400">
              +40% Core Workflow Task Completion
            </h3>
            <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
              Eliminating competing sidebars and consolidating data visualizations cut friction across video lessons, forums, and billing views.
            </p>
          </div>
        </div>
      </section>

      {/* 04 REFLECTIONS */}
      <section id="reflections" className="scroll-mt-12 py-12 space-y-4">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          04 · Reflections
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Empty states are conversion opportunities
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          One of the highest-ROI fixes at Skill-Lync wasn&apos;t a new feature—it was fixing <em>No Sessions Found</em> on the Mentoring tab so the next action matched what a confused student came there to do.
        </p>
      </section>
    </CaseStudyShell>
  );
}
