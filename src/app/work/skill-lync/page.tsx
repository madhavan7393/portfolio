"use client";

import { CaseStudyShell, type TocItem } from "@/components/CaseStudyShell";
import { ZoomablePlate } from "@/components/ZoomablePlate";

const SECTIONS: TocItem[] = [
  { id: "intro", num: "00", label: "Intro" },
  { id: "overview", num: "01", label: "Overview" },
  { id: "design-process", num: "02", label: "Design Process" },
  { id: "research", num: "03", label: "Phase 1: Research" },
  { id: "workflow", num: "04", label: "Workflow" },
  { id: "heatmaps", num: "05", label: "Heatmaps" },
  { id: "nps", num: "06", label: "NPS Analysis" },
  { id: "qualitative", num: "07", label: "Qualitative Research" },
  { id: "personas", num: "08", label: "User Personas" },
  { id: "ideation", num: "09", label: "Phase 2: Ideation" },
  { id: "o3-issues", num: "10", label: "O3 Issues" },
  { id: "data-analysis", num: "11", label: "Data Analysis" },
  { id: "solutions", num: "12", label: "Solutions" },
  { id: "design", num: "13", label: "Phase 3: Design" },
  { id: "high-fidelity", num: "14", label: "High Fidelity" },
];

export default function SkillLyncCaseStudy() {
  return (
    <CaseStudyShell
      projectTitle="Skill-Lync LMS"
      projectMeta="Skill-Lync · 2022"
      brandAccent="#6D28D9"
      toc={SECTIONS}
      nextProject={{
        href: "/work/queuebuster",
        title: "QueueBuster POS",
        subtitle: "Redesigning 11 SaaS & Android POS modules for 30,000+ merchants",
      }}
      prevProject={{
        href: "/work/tnau-agricart",
        title: "TNAU AgriCart",
        subtitle: "Multi-vendor agricultural commerce for Tamil Nadu Government",
      }}
    >
      {/* 00 · Intro */}
      <section id="intro" className="scroll-mt-24 space-y-8">
        <h1 className="font-serif-display text-4xl sm:text-6xl leading-[1.06] text-[var(--fg)]">
          Improving Student Experience with Ed-tech Platform
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[var(--fg-muted)] max-w-3xl">
          Revamping Skill-Lync&apos;s post-sales student experience — from NPS analysis and qualitative
          research to redesigning mentoring sessions and the LMS interface.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 py-5 border-y border-[var(--border)]">
          {[
            { k: "Company", v: "Skill-Lync" },
            { k: "Year", v: "2022" },
            { k: "Role", v: "Product Designer" },
            { k: "Platform", v: "Web (LMS)" },
            { k: "Tools", v: "Figma, Clarity" },
          ].map((meta) => (
            <div key={meta.k}>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                {meta.k}
              </p>
              <p className="text-sm font-semibold text-[var(--fg)] mt-1">{meta.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 01 · Project Overview */}
      <section id="overview" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          About
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Project Overview
        </h2>
        <div className="space-y-4 text-[var(--fg-muted)] leading-relaxed">
          <p>
            <strong className="text-[var(--fg)]">Skill-Lync</strong> is an ed-tech platform that
            provides industry-relevant technical courses in Mechanical, Civil, Electrical,
            Electronics, Medical Technology &amp; Computer Science Engineering. The company provides
            job-assistance programs and corporate upskilling (B2B).
          </p>
          <p>
            I was with the product team (4-5 PMs, 2 designers). The team was split into{" "}
            <strong className="text-[var(--fg)]">pre-sales and post-sales</strong> teams. Our major
            project was to revamp the entire product experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] space-y-2">
            <p className="font-semibold text-[var(--fg)]">Pre-sales</p>
            <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
              Responsible for reaching out to potential students and companies to promote courses,
              demo calls, TSE discussions, payment, loan processing, and onboarding until LMS entry.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] space-y-2">
            <p className="font-semibold text-[var(--fg)]">Post-sales</p>
            <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
              Ensuring positive learning experience — LMS, challenges, 1-on-1 calls, study plans,
              projects, career services, and interviews until placement.
            </p>
          </div>
        </div>
      </section>

      {/* 02 · Design Process */}
      <section id="design-process" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Approach
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Design Process
        </h2>
        <ZoomablePlate
          src="/assets/skilllync/madhvan-site/Design_Process_(3).png"
          alt="Skill-Lync Design Process"
          caption="End-to-end Design Process (click to expand)"
        />
      </section>

      {/* 03 · Phase 1: Research */}
      <section id="research" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Phase 1
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Understanding the Product
        </h2>
        <div className="space-y-4 text-[var(--fg-muted)] leading-relaxed">
          <p>
            I was assigned to post-sales but worked across pre-sales to understand user needs. We
            began setting up meetings with TSE, CX, Engineering, Marketing, and Students.
          </p>
          <p>
            Initiating calls and scheduling meetings proved to be the most difficult part.
            Unfortunately, there was no documentation available, and each team had its own
            understanding of the product. I set up a weekly alignment call with recorded notes and
            release emails.
          </p>
        </div>
      </section>

      {/* 04 · Workflow */}
      <section id="workflow" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Discovery
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Student Workflow Mapping
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          It took more than a month to define the user flow with hundreds of cross-team meetings. The
          finalized workflow was shared across departments.
        </p>
        <ZoomablePlate
          src="/assets/skilllync/madhvan-site/Untitled_document-1_1.png"
          alt="Student Workflow Mapping"
          caption="Complete cross-team student workflow mapping (click to expand)"
        />
      </section>

      {/* 05 · Heatmaps */}
      <section id="heatmaps" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Behavior Analysis
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Heatmap Research (Clarity)
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          We analyzed Clarity heatmaps and session replays to identify popular pages, navigation
          bottlenecks, and LMS drop-off points.
        </p>
        <div className="space-y-6">
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Heatmaps.png"
            alt="Clarity LMS Heatmaps"
            caption="LMS Heatmaps showing click density and navigation bottlenecks (click to expand)"
          />
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/heatmap_website.png"
            alt="Website Heatmap Analysis"
            caption="Website & student portal heatmap analysis (click to expand)"
          />
        </div>
      </section>

      {/* 06 · NPS Analysis */}
      <section id="nps" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Quantitative Data
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          NPS Survey Breakdown (2,141 Responses)
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          Analyzed <strong className="text-[var(--fg)]">2,141 survey responses</strong> across 10+
          technical engineering domains. Overall NPS was{" "}
          <strong className="text-[var(--fg)]">66.88%</strong> (1,565 Promoters, 443 Passives, 133
          Detractors).
        </p>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-[var(--fg)]">Promoters Feedback</h3>
          <p className="text-[var(--fg-muted)] leading-relaxed">
            ~26% satisfied with course content, ~11% learned new skills, ~7% liked video quality,
            ~7% appreciated 1-on-1 mentoring sessions.
          </p>
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Untitled_document_(1)-1_1_(1).png"
            alt="Promoters Feedback Breakdown"
            caption="Promoters feedback distribution across domains (click to expand)"
          />
        </div>

        <div className="space-y-4 pt-2">
          <h3 className="text-xl font-semibold text-[var(--fg)]">
            Passives &amp; Detractors Feedback
          </h3>
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Untitled_document_(1)-1_2.png"
            alt="Passives Feedback Breakdown"
            caption="Passives feedback breakdown (click to expand)"
          />
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Untitled_document_(1)-2_1.png"
            alt="Detractors Feedback Breakdown"
            caption="Detractors feedback breakdown (click to expand)"
          />
          <p className="text-[var(--fg-muted)] leading-relaxed">
            91% of CSE domain detractors and 40% of Electrical domain detractors cited course
            content and AV clarity as their reason for low ratings.
          </p>
        </div>
      </section>

      {/* 07 · Qualitative Research */}
      <section id="qualitative" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Qualitative
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          User Interviews &amp; Reach-out Summary
        </h2>
        <div className="space-y-4 text-[var(--fg-muted)] leading-relaxed">
          <p>
            <strong className="text-[var(--fg)]">Background:</strong> Program completion rate
            (completing 3 mandatory courses) was only ~20%. We interviewed learners across various
            dropout stages to understand blockers.
          </p>
          <p>
            Reached out to <strong className="text-[var(--fg)]">152 unique students</strong>{" "}
            (Passives &amp; Detractors): 49% had no specific issue (54 agreed to change rating to
            Promoter), 27% raised content concerns, 4.27% reported O3 mentoring slot unavailability,
            and 3.66% were dissatisfied with technical support resolution.
          </p>
        </div>
        <ZoomablePlate
          src="/assets/skilllync/madhvan-site/qualtiative_report-1_1.png"
          alt="Qualitative Research Report"
          caption="Qualitative interview findings across 152 students (click to expand)"
        />
      </section>

      {/* 08 · User Personas */}
      <section id="personas" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Target Users
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          User Personas
        </h2>
        <div className="space-y-6">
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Group_17.png"
            alt="User Persona 1"
            caption="Primary Student Persona 1 (click to expand)"
          />
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Group_15.png"
            alt="User Persona 2"
            caption="Primary Student Persona 2 (click to expand)"
          />
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Group_16.png"
            alt="User Persona 3"
            caption="Primary Student Persona 3 (click to expand)"
          />
        </div>
      </section>

      {/* 09 · Phase 2: Ideation */}
      <section id="ideation" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Phase 2
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Ideation &amp; Module Focus
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          Focused on two key areas:{" "}
          <strong className="text-[var(--fg)]">1. One-on-One Tutoring Sessions (O3)</strong> and{" "}
          <strong className="text-[var(--fg)]">2. Revamping Student Assessment Tests (SAT)</strong>.
        </p>
      </section>

      {/* 10 · O3 Issues */}
      <section id="o3-issues" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          O3 Redesign
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          13 Operational Issues in Mentoring (O3)
        </h2>
        <ZoomablePlate
          src="/assets/skilllync/madhvan-site/Screenshot_2022-02-22_at_8.14.png"
          alt="13 Operational Issues in Mentoring (O3)"
          caption="13 operational bottlenecks identified in O3 mentoring (click to expand)"
        />
      </section>

      {/* 11 · Data Analysis */}
      <section id="data-analysis" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Data
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          O3 Session Data Analysis (May)
        </h2>
        <p className="text-[var(--fg-muted)] leading-relaxed">
          <strong className="text-[var(--fg)]">No-Show Breakdown:</strong> 63.55% Student No-Show,
          18.18% Agent No-Show, 18.27% meetings &lt; 5 minutes.
        </p>
      </section>

      {/* 12 · Solutions */}
      <section id="solutions" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Solutions
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          Solutions Implemented
        </h2>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-[var(--fg)]">
            UI &amp; Scheduling Changes (P0)
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-[var(--fg-muted)] leading-relaxed">
            <li>
              Replaced description field with a mandatory{" "}
              <strong className="text-[var(--fg)]">Session Type Dropdown</strong> (Challenge Support,
              Project, Concept Help, Software doubt).
            </li>
            <li>
              Added <strong className="text-[var(--fg)]">Capture Last Session Feedback</strong>{" "}
              requirement before new bookings.
            </li>
            <li>
              Introduced <strong className="text-[var(--fg)]">&ldquo;Request Callback&rdquo;</strong>{" "}
              feature notifying CX when no slots are available.
            </li>
            <li>
              Created a{" "}
              <strong className="text-[var(--fg)]">&ldquo;Next Week Request Queue&rdquo;</strong>{" "}
              pre-booking option.
            </li>
          </ul>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-xl font-semibold text-[var(--fg)]">
            Attendance &amp; Booking Restrictions
          </h3>
          <p className="text-[var(--fg-muted)] leading-relaxed">
            WhatsApp reminders at 24h, 12h, 6h, 1h, 15min. If a student misses 2 consecutive calls →
            CX HAPC trigger.
          </p>
          <p className="text-[var(--fg-muted)] leading-relaxed">
            Real-time alert to Team Lead if agent doesn&apos;t join within 5 minutes → TL can
            reassign to an available TSE immediately.
          </p>
        </div>
      </section>

      {/* 13 · Phase 3: Design */}
      <section id="design" className="scroll-mt-24 space-y-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          Phase 3
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--fg)]">
          High Fidelity LMS &amp; Mentoring UI
        </h2>
        <div className="space-y-6">
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/O3StudentLMS8.png"
            alt="O3 Student LMS UI"
            caption="Redesigned O3 Student LMS interface (click to expand)"
          />
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Group_2.png"
            alt="LMS Interface Design 1"
            caption="Student dashboard & course progress flow (click to expand)"
          />
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Group_3.png"
            alt="LMS Interface Design 2"
            caption="Mentoring & assessment integration (click to expand)"
          />
        </div>
      </section>

      {/* 14 · High Fidelity */}
      <section id="high-fidelity" className="scroll-mt-24 space-y-6">
        <h3 className="text-2xl font-semibold text-[var(--fg)]">
          Final Mentoring Session Screens
        </h3>
        <div className="space-y-6">
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Mentoring_Session_1.png"
            alt="Mentoring Session Screen 1"
            caption="Mentoring Session Screen 1 (click to expand)"
          />
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Mentoring_Session_2.png"
            alt="Mentoring Session Screen 2"
            caption="Mentoring Session Screen 2 (click to expand)"
          />
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Mentoring_Session_3.png"
            alt="Mentoring Session Screen 3"
            caption="Mentoring Session Screen 3 (click to expand)"
          />
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Mentoring_Session_4.png"
            alt="Mentoring Session Screen 4"
            caption="Mentoring Session Screen 4 (click to expand)"
          />
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Frame_1_(3).png"
            alt="High Fidelity LMS Frame 1"
            caption="High Fidelity LMS Frame 1 (click to expand)"
          />
          <ZoomablePlate
            src="/assets/skilllync/madhvan-site/Frame_3_(1).png"
            alt="High Fidelity LMS Frame 2"
            caption="High Fidelity LMS Frame 2 (click to expand)"
          />
        </div>
      </section>
    </CaseStudyShell>
  );
}
