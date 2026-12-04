import React from "react";
import { CaseStudyShell } from "@/components/CaseStudyShell";
import { ZoomablePlate } from "@/components/ZoomablePlate";

const TOC = [
  { id: "hero", num: "00", label: "Intro" },
  { id: "impact", num: "01", label: "Impact Metrics" },
  { id: "overview", num: "02", label: "About TNAU" },
  { id: "revamp", num: "03", label: "Why Revamp" },
  { id: "research", num: "04", label: "Research" },
  { id: "painpoints", num: "05", label: "Pain Points" },
  { id: "findings", num: "06", label: "Key Findings" },
  { id: "journey", num: "07", label: "Journey Map" },
  { id: "goals", num: "08", label: "Goals & Model" },
  { id: "architecture", num: "09", label: "Architecture" },
  { id: "designs", num: "10", label: "UI Designs" },
  { id: "ordermgmt", num: "11", label: "Order Mgmt" },
  { id: "orderfeedback", num: "12", label: "Order Feedback" },
  { id: "testing", num: "13", label: "User Testing" },
  { id: "insights", num: "14", label: "Insights" },
  { id: "news", num: "15", label: "Public News" },
  { id: "learnings", num: "16", label: "Key Learnings" },
];

const PAIN_POINTS_11: { q: string; a?: string; bullets?: string[] }[] = [
  {
    q: "1. How many staff operate the operation?",
    a: "Currently, there are 2-3 members who operate e-commerce, and it is a very manual process. They have to manually track the inventory by connecting with the vendor. When a new order is received, the team contacts the vendor and then accepts the order.",
  },
  {
    q: "2. Who decides the product and pricing?",
    a: "TNAU itself decides the product list and pricing. They are connected to several FPOs and vendors who are their partners.",
  },
  {
    q: "3. Sourcing to delivery process?",
    a: "TNAU has partnered with several FPOs and vendors. When an order is received, the admin team manually checks the order, calls the vendor to confirm, and then accepts or rejects the order.",
  },
  {
    q: "4. Most used vs least used features?",
    a: "The operations team focuses primarily on order management. Very rarely does anyone from the team add, delete, or update products or manage inventory.",
  },
  {
    q: "5. What are their priorities while working?",
    a: "Orders arrive via email/phone. Fulfilling occurs during office hours, but team members are university staff busy with other academic work. The 24-hour SLA is often delayed due to college priorities or holidays, causing cancellations.",
  },
  {
    q: "6. Overall use & operation time?",
    a: "The operation team generally fulfills orders within 24 hours when present. Easy to navigate order management, but staff frequently have to cancel orders due to stock delays.",
  },
  {
    q: "7. How does TNAU deal with vendors?",
    a: "TNAU has 60-70 vendors across different Tamil Nadu districts (e.g., vendor A for paddy, vendor B for cotton). TNAU also holds central stock in university warehouses procured from FPOs.",
  },
  {
    q: "8. How do vendors operate?",
    a: "Vendors receive a manual phone call from TNAU to confirm product & quantity. Customer addresses are shared manually by TNAU staff, and vendor payouts are handled privately.",
  },
  {
    q: "9. Difficulties faced while operating?",
    a: "Apart from order management, most sections in Zoho Commerce are unused. Zoho Commerce was built for single merchants and failed to meet multi-vendor aggregator requirements.",
  },
  {
    q: "10. Desired improvements & feature wishlist",
    bullets: [
      "Online vendor self-service store portal.",
      "Product combo bundling (seeds + bio-boosters).",
      "Services & drone rental booking appointments.",
      "Soil testing (pH testing) appointment feature.",
      "Online vendor account management & payouts.",
      "Product variant management.",
      "GST billing & customized invoice generation.",
    ],
  },
  {
    q: "11. Complaints faced from customers?",
    a: "Farmers complain about non-delivery, uncommunicated cancellations, and zero response. Farmers waiting for sowing season suffer crop loss when orders cancel silently days later.",
  },
];

export default function TnauCaseStudyPage() {
  return (
    <CaseStudyShell
      projectTitle="TNAU AgriCart"
      projectSub="TNAU, Coimbatore · 2023–2025"
      brandAccent="#15803d"
      toc={TOC}
      tldrSummary={{
        problem:
          "Around 26.83% of orders were cancelled monthly (₹17,234/month direct loss) because Zoho Commerce was single-vendor and 2–3 university staff manually phoned 60–70 vendors per order.",
        role: "Product Designer (Web B2B SaaS · Field research in Coimbatore, IA, multi-vendor flows, Figma prototypes, Maze usability testing).",
        keyDecision:
          "Architected an Organization (TNAU HQ) → Branch (Vendor Portal) → POS (Offline Outlets) model automating multi-vendor sub-order routing, courier sync, and state-gated actions.",
        outcome:
          "Scaled monthly sales from ₹62,826/month (2023) to ₹77,01,486/month (2025) and expanded the active vendor base 15× from 70 to 1,000+ vendors.",
      }}
      prevCase={{
        href: "/work/mavanta",
        title: "Clinic OS / Māvanta Unified ERP",
        tag: "SaaS ERP",
      }}
      nextCase={{
        href: "/work/skill-lync",
        title: "Skill-Lync LMS & Mentoring Revamp",
        tag: "EdTech",
      }}
    >
      {/* 00 INTRO */}
      <section id="hero" className="scroll-mt-12 pb-12 border-b border-[var(--border)] space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 font-mono-tech text-[11px]">
          Case Study · Web (B2B SaaS)
        </div>

        <h1 className="font-serif-display text-4xl sm:text-6xl leading-[1.05]">
          Empowering TN Government through Digital Solutions
        </h1>

        <p className="text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed max-w-3xl">
          Redesigning TNAU&apos;s agriculture marketplace from a manual single-vendor system to an automated multi-vendor platform — reducing order cancellations and driving Year-on-Year revenue growth.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-4 border-t border-[var(--border)]">
          <div>
            <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)]">Company</p>
            <p className="text-xs font-medium mt-0.5">TNAU, Coimbatore</p>
          </div>
          <div>
            <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)]">Year</p>
            <p className="text-xs font-medium mt-0.5">2023 – 2025</p>
          </div>
          <div>
            <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)]">Role</p>
            <p className="text-xs font-medium mt-0.5">Product Designer</p>
          </div>
          <div>
            <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)]">Platform</p>
            <p className="text-xs font-medium mt-0.5">Web (B2B SaaS)</p>
          </div>
          <div>
            <p className="font-mono-tech text-[10px] uppercase text-[var(--fg-subtle)]">Tools</p>
            <p className="text-xs font-medium mt-0.5">Figma, Maze</p>
          </div>
        </div>
      </section>

      {/* 01 IMPACT METRICS */}
      <section id="impact" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Post-Transformation Impact
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">Measurable Outcomes</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
            <p className="font-serif-display text-3xl sm:text-4xl">₹77,01,486</p>
            <p className="text-xs font-semibold mt-1.5">Avg. Monthly Sales (2025)</p>
            <p className="text-xs text-[var(--fg-muted)] mt-1">Up from ₹62,826/month in 2023</p>
          </div>
          <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
            <p className="font-serif-display text-3xl sm:text-4xl">15×</p>
            <p className="text-xs font-semibold mt-1.5">Vendor Base Expansion</p>
            <p className="text-xs text-[var(--fg-muted)] mt-1">Scaled from 70 to 1,000+ active vendors</p>
          </div>
          <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
            <p className="font-serif-display text-3xl sm:text-4xl">Significant</p>
            <p className="text-xs font-semibold mt-1.5">Year-on-Year Growth</p>
            <p className="text-xs text-[var(--fg-muted)] mt-1">Surged following multi-vendor automation</p>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-600/25 bg-emerald-500/[0.04] p-5 space-y-3">
          <h3 className="text-sm font-semibold">Metric Comparison (Pre vs. Post Transformation)</h3>
          <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg-card)]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[var(--bg-elevated)] border-b border-[var(--border)] font-mono-tech text-[11px] uppercase text-[var(--fg-muted)]">
                <tr>
                  <th className="p-3.5">Metric</th>
                  <th className="p-3.5">Before Transformation (2023)</th>
                  <th className="p-3.5">After Transformation (2025)</th>
                  <th className="p-3.5">Performance Delta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                <tr>
                  <td className="p-3.5 font-semibold">Average Monthly Sales</td>
                  <td className="p-3.5 text-[var(--fg-muted)]">₹62,826 / month</td>
                  <td className="p-3.5 font-semibold">₹77,01,486 / month</td>
                  <td className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                    Massive Sales Surge
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Active Vendor Base</td>
                  <td className="p-3.5 text-[var(--fg-muted)]">70 Vendors (Manual single-channel)</td>
                  <td className="p-3.5 font-semibold">1,000+ Vendors</td>
                  <td className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                    15× Network Expansion
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Order Fulfillment Model</td>
                  <td className="p-3.5 text-[var(--fg-muted)]">Manual phone confirmation within 24h</td>
                  <td className="p-3.5 font-semibold">Automated Multi-Vendor Portal</td>
                  <td className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                    Zero manual delay
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Order Cancellation Rate</td>
                  <td className="p-3.5 text-[var(--fg-muted)]">26.83% Monthly Cancellation Rate</td>
                  <td className="p-3.5 font-semibold">Near Zero SLA Breaches</td>
                  <td className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                    Drastic reduction
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 02 ABOUT TNAU */}
      <section id="overview" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-5">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Project Overview
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          About Tamil Nadu Agricultural University
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          <strong>Tamil Nadu Agricultural University (TNAU)</strong> is based in Coimbatore, Tamil Nadu. They have over two decades of research data on Indian agriculture. TNAU wants farmers to utilize this information effectively. They wanted a system where they can reach out to farmers and provide them with the best quality seeds, fertilizers, various services like renting an agriculture drone, soil testing, and provide information on loans, government services, etc.
        </p>
        <blockquote className="pl-4 border-l-4 border-[var(--accent)] text-sm sm:text-base italic text-[var(--fg)] py-1">
          An e-commerce system that could adapt to how they operate and provide the best quality seeds from them or through their vendors.
        </blockquote>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          TNAU was using <strong>Zoho Commerce</strong> for its e-commerce business. They offer a variety of products like crop seeds (paddy, maize, pulses, cotton, turmeric), vegetable seeds, crop boosters, bio-fertilizer, micronutrients, organic inputs, and water-soluble fertilizers.
        </p>
      </section>

      {/* 03 WHY REVAMP */}
      <section id="revamp" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Problem Space
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">Why was Revamp Needed?</h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          Around <strong>26.83%</strong> of total orders were being canceled every month. From May 2023 to February 2024, the monthly cancellation rate averaged 26.83%, resulting in a monthly loss of ₹17,234. While this financial loss might seem small, the main concern was the impact on customer trust.
        </p>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          It&apos;s already a big deal to get farmers to buy online, and one bad piece of feedback can spread very badly through word of mouth. Farmers lose trust in the digital seed sourcing system if their orders fail silently after placement.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
            <p className="font-serif-display text-3xl sm:text-4xl text-rose-600 dark:text-rose-400">
              26.83%
            </p>
            <p className="text-xs font-semibold mt-1">Monthly Order Cancellation Rate</p>
            <p className="text-xs text-[var(--fg-muted)] mt-1">
              Average monthly cancellations due to manual stock checks
            </p>
          </div>
          <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
            <p className="font-serif-display text-3xl sm:text-4xl text-rose-600 dark:text-rose-400">
              ₹17,234
            </p>
            <p className="text-xs font-semibold mt-1">Monthly Financial Loss</p>
            <p className="text-xs text-[var(--fg-muted)] mt-1">
              Direct financial loss per month due to order drop-offs
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] space-y-1.5">
          <p className="text-sm font-semibold">
            Executive Insight: The Cost of Manual Verification
          </p>
          <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
            Manual phone verification post-checkout created an unsustainable bottleneck. Automating order routing directly to vendor self-service portals was critical to preserving farmer trust and preventing order drop-offs.
          </p>
        </div>
      </section>

      {/* 04 RESEARCH */}
      <section id="research" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Discovery
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">Researching the Problem Space</h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          We conducted extensive field research, interviewing university staff, operations managers, agricultural experts, and vendors at TNAU Coimbatore. The research was divided into two methodologies:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--fg-muted)]">
          <li>
            <strong>Virtual &amp; In-person Interviews</strong> with operation teams, agricultural product experts, and vendors.
          </li>
          <li>
            <strong>On-site visits</strong> to Tamil Nadu Agriculture University, Coimbatore, to observe daily fulfillment workflows.
          </li>
        </ul>

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/field-visits.png"
          title="On-Site Visits & Field Research at TNAU Coimbatore"
          tag="Field Visits"
          defaultAnnotations={false}
        />

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/research-architecture.png"
          title="Current Product Architecture (Desk Research Audit)"
          tag="Enlarged Board · 2400px"
          caption="Click image or Zoom to inspect every existing Zoho module at full resolution."
          defaultAnnotations={false}
        />

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/interview-summary.png"
          title="Interview Insights Summary with University Operations Team"
          tag="Virtual Session"
          defaultAnnotations={false}
        />
      </section>

      {/* 05 PAIN POINTS (11 CARDS) */}
      <section id="painpoints" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Research Findings
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Problems / Pain-Points / Answers to Research Questions (11 Cards)
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          During the research with operations managers, vendors, and agricultural experts, we gathered critical information across 11 key operational dimensions:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PAIN_POINTS_11.map((item) => (
            <div
              key={item.q}
              className="p-5 rounded-2xl border border-[var(--border)] border-l-4 border-l-[var(--accent)] bg-[var(--bg-card)] space-y-2"
            >
              <h3 className="text-sm font-semibold">{item.q}</h3>
              {item.a && (
                <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
                  {item.a}
                </p>
              )}
              {item.bullets && (
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--fg-muted)]">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 06 KEY FINDINGS & CARD SORTING */}
      <section id="findings" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Analysis
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">Key Insights &amp; Card Sorting</h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          TNAU collaborates with <strong>60 to 70 vendors</strong> (FPOs, seed centers, research stations) selling seeds, agricultural inputs, equipment, and services. Existing off-the-shelf software (Zoho Commerce) was built for single-merchant operations and could not handle multi-vendor order routing or vendor-specific inventory management.
        </p>

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/card-sorting.png"
          title="Feature Prioritization & Card Sorting Exercise"
          tag="Enlarged Board · 2200px"
          defaultAnnotations={false}
        />

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/journey-board.png"
          title="Research Breakdown & Operational Mapping Board"
          tag="Enlarged Board · 2200px"
          defaultAnnotations={false}
        />
      </section>

      {/* 07 JOURNEY MAP */}
      <section id="journey" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Mapping
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">Complete User Journey Map</h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          We mapped out the entire lifecycle from product sourcing to customer delivery across all stakeholders:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[var(--bg-elevated)] border-b border-[var(--border)] font-mono-tech text-[11px] uppercase text-[var(--fg-muted)]">
              <tr>
                <th className="p-3.5">Stage</th>
                <th className="p-3.5">Action</th>
                <th className="p-3.5">Role</th>
                <th className="p-3.5">Pain Points</th>
                <th className="p-3.5">Target Solution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr>
                <td className="p-3.5 font-semibold">1. Sourcing</td>
                <td className="p-3.5">Product setup &amp; pricing</td>
                <td className="p-3.5 text-[var(--fg-muted)]">TNAU Staff</td>
                <td className="p-3.5 text-[var(--fg-muted)]">Manual entry across spreadsheets</td>
                <td className="p-3.5 font-medium">Centralized admin dashboard</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">2. Stocking</td>
                <td className="p-3.5">Updating available quantity</td>
                <td className="p-3.5 text-[var(--fg-muted)]">Vendor ↔ TNAU</td>
                <td className="p-3.5 text-[var(--fg-muted)]">False stock claims; phone calls</td>
                <td className="p-3.5 font-medium">Vendor self-serve portal</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">3. Ordering</td>
                <td className="p-3.5">Customer places order online</td>
                <td className="p-3.5 text-[var(--fg-muted)]">Customer</td>
                <td className="p-3.5 text-[var(--fg-muted)]">Orders missed during holidays</td>
                <td className="p-3.5 font-medium">Automated vendor routing</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">4. Confirmation</td>
                <td className="p-3.5">Confirming stock &amp; dispatch</td>
                <td className="p-3.5 text-[var(--fg-muted)]">Vendor</td>
                <td className="p-3.5 text-[var(--fg-muted)]">Delays &amp; phone arguments</td>
                <td className="p-3.5 font-medium">Vendor accept/reject SLA</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">5. Fulfillment</td>
                <td className="p-3.5">Shipping &amp; delivery tracking</td>
                <td className="p-3.5 text-[var(--fg-muted)]">Vendor ↔ Courier</td>
                <td className="p-3.5 text-[var(--fg-muted)]">Forgotten status updates</td>
                <td className="p-3.5 font-medium">Automated tracking API sync</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 08 GOALS & MODEL */}
      <section id="goals" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Strategy
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Architecture Model: Org-Branch-POS
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          We structured the application around a multi-tier organizational model:
        </p>

        <div className="p-5 rounded-2xl border border-emerald-600/25 bg-emerald-500/[0.04] space-y-2 text-sm leading-relaxed">
          <p>
            <strong>Organization (Merchant) = TNAU Central Admin</strong>
          </p>
          <p>
            <strong>Branch = Vendor Portal (FPOs, Seed Centers)</strong>
          </p>
          <p>
            <strong>POS = Physical Offline Outlets &amp; Kiosks</strong>
          </p>
        </div>

        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          This hierarchy allows TNAU to maintain central product catalogs and pricing governance while delegating stock updates, order acceptance, and shipping dispatches directly to individual vendor branches.
        </p>

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/org-branch-pos.png"
          title="Organization–Branch–POS Entity Hierarchy"
          tag="System Model"
          defaultAnnotations={false}
        />
      </section>

      {/* 09 ARCHITECTURE */}
      <section id="architecture" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          System Design
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Product Architecture &amp; Navigation
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          We mapped out navigation paths for both TNAU Central Super Admin and Vendor Branch Managers to ensure seamless switching between order views, inventory management, customer support, and vendor payouts.
        </p>

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/product-architecture.png"
          title="New Product Architecture & Module Map"
          tag="Information Architecture"
          defaultAnnotations={false}
        />

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/nav-design.png"
          title="Competitor Navigation Comparison & Pattern Decision"
          tag="Enlarged · 2000px"
          defaultAnnotations={false}
        />
      </section>

      {/* 10 UI DESIGNS (ALL ENLARGED FULL-WIDTH!) */}
      <section id="designs" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Design Output
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">UI Designs</h2>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Catalog Management &amp; Product Combos</h3>
          <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
            Designed product combo engines allowing TNAU to bundle crop seeds with compatible bio-fertilizers and boosters.
          </p>
        </div>

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/product-combo.png"
          title="Catalog — Product Combo Creation & Pricing UI"
          tag="Enlarged UI · 2000px"
          defaultAnnotations={false}
        />

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/products-list.png"
          title="Catalog — Products Listing & Catalog Management"
          tag="Enlarged UI · 2200px"
          defaultAnnotations={false}
        />

        <div className="space-y-3 pt-4">
          <h3 className="text-lg font-semibold">Inventory &amp; Customer Management</h3>
          <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
            Real-time stock alerts and customer purchase history tracking tailored for agricultural requirements.
          </p>
        </div>

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/inventory-mgmt.png"
          title="Inventory Management & Manage Stock Flows"
          tag="Enlarged UI · 2000px"
          defaultAnnotations={false}
        />

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/customer-mgmt.png"
          title="Customer Directory & Purchase History Management"
          tag="Enlarged UI · 2200px"
          defaultAnnotations={false}
        />
      </section>

      {/* 11 ORDER MANAGEMENT (ALL ENLARGED FULL-WIDTH!) */}
      <section id="ordermgmt" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Core Redesign
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Multi-Vendor Order Management Workflow
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          When a customer places an order containing items from multiple vendors, the platform automatically splits the order into sub-orders and routes them directly to respective vendor portals. Vendors accept or reject sub-orders within a strict 12-hour SLA.
        </p>

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/order-status-redesign.png"
          title="Legacy Order Management Reference (Pre-Redesign Flow)"
          tag="Enlarged · 2400px"
          defaultAnnotations={false}
        />

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/merchant-order-view.png"
          title="Merchant Admin View — Multi-Vendor Order Detail & Initiate Refund"
          tag="Enlarged UI · 2200px"
          defaultAnnotations={false}
        />

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/branch-order-view.png"
          title="Vendor Branch View — Accept, Modify Products, Add Shipping & Delivered"
          tag="Enlarged UI · 2200px"
          defaultAnnotations={false}
        />
      </section>

      {/* 12 ORDER FEEDBACK */}
      <section id="orderfeedback" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-5">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Validation
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Stakeholder &amp; Operation Team Feedback
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          We reviewed early prototypes with university officials and operations personnel to confirm operational feasibility:
        </p>

        <div className="space-y-3">
          <div className="p-5 rounded-2xl border border-emerald-600/25 bg-emerald-500/[0.04]">
            <p className="text-xs sm:text-sm leading-relaxed">
              <strong>Automated Vendor Accept/Reject:</strong> Replaced phone calls with direct vendor portal notifications and sub-order reassignment logic.
            </p>
          </div>
          <div className="p-5 rounded-2xl border border-emerald-600/25 bg-emerald-500/[0.04]">
            <p className="text-xs sm:text-sm leading-relaxed">
              <strong>Automated Courier Tracking Sync:</strong> API integration with logistics carriers automatically transitions order statuses to &quot;Shipped&quot; and &quot;Delivered&quot;.
            </p>
          </div>
        </div>
      </section>

      {/* 13 USER TESTING */}
      <section id="testing" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Usability
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Usability Testing with Maze &amp; Heatmaps
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          We ran 50+ Maze usability tests alongside in-person interviews with non-technical operations staff to test task completion rates and navigation clarity.
        </p>

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/maze-1.png"
          title="Maze Mission 1: Navigation and Visibility of Order Detail (97.2% Success)"
          tag="Maze Result"
          defaultAnnotations={false}
        />

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/maze-2.png"
          title="Maze Opinion Scale: How Easy to Reach Order Detail Page (7.8 / 10 avg)"
          tag="Maze Result"
          defaultAnnotations={false}
        />

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/maze-overall.png"
          title="Maze Mission: Assign Sub-Order & Branch Re-Assignment Validation"
          tag="Maze Overall"
          defaultAnnotations={false}
        />
      </section>

      {/* 14 INSIGHTS (ENLARGED FULL-WIDTH) */}
      <section id="insights" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Iterative Design
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Usability Iterations &amp; Interface Refinements
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          Testing revealed that active buttons during initial order placement confused non-technical staff. We updated the UI to disable non-applicable action triggers until prerequisite confirmation steps were completed.
        </p>

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/disable-before.png"
          title="Before: Action options confused users during order placed stage"
          tag="Enlarged · Before"
          caption="Click anywhere on image or Zoom to inspect full-resolution Maze heatmap & UI annotations."
          defaultAnnotations={false}
        />

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/disable-after.png"
          title="After: Non-applicable actions disabled during confirmation"
          tag="Enlarged · After"
          caption="Disabled shipping/payment/edit controls focus users solely on confirmation and order modification."
          defaultAnnotations={false}
        />
      </section>

      {/* 15 PUBLIC NEWS */}
      <section id="news" className="scroll-mt-12 py-12 border-b border-[var(--border)] space-y-6">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Recognition
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">
          Public News &amp; Media Coverage
        </h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          The revamped platform received widespread media recognition across Tamil Nadu press and government agricultural news for empowering farmers with reliable digital seed procurement.
        </p>

        <ZoomablePlate
          src="/assets/tnau/madhvan-site/public-news.png"
          title="Thiru M.R.K. Panneerselvam & Dr. V. Geethalakshmi Discussing AgriCart Adoption"
          tag="Public Launch"
          defaultAnnotations={false}
        />
      </section>

      {/* 16 KEY LEARNINGS */}
      <section id="learnings" className="scroll-mt-12 py-12 space-y-4">
        <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
          Reflection
        </p>
        <h2 className="font-serif-display text-3xl sm:text-4xl">Key Takeaways</h2>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
          Designing for large government organizations requires patience, deep empathy for operational constraints, and clear visual alignment with non-technical stakeholders. By shifting from manual phone verification to automated vendor routing, TNAU transformed its online marketplace into a high-scale digital asset for the agricultural community.
        </p>
      </section>
    </CaseStudyShell>
  );
}
