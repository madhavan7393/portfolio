"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Calendar, Check, Copy, Plus } from "lucide-react";
import { motion } from "motion/react";
import { MatrixTrail } from "@/components/ui/matrix-trail";
import { type ExpandProjectMetric } from "@/components/ui/expand-on-hover";
import { StickyCardStack } from "@/components/ui/sticky-card-stack";
import { TextRoll } from "@/components/ui/text-roll";
import { ScrollSvgDivider } from "@/components/ui/scroll-svg-divider";
import CausticsBackground from "@/components/kokonutui/caustics-background";
import GlitchText from "@/components/kokonutui/glitch-text";
import TypewriterTitle from "@/components/kokonutui/type-writer";
import DynamicText from "@/components/kokonutui/dynamic-text";
import ReceiptPrinter from "@/components/kokonutui/receipt-printer";
import ShapeHero, { type HeroShape } from "@/components/kokonutui/shape-hero";
import "@/app/painting/painting.css";

interface WorkProject {
  id: string;
  num: string;
  year: string;
  category: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  impactBadge: string;
  ticker: string;
  href: string;
  image: string;
  imageAlt: string;
  metrics: ExpandProjectMetric[];
  isContain?: boolean;
}

const ABOUT_PARAGRAPHS = [
  "I’m a designer who’s genuinely fascinated by human psychology and the puzzle of building complex systems. I’m not one to just 'move pixels'—I’d much rather dig into the research to make sure we’re tackling the right problems from the start. Whether I’m untangling a complex legacy workflow or architecting something brand new in the AI space, I love teaming up with engineers and PMs to turn a messy shared vision into a polished, user-tested reality that actually works for people.",
  "For 7 years, I have developed a diverse portfolio of digital products, from Therapy Management, E-learning, point of sale solutions to specialized projects in land acquisition, AI, and government services.",
];

const MADHAVAN_PROJECTS: WorkProject[] = [
  {
    id: "agriculture",
    num: "01",
    year: "2025",
    category: "Digital Transformation · Government",
    title: "Empowering TN Government through Digital Solutions",
    shortLabel: "TNAU AGRICART",
    subtitle:
      "Redesigning TNAU's agriculture marketplace from a manual single-vendor system to an automated multi-vendor platform—reducing order cancellations and driving Year-on-Year revenue growth.",
    impactBadge: "Multi-Vendor State AgriCommerce",
    ticker:
      "Digital Transformation · 2025 · Government · Land Acquisition · Stakeholder Mapping · Field Research · User Interviews · B2B · Service Design · Ownership · ",
    href: "/work/tnau-agricart",
    image: "/assets/work/tnau.png",
    imageAlt: "TNAU AgriCart multi-vendor branch order management interface",
    metrics: [
      { value: "₹77L+/mo", label: "Avg. Monthly Sales" },
      { value: "15×", label: "Vendor Growth (70 → 1K+)" },
      { value: "2023–25", label: "B2B SaaS Platform" },
    ],
  },
  {
    id: "mavanta",
    num: "02",
    year: "2025",
    category: "HealthTech · Clinical OS",
    title: "Mavanta: Unified Clinical & Parent Hub",
    shortLabel: "MAVANTA OS",
    subtitle:
      "Designing a production clinical operating system for therapy centers—unifying assessments, IEPs, parent reports, and billing in one calm workspace.",
    impactBadge: "Shipped Production Platform",
    ticker:
      "HealthTech · 2025 · Clinical OS · Assessments · Parent Portal · Billing · Design System · Production · ",
    href: "/work/mavanta",
    image: "/assets/mavanta/story_unified_hub_1786164285530.png",
    imageAlt: "Mavanta unified clinical and parent hub interface",
    metrics: [
      { value: "100%", label: "Device Compatibility" },
      { value: "15s QR", label: "Rotating Check-In Lock" },
      { value: "Live", label: "mavanta.in Production" },
    ],
  },
  {
    id: "skilllync",
    num: "03",
    year: "2022",
    category: "Ed-Tech Redesign · LMS",
    title: "Improving Student Experience with Ed-tech Platform",
    shortLabel: "SKILL-LYNC LMS",
    subtitle:
      "Revamping Skill-Lync's post-sales student experience—from NPS analysis and qualitative research to redesigning mentoring sessions and the LMS interface.",
    impactBadge: "NPS & O3 Mentoring Overhaul",
    ticker:
      "Ed-Tech Redesign · 2022 · Student Journey · LMS · Usability Testing · Heuristic Evaluation · Data-Driven · Course Experience · Retention · ",
    href: "/work/skill-lync",
    image: "/assets/work/skilllync.png",
    imageAlt: "Skill-Lync LMS student dashboard usability audit and redesign",
    metrics: [
      { value: "2,141", label: "NPS Survey Responses" },
      { value: "O3 Flow", label: "Mentoring Overhaul" },
      { value: "2022", label: "LMS Redesign" },
    ],
  },
  {
    id: "v2web",
    num: "04",
    year: "2020",
    category: "Legacy Modernization · SaaS",
    title: "QueueBuster Web Application Redesign",
    shortLabel: "QUEUEBUSTER WEB",
    subtitle:
      "A complete redesign of the QueueBuster POS web app—solving speed, navigation, and usability issues across 11 modules with 100s of wireframes and a full design system.",
    impactBadge: "11 Modules · Full Design System",
    ticker:
      "Legacy Modernization · 2020 · SaaS · Dashboard · Web App · Information Architecture · Design System · Workflow Optimization · B2B · ",
    href: "/work/queuebuster",
    image: "/assets/work/v2.png",
    imageAlt: "QueueBuster web application reactive dashboard mockup on laptop",
    metrics: [
      { value: "11", label: "Redesigned Modules" },
      { value: "100s", label: "Wireframes & Flows" },
      { value: "System", label: "Full UI Foundation" },
    ],
  },
  {
    id: "qbapp",
    num: "05",
    year: "2019",
    category: "POS Application · Retail",
    title: "Improving QueueBuster Android Application",
    shortLabel: "QB ANDROID POS",
    subtitle:
      "Redesigning the POS Android app to reduce support calls—tackling feature visibility, cart customization, product information, and complex create-product flows.",
    impactBadge: "30,000+ Merchants Scaled",
    ticker:
      "POS Application · 2019 · Retail · Mobile · Tablet · Billing · Inventory · Android · Offline-First · Ownership · ",
    href: "/work/qbapp",
    image: "/assets/work/qbapp.png",
    imageAlt: "QueueBuster Android POS tablet application billing interface",
    metrics: [
      { value: "30,000+", label: "Active Merchants" },
      { value: "Offline", label: "First-Class Billing" },
      { value: "2019", label: "Android POS App" },
    ],
  },
  {
    id: "estore",
    num: "06",
    year: "2021",
    category: "E-Commerce Platform · Storefront",
    title: "Khata & eStore: Universal Commerce",
    shortLabel: "KHATA & ESTORE",
    subtitle:
      "Designing a storefront builder and digital Khata credit ledger for QueueBuster's Android POS app, replacing traditional notebooks for Kirana, Retail, Services, and Hospitality.",
    impactBadge: "Omnichannel POS + Khata",
    ticker:
      "E-Commerce Platform · 2021 · Storefront Builder · Catalog · Payments · Order Management · Responsive · Multi-Vendor · B2B · Ownership · ",
    href: "/work/estore",
    image: "/assets/work/estore.png",
    imageAlt: "QueueBuster eStore multi-vertical commerce architecture diagram",
    metrics: [
      { value: "4+", label: "Retail Verticals" },
      { value: "POS + Web", label: "Omnichannel Ledger" },
      { value: "2021", label: "Storefront Builder" },
    ],
  },
];

const SKILLS = [
  "Usability",
  "Study",
  "Visual Design",
  "Collaboration",
  "Empathy",
  "Wireframing",
  "Prototyping",
];

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  highlightsAi?: boolean;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "why-designer",
    question: "Why I chose to become a designer?",
    answer:
      "I’ve always been fascinated by how the 'small things' in daily usage define a product’s success—from the tactile feel of an iPod 20 years ago to the intuitive interface of a modern car. From sending messages to aliens 👽 in the 70s to training modern Large Language Models (LLMs) today, everything is the result of deeply considered design. I started tinkering with tech in school, voiding Nokia 📱 warranties before I even had a driver's license. I was obsessed with overhauling Symbian UIs just to make them look cool. That eventually spiraled into a full-blown obsession with the Nexus 7, where I spent way too many nights flashing CyanogenMod over KitKat 🍫 and praying I didn't end up with a very expensive paperweight. I chose design because I wanted to understand how user experience shapes and improves a product over time. My journey began with an obsession with Material Design, which taught me that great design isn't just about color; it’s about research-backed systems that scale. I thrive on understanding user perspectives, validating flows, and iterating based on feedback to bring creative clarity to complex systems. Beyond systems, I am deeply driven by the psychology 🧠 of interaction. I am fascinated by frameworks and systems of Socionics and MBTI to better understand the vast spectrum of human personalities—specifically how common sense varies and why some users think in 'fact-based' logic while others rely on 'intuitive' patterns. I thrive on translating these diverse user perspectives into validated flows, using feedback to bring creative clarity to complex systems.",
  },
  {
    id: "teams",
    question: "What I have learned so far working with teams?",
    answer:
      "Working with different teams has taught me that every company has a unique culture, workflow, and set of priorities. I’ve learned how to quickly map out new processes and integrate them into efficient flows. Most importantly, I’ve realized that being a great teammate means being reliable and accountable. I prioritize moving fast with quick validations and constant feedback loops. I’ve also learned never to compromise on communication; I make it a point to seek out and accept feedback early and often to ensure I’m collaborating effectively across different departments.",
  },
  {
    id: "process",
    question: "What’s my design process?",
    answer:
      "I believe every company or client has a different way of working. I like to move quickly by first understanding the project goals, performing a quick competitive audit, and analyzing any available data or requirements. Once I have the flows built, I get them in front of users and the team as fast as possible. For me, asking questions and taking feedback early and often is the only way to move from just a ‘beautiful interface’ to a validated, scalable system that actually solves the human problem.",
  },
  {
    id: "ai-in-design",
    question: "What I think about AI in Design?",
    highlightsAi: true,
    answer:
      "The rapid evolution of AI tools in 2025, from Figma’s automation features to Cursor, has fundamentally changed our workflow by acting as a powerful accelerator for building design systems and rapid prototyping. I believe AI is excellent at handling the 'heavy lifting' of UI components and helping us validate ideas quickly; however, it still hits a wall when it comes to truly complex user flows and unique business logic. In my experience, the most critical design data often exists offline—in the physical way a user interacts with their environment or in specialized workflows that haven't been documented on the internet. Ultimately, while AI can assist in the process and help us visualize solutions, it cannot replace the deep, human-centric research and empathy required to solve original, high-stakes problems that require a real understanding of a user's unique context.",
  },
];

const NAV_ITEMS = [
  { href: "#work", label: "Work", glyph: "𓉐" },
  { href: "#about", label: "About", glyph: "𓂝" },
  { href: "#faq", label: "FAQ", glyph: "𓏞" },
  { href: "#contact", label: "Contact", glyph: "𓌃" },
];

interface SeamlessFrescoVideoProps {
  videoSrc: string;
  posterSrc: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  mediaClassName?: string;
  feathered?: boolean;
  maskUrl?: string;
}

function SeamlessFrescoVideo({
  videoSrc,
  posterSrc,
  alt,
  width,
  height,
  className = "",
  mediaClassName = "w-full h-full object-cover",
  feathered = false,
  maskUrl,
}: SeamlessFrescoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || reduceMotion) return;
    if (el.readyState >= 2) {
      setReady(true);
    }
    el.play().catch(() => {
      // Autoplay blocked by power mode or policy; crisp painted poster remains visible
    });
  }, [reduceMotion]);

  const maskClass = !maskUrl && feathered ? "paint-video-mask" : "";
  const maskStyle = maskUrl
    ? {
      WebkitMaskImage: `url(${maskUrl})`,
      maskImage: `url(${maskUrl})`,
      WebkitMaskSize: "100% 100%",
      maskSize: "100% 100%",
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
    }
    : undefined;

  return (
    <div
      style={{ aspectRatio: `${width} / ${height}`, ...maskStyle }}
      className={`relative overflow-hidden ${maskClass} ${className}`}
    >
      <img
        src={posterSrc}
        alt={alt}
        width={width}
        height={height}
        className={`paint-video-fade block w-full h-full object-contain ${ready && !reduceMotion ? "opacity-0" : "opacity-100"
          }`}
      />
      {!reduceMotion && (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          width={width}
          height={height}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onCanPlay={() => setReady(true)}
          onPlaying={() => setReady(true)}
          className={`paint-video-fade absolute inset-0 pointer-events-none w-full h-full ${mediaClassName} ${ready ? "opacity-100" : "opacity-0"
            }`}
        />
      )}
    </div>
  );
}

function TwinPillarAlcove({
  children,
  softSkyFade = false,
  className = "w-full max-w-[404px]",
}: {
  children: React.ReactNode;
  softSkyFade?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradL = `pilasterL-${uid}`;
  const gradR = `pilasterR-${uid}`;

  return (
    <div className={`relative px-[10px] ${className}`}>
      <div className="relative overflow-hidden rounded-t-[135px] border-t border-x border-[#D5C9B0] bg-[#F2ECE1]">
        {children}
        {softSkyFade && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 z-20"
            style={{
              background: "linear-gradient(180deg, rgba(242,236,225,0.92) 0%, rgba(242,236,225,0) 100%)",
            }}
          />
        )}
      </div>

      {/* Left & Right Slender Engraved Stone Pilasters tucking edges cleanly behind architecture */}
      <svg
        viewBox="0 0 18 420"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 bottom-2 w-[18px] h-[74%] z-20 drop-shadow-[2px_0_4px_rgba(31,26,20,0.06)]"
      >
        <defs>
          <linearGradient id={gradL} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#DDD2BA" />
            <stop offset="55%" stopColor="#EFE7D6" />
            <stop offset="100%" stopColor="#D3C6AA" />
          </linearGradient>
        </defs>
        <path d="M1 30 L17 30 L14 6 L4 6 Z" fill="#E6D9BE" stroke="#5C5245" strokeWidth="1" />
        <path d="M0 6 L18 6 L18 1 L0 1 Z" fill="#D5C8AC" stroke="#5C5245" strokeWidth="1" />
        <path d="M4 30 C6 20 8 16 9 11 C10 16 12 20 14 30" fill="none" stroke="#857865" strokeWidth="0.8" />
        <rect x="3" y="30" width="12" height="5" fill="#9A3F1B" fillOpacity="0.35" stroke="#5C5245" strokeWidth="0.9" />
        <rect x="3" y="35" width="12" height="4" fill="#1E3A5F" fillOpacity="0.28" stroke="#5C5245" strokeWidth="0.9" />
        <rect x="3.5" y="39" width="11" height="365" fill={`url(#${gradL})`} stroke="#5C5245" strokeWidth="1" />
        <line x1="7.2" y1="39" x2="7.2" y2="404" stroke="#8C7E69" strokeWidth="0.6" strokeOpacity="0.6" />
        <line x1="10.8" y1="39" x2="10.8" y2="404" stroke="#8C7E69" strokeWidth="0.6" strokeOpacity="0.6" />
        <rect x="1.5" y="404" width="15" height="14" rx="1" fill="#DFD3B9" stroke="#5C5245" strokeWidth="1" />
      </svg>

      <svg
        viewBox="0 0 18 420"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-2 w-[18px] h-[74%] z-20 drop-shadow-[-2px_0_4px_rgba(31,26,20,0.06)]"
      >
        <defs>
          <linearGradient id={gradR} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#D3C6AA" />
            <stop offset="45%" stopColor="#EFE7D6" />
            <stop offset="100%" stopColor="#DDD2BA" />
          </linearGradient>
        </defs>
        <path d="M1 30 L17 30 L14 6 L4 6 Z" fill="#E6D9BE" stroke="#5C5245" strokeWidth="1" />
        <path d="M0 6 L18 6 L18 1 L0 1 Z" fill="#D5C8AC" stroke="#5C5245" strokeWidth="1" />
        <path d="M4 30 C6 20 8 16 9 11 C10 16 12 20 14 30" fill="none" stroke="#857865" strokeWidth="0.8" />
        <rect x="3" y="30" width="12" height="5" fill="#9A3F1B" fillOpacity="0.35" stroke="#5C5245" strokeWidth="0.9" />
        <rect x="3" y="35" width="12" height="4" fill="#1E3A5F" fillOpacity="0.28" stroke="#5C5245" strokeWidth="0.9" />
        <rect x="3.5" y="39" width="11" height="365" fill={`url(#${gradR})`} stroke="#5C5245" strokeWidth="1" />
        <line x1="7.2" y1="39" x2="7.2" y2="404" stroke="#8C7E69" strokeWidth="0.6" strokeOpacity="0.6" />
        <line x1="10.8" y1="39" x2="10.8" y2="404" stroke="#8C7E69" strokeWidth="0.6" strokeOpacity="0.6" />
        <rect x="1.5" y="404" width="15" height="14" rx="1" fill="#DFD3B9" stroke="#5C5245" strokeWidth="1" />
      </svg>

      {/* Carved Stone Threshold Sill under the arch */}
      <div
        aria-hidden="true"
        className="relative z-20 -mt-0.5 mx-[2px] h-3 rounded-sm border border-[#5C5245]/65 bg-gradient-to-b from-[#EAE1CD] to-[#D9CCB0] shadow-[0_6px_14px_-6px_rgba(31,26,20,0.2)]"
      />
    </div>
  );
}

const HERO_MAIN_GLYPHS = [
  "\u{13153}",
  "\u{1313F}",
  "\u{130A7}",
  "\u{13254}",
  "\u{1313F}",
  "\u{13191}",
  "\u{13216}",
];

const SENIOR_DESIGNER_SHAPES: HeroShape[] = [
  { id: "strategy", content: "Product Strategy", className: "h-11 px-5 text-sm font-medium border border-[#D9CEB8] bg-[#FBF8F0]/90 text-[#1F1A14]" },
  { id: "systems", content: "Design Systems", className: "h-11 px-5 text-sm font-medium bg-[#9A3F1B] text-[#FBF8F0]" },
  { id: "research", content: "User Research", className: "h-11 px-5 text-sm font-medium border border-[#D9CEB8] bg-[#FBF8F0]/90 text-[#1F1A14]" },
  { id: "ia", content: "Information Architecture", className: "h-11 px-5 text-sm font-medium bg-[#1E3A5F] text-[#FBF8F0]" },
  { id: "interaction", content: "Interaction Design", className: "h-11 px-5 text-sm font-medium border border-[#D9CEB8] bg-[#FBF8F0]/90 text-[#1F1A14]" },
  { id: "ai-ux", content: "AI Workflows", className: "h-11 px-5 text-sm font-medium bg-[#1F1A14] text-[#FBF8F0]" },
  { id: "usability", content: "Usability Testing", className: "h-11 px-5 text-sm font-medium border border-[#D9CEB8] bg-[#FBF8F0]/90 text-[#1F1A14]" },
  { id: "prototyping", content: "Prototyping", className: "h-11 px-5 text-sm font-medium border border-[#D9CEB8] bg-[#FBF8F0]/90 text-[#1F1A14]" },
  { id: "field", content: "Field Research", className: "h-11 px-5 text-sm font-medium bg-[#9A3F1B] text-[#FBF8F0]" },
  { id: "a11y", content: "Accessibility", className: "h-11 px-5 text-sm font-medium border border-[#D9CEB8] bg-[#FBF8F0]/90 text-[#1F1A14]" },
  { id: "zero-to-one", content: "0→1 Product", className: "h-11 px-5 text-sm font-medium bg-[#1E3A5F] text-[#FBF8F0]" },
  { id: "stakeholders", content: "Stakeholder Alignment", className: "h-11 px-5 text-sm font-medium border border-[#D9CEB8] bg-[#FBF8F0]/90 text-[#1F1A14]" },
];

export function PaintingHomeClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const peekTrackRef = useRef<HTMLDivElement>(null);
  const glyphGroupRef = useRef<HTMLDivElement>(null);
  const sanctuaryStageRef = useRef<HTMLDivElement>(null);
  const lanternRef = useRef<HTMLDivElement>(null);
  const splashPointerDownRef = useRef<{ x: number; y: number } | null>(null);

  const [sanctuaryRevealed, setSanctuaryRevealed] = useState(false);
  const [redDoorMode, setRedDoorMode] = useState(false);
  const [githubActivity, setGithubActivity] = useState<{ data?: number[]; endDate?: string }>({});

  useEffect(() => {
    if (!sanctuaryRevealed || !redDoorMode) return;
    const handleMove = (e: PointerEvent) => {
      if (!lanternRef.current) return;
      lanternRef.current.style.setProperty("--lx", `${e.clientX}px`);
      lanternRef.current.style.setProperty("--ly", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [sanctuaryRevealed, redDoorMode]);

  useEffect(() => {
    let active = true;
    fetch("/api/github-activity")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (active && json?.data?.length) {
          setGithubActivity({ data: json.data, endDate: json.endDate });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("auth") === "recruiter") {
      sessionStorage.setItem("case_study_unlocked", "1");
    }
  }, []);

  const awakeningStartedRef = useRef(false);
  const sanctuaryRevealedRef = useRef(false);

  const [peekActive, setPeekActive] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string>("ai-in-design");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isAiFaqOpen = openFaqId === "ai-in-design";

  const completeSanctuaryInstant = useCallback(() => {
    if (sanctuaryRevealedRef.current) return;
    awakeningStartedRef.current = true;
    sanctuaryRevealedRef.current = true;
    setSanctuaryRevealed(true);
  }, []);

  useEffect(() => {
    if (sanctuaryRevealed) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const group = glyphGroupRef.current;
    if (!group) return;

    const glyphLines = group.querySelectorAll<HTMLElement>("[data-glyph-line]");
    const glyphChars = group.querySelectorAll<HTMLElement>("[data-glyph-char]");

    const ctx = gsap.context(() => {
      if (glyphChars.length) {
        gsap.to(glyphChars, {
          y: -5,
          duration: 1.8,
          stagger: {
            each: 0.16,
            from: "start",
            repeat: -1,
            yoyo: true,
          },
          ease: "sine.inOut",
        });
      }

      if (glyphLines.length >= 3) {
        gsap.to([glyphLines[0], glyphLines[2]], {
          opacity: 0.58,
          duration: 2.4,
          stagger: 0.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (glyphLines[3]) {
        gsap.to(glyphLines[3], {
          opacity: 0.45,
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, group);

    return () => ctx.revert();
  }, [sanctuaryRevealed]);

  const triggerAwakening = useCallback(() => {
    if (awakeningStartedRef.current || sanctuaryRevealedRef.current) return;
    awakeningStartedRef.current = true;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      completeSanctuaryInstant();
      return;
    }

    const glyphLines = glyphGroupRef.current?.querySelectorAll<HTMLElement>("[data-glyph-line]");
    const glyphChars = glyphGroupRef.current?.querySelectorAll<HTMLElement>("[data-glyph-char]");
    const portalEl = sanctuaryStageRef.current;

    if (glyphChars?.length) gsap.killTweensOf(glyphChars);
    if (glyphLines?.length) gsap.killTweensOf(glyphLines);

    const tl = gsap.timeline();

    if (glyphChars?.length) {
      tl.to(
        glyphChars,
        {
          color: "#9A3F1B",
          y: -10,
          scale: 1.2,
          duration: 0.36,
          stagger: 0.06,
          ease: "power2.out",
        },
        0.06
      ).to(
        glyphChars,
        {
          y: -28,
          scale: 0.92,
          opacity: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: "power3.inOut",
        },
        0.48
      );
    }
    if (glyphLines?.length) {
      tl.to(
        [glyphLines[0], glyphLines[2]].filter(Boolean),
        { y: -16, letterSpacing: "0.42em", opacity: 0, duration: 0.55, stagger: 0.08, ease: "power2.out" },
        0.24
      );
    }

    tl.add(() => {
      sanctuaryRevealedRef.current = true;
      setSanctuaryRevealed(true);
    }, 0.82);

    if (portalEl) {
      tl.fromTo(
        portalEl,
        { opacity: 0, clipPath: "circle(0% at 50% 50%)", scale: 1.03 },
        { opacity: 1, clipPath: "circle(140% at 50% 50%)", scale: 1, duration: 1.15, ease: "power3.out" },
        0.55
      );
    }
  }, [completeSanctuaryInstant]);

  const handleResumeTear = useCallback(() => {
    const link = document.createElement("a");
    link.href = "/Madhavan_Chandran_Resume.pdf";
    link.download = "Madhavan_Chandran_Resume.pdf";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const copyEmail = async () => {
    const email = "madhavan7393@gmail.com";
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      try {
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        copied = false;
      }
    }
    if (copied) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } else {
      window.location.href = `mailto:${email}?subject=Hi%20Madhavan!`;
    }
  };

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash !== "#top") {
      completeSanctuaryInstant();
    }
  }, [completeSanctuaryInstant]);

  useEffect(() => {
    const onScroll = () => {
      if (sanctuaryRevealedRef.current) return;
      if (window.scrollY > 140) {
        completeSanctuaryInstant();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [completeSanctuaryInstant]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Ink-stroke & section scroll choreography
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Ink-stroke clip reveals for section headers
        gsap.utils.toArray<HTMLElement>("[data-ink-reveal]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0 100% 0 0)", opacity: 0.4 },
            {
              clipPath: "inset(0 0% 0 0)",
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                once: true,
              },
            }
          );
        });

        // Scroll-triggered section reveals (non-blocking staggered beats)
        gsap.utils.toArray<HTMLElement>("[data-scroll-group]").forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>("[data-scroll-item]");
          if (!items.length) return;
          gsap.fromTo(
            items,
            { opacity: 0, y: 18, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.45,
              stagger: 0.06,
              ease: "power3.out",
              scrollTrigger: {
                trigger: group,
                start: "top 92%",
                once: true,
              },
            }
          );
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Static legible presentation under reduced motion
      });

      // Lerped cursor depth on hero mural + peeking scribe subtle gaze lean (desktop fine pointers only)
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        let targetX = 0;
        let targetY = 0;
        let curX = 0;
        let curY = 0;
        let curPeekX = 0;
        let curPeekRot = 0;
        const strength = 14;

        const onMouseMove = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          targetX = -nx * strength;
          targetY = -ny * strength;
        };

        const tick = () => {
          curX += (targetX - curX) * 0.08;
          curY += (targetY - curY) * 0.08;
          curPeekX += (-targetX * 0.32 - curPeekX) * 0.09;
          curPeekRot += (-targetX * 0.085 - curPeekRot) * 0.09;

          if (peekTrackRef.current) {
            gsap.set(peekTrackRef.current, { x: curPeekX, rotation: curPeekRot });
          }
        };

        window.addEventListener("mousemove", onMouseMove, { passive: true });
        gsap.ticker.add(tick);

        return () => {
          window.removeEventListener("mousemove", onMouseMove);
          gsap.ticker.remove(tick);
        };
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!sanctuaryRevealed) return;
    ScrollTrigger.refresh();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.5 } });
        tl.fromTo("[data-hero-beat='headline']", { opacity: 0, y: 18 }, { opacity: 1, y: 0 })
          .fromTo("[data-hero-beat='headline-accent']", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.42 }, "-=0.3")
          .fromTo("[data-hero-beat='cta']", { opacity: 0, y: 12 }, { opacity: 1, y: 0 }, "-=0.3");
      });
    }, rootRef);
    return () => ctx.revert();
  }, [sanctuaryRevealed]);

  return (
    <div
      id="top"
      ref={rootRef}
      data-further={redDoorMode ? "true" : "false"}
      className={`painting-shell font-jakarta selection:bg-[#9A3F1B]/15 selection:text-[#1F1A14] ${sanctuaryRevealed ? "" : "h-[100dvh] overflow-hidden"
        }`}
    >
      {sanctuaryRevealed && (
        <MatrixTrail
          globalPointer
          color={redDoorMode ? "#B91C1C" : "#B38332"}
          highlightColor={redDoorMode ? "#F87171" : "#7A4B0E"}
          backgroundColor="transparent"
          cellSize={22}
          className="z-[2]"
        />
      )}
      {sanctuaryRevealed && redDoorMode && (
        <div
          ref={lanternRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[3] transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(400px circle at var(--lx, 50%) var(--ly, 42%), rgba(185, 28, 28, 0.22), rgba(11, 7, 8, 0.35) 55%, rgba(6, 3, 4, 0.68) 100%)",
          }}
        />
      )}
      {/* Fixed Hieroglyph Navigation Bar — appears cleanly once the sandstone plinth explodes into the Sanctuary */}
      <header
        aria-hidden={!sanctuaryRevealed}
        className={`paint-stage-reveal fixed top-4 left-0 right-0 z-50 px-3 sm:px-6 ${sanctuaryRevealed
          ? "opacity-100 translate-y-0 pointer-events-none"
          : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`max-w-4xl mx-auto flex items-center justify-between gap-2 px-3 sm:px-5 py-2 rounded-full border border-[#D9CEB8] bg-[#FBF8F0]/92 backdrop-blur-md shadow-[0_12px_32px_-18px_rgba(31,26,20,0.22)] ${sanctuaryRevealed ? "pointer-events-auto" : "pointer-events-none"
            }`}
        >
          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href="#top"
              aria-label="Scroll to top"
              className="paint-focus paint-btn min-w-[44px] min-h-[44px] px-2.5 inline-flex items-center justify-center rounded-full bg-[#EAE2CF]/70 text-[#1F1A14] hover:bg-[#EAE2CF]"
            >
              <span className="font-hieroglyph text-xl leading-none" aria-hidden="true">
                𓅓
              </span>
            </a>
          </div>

          <div className="flex items-center gap-0.5 sm:gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group paint-focus paint-nav-link min-h-[44px] px-2 sm:px-3 inline-flex items-center gap-1.5 rounded-full text-[11px] sm:text-sm font-medium text-[#5C5245] hover:text-[#1F1A14] hover:bg-[#EAE2CF]/60 whitespace-nowrap"
              >
                <span className="hidden md:inline font-hieroglyph text-sm text-[#9A3F1B]" aria-hidden="true">
                  {item.glyph}
                </span>
                <TextRoll>{item.label}</TextRoll>
              </a>
            ))}
          </div>

          <a
            href="https://calendly.com/madhavan7393/15-minute-google-meet"
            target="_blank"
            rel="noopener noreferrer"
            className="group paint-focus paint-btn shrink-0 min-h-[44px] px-3 sm:px-4 inline-flex items-center gap-1.5 rounded-full bg-[#9A3F1B] text-[#FBF8F0] hover:bg-[#823415] text-xs font-semibold whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">Book</span>
            <TextRoll className="hidden sm:inline-flex">Schedule Call</TextRoll>
          </a>
        </nav>
      </header>

      {/* SECTION 1: Interactive DotField & Hieroglyphics -> Sanctuary Iris Reveal */}
      <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
        {/* STAGE 1 CURTAIN: DotField + Hieroglyphics directly on seamless #F2ECE1 */}
        <div
          onPointerDown={(e) => {
            splashPointerDownRef.current = { x: e.clientX, y: e.clientY };
          }}
          onClick={(e) => {
            const start = splashPointerDownRef.current;
            splashPointerDownRef.current = null;
            if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) {
              return;
            }
            triggerAwakening();
          }}
          role="button"
          tabIndex={sanctuaryRevealed ? -1 : 0}
          aria-hidden={sanctuaryRevealed}
          onKeyDown={(e) => {
            if (!sanctuaryRevealed && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              triggerAwakening();
            }
          }}
          aria-label="Click anywhere to enter the portfolio"
          className={`group paint-stage-reveal absolute inset-0 z-20 flex flex-col items-center justify-center overflow-hidden bg-[#F2ECE1] select-none ${sanctuaryRevealed
            ? "opacity-0 pointer-events-none"
            : "opacity-100 cursor-pointer pointer-events-auto"
            }`}
        >
          {!sanctuaryRevealed && (
            <MatrixTrail
              color="#C49A45"
              highlightColor="#8A5D14"
              backgroundColor="#F2ECE1"
              cellSize={22}
              className="absolute inset-0 flex items-center justify-center"
            >
              {/* Hieroglyphic Identity (centered, playful staggered scatter on trigger) */}
              <div
                ref={glyphGroupRef}
                className="relative z-20 flex h-full w-full flex-col items-center justify-center px-4 text-center space-y-3 sm:space-y-4 pointer-events-none"
              >
                <p
                  data-glyph-line
                  className="font-hieroglyph font-normal text-lg sm:text-xl tracking-[0.3em] text-[#8a5d14]"
                  aria-hidden="true"
                >
                  {"\u{131F3} \u{1309D} \u{132BD}"}
                </p>
                <p
                  data-glyph-line
                  className="font-hieroglyph font-normal text-4xl sm:text-6xl tracking-[0.22em] text-[#1a1815] leading-tight"
                >
                  {HERO_MAIN_GLYPHS.map((ch, idx) => (
                    <span key={idx} data-glyph-char className="inline-block">
                      {ch}
                    </span>
                  ))}
                </p>
                <p
                  data-glyph-line
                  className="font-hieroglyph font-normal text-xl sm:text-2xl tracking-[0.24em] text-[#564e44] leading-relaxed"
                >
                  {"\u{13250} \u{133DE} \u{13303} \u{13080} \u{1334B} \u{133DB} \u{132F9}"}
                </p>
                <p
                  data-glyph-line
                  className="pt-4 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#6B5F50] opacity-85 transition-transform duration-200 group-hover:translate-y-0.5"
                >
                  Click to open
                </p>
              </div>
            </MatrixTrail>
          )}
        </div>

        {/* STAGE 2: Symmetrical Temple Pillars Fresco + MarkerText Editorial Hero */}
        <div
          ref={sanctuaryStageRef}
          aria-hidden={!sanctuaryRevealed}
          className={`relative z-30 w-full min-h-[100dvh] pt-24 pb-10 md:pt-28 md:pb-10 flex items-center will-change-[clip-path,opacity] ${sanctuaryRevealed
            ? "opacity-100 pointer-events-auto bg-transparent"
            : "opacity-0 pointer-events-none bg-[#F2ECE1]"
            }`}
        >
          <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-6xl mx-auto text-center space-y-5 sm:space-y-6">
              <div data-hero-beat="headline">
                <h1 className="font-marcellus flex flex-col items-center gap-1 sm:gap-1.5 text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.02] tracking-[-0.025em] text-[#1F1A14] text-center">
                  <span className="block">I&apos;m Madhavan,</span>
                  <span className="flex justify-center w-full text-[#9A3F1B]">
                    <DynamicText
                      mode="morph"
                      words={[
                        "Data-Driven Designer",
                        "Design Engineer",
                        "Senior UX Designer",
                      ]}
                      interval={2400}
                      className="!font-marcellus !text-[clamp(2.85rem,6.8vw,5.75rem)] !leading-[1.0] !tracking-[-0.03em] !text-[#9A3F1B] text-center"
                    />
                  </span>
                  <span className="block">crafting experiences.</span>
                </h1>
              </div>

              <div data-hero-beat="cta" className="space-y-6">
                <GlitchText
                  as="p"
                  text="7 years of shipping products across Therapy Management, E-Learning, POS, AI Products and government products—bridging business strategy with user-centric research to drive impactful solutions."
                  trigger="idle"
                  intensity="subtle"
                  accent={redDoorMode ? "#EF4444" : "#1E3A5F"}
                  className="font-jakarta text-sm sm:text-[1.125rem] leading-[1.65] !text-[#453D32] max-w-[58ch] mx-auto text-center block"
                />

                {/* Lynn Fisher-inspired Egyptian Playbill Index */}
                <nav
                  aria-label="Portfolio index"
                  className="max-w-md mx-auto pt-1 space-y-1.5 text-left"
                >
                  {[
                    { label: "WORK (06)", roman: "I", href: "#work", external: false },
                    { label: "ABOUT ME", roman: "II", href: "#about", external: false },
                    { label: "HOW I WORK", roman: "III", href: "#faq", external: false },
                    { label: "CONTACT", roman: "IV", href: "#contact", external: false },
                    {
                      label: "RESUME PDF",
                      roman: "V",
                      href: "/Madhavan_Chandran_Resume.pdf",
                      external: true,
                    },
                  ].map((entry) => (
                    <a
                      key={entry.roman}
                      href={entry.href}
                      target={entry.external ? "_blank" : undefined}
                      rel={entry.external ? "noopener noreferrer" : undefined}
                      className="group/idx paint-focus flex items-baseline gap-2.5 py-0.5 font-mono-tech text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#453D32] transition-colors hover:text-[#9A3F1B]"
                    >
                      <span className="shrink-0 transition-transform duration-200 group-hover/idx:translate-x-1">
                        {entry.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex-1 border-b border-dotted border-[#BCAE92]/80 transition-colors group-hover/idx:border-[#9A3F1B]"
                      />
                      <span className="shrink-0 font-marcellus text-xs sm:text-sm tracking-[0.14em] text-[#9A3F1B]">
                        {entry.roman}
                      </span>
                    </a>
                  ))}
                </nav>

                {/* Secret Red-Door / "The Further" Dial (inspired by lynnandtonic.com + Insidious) */}
                <div className="pt-2 flex flex-col items-center gap-2">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#786B59]">
                    {redDoorMode ? "THE FURTHER · ACTIVE" : "v.MMXXVI"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRedDoorMode((v) => !v)}
                    aria-pressed={redDoorMode}
                    aria-label={
                      redDoorMode
                        ? "Exit The Further dark mode"
                        : "Enter The Further Red-Door dark mode"
                    }
                    title={redDoorMode ? "Return to Limestone" : "Open The Red Door"}
                    className={`group/dial paint-focus relative inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 cursor-pointer ${
                      redDoorMode
                        ? "border-[#EF4444] bg-[#7F1D1D] text-[#FEE2E2] shadow-[0_0_24px_rgba(239,68,68,0.65)] scale-105"
                        : "border-[#9A3F1B]/50 bg-[#FAF7F2] text-[#9A3F1B] shadow-[0_6px_18px_rgba(154,63,27,0.18)] hover:scale-110 hover:border-[#9A3F1B]"
                    }`}
                  >
                    <span
                      className={`block h-3.5 w-2.5 rounded-t-[2px] border-[1.5px] transition-colors ${
                        redDoorMode
                          ? "border-[#FEE2E2] bg-[#EF4444]"
                          : "border-[#9A3F1B] bg-[#9A3F1B]/15 group-hover/dial:bg-[#9A3F1B]"
                      }`}
                    />
                  </button>
                  <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-[#786B59]">
                    {redDoorMode ? "Close the red door" : "Open the red door"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Active Sun Atmosphere Layer: Sunburst Rays (gold or Red-Door crimson) + Dust Motes */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-[5]" aria-hidden="true">
            <div className="absolute -top-[450px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] opacity-65">
              <div
                className="hero-sunburst-rays w-full h-full transition-all duration-500"
                style={{
                  background: redDoorMode
                    ? "repeating-conic-gradient(from 0deg, rgba(220,38,38,0.24) 0deg 6deg, transparent 6deg 18deg)"
                    : "repeating-conic-gradient(from 0deg, rgba(168,118,32,0.26) 0deg 6deg, transparent 6deg 18deg)",
                  maskImage: "radial-gradient(circle at center, rgba(0,0,0,0.9) 0%, transparent 64%)",
                  WebkitMaskImage: "radial-gradient(circle at center, rgba(0,0,0,0.9) 0%, transparent 64%)",
                }}
              />
            </div>
            {[
              { left: "34%", top: "78%", size: 4, dur: "3.8s", delay: "0s" },
              { left: "41%", top: "84%", size: 5, dur: "4.6s", delay: "0.6s" },
              { left: "48%", top: "72%", size: 3.5, dur: "3.4s", delay: "0.3s" },
              { left: "53%", top: "86%", size: 4.5, dur: "4.2s", delay: "1.0s" },
              { left: "59%", top: "75%", size: 4, dur: "3.9s", delay: "0.2s" },
              { left: "64%", top: "82%", size: 5, dur: "4.8s", delay: "0.8s" },
              { left: "38%", top: "64%", size: 3.5, dur: "4.1s", delay: "1.4s" },
              { left: "46%", top: "58%", size: 4, dur: "3.5s", delay: "1.1s" },
              { left: "56%", top: "62%", size: 4.5, dur: "4.5s", delay: "0.4s" },
              { left: "62%", top: "55%", size: 3.5, dur: "3.7s", delay: "1.6s" },
              { left: "44%", top: "90%", size: 4, dur: "4.3s", delay: "0.5s" },
              { left: "52%", top: "48%", size: 3.5, dur: "3.6s", delay: "1.8s" },
            ].map((mote, i) => (
              <span
                key={i}
                className="hero-dust-mote absolute rounded-full bg-[#8A5D14]"
                style={{
                  left: mote.left,
                  top: mote.top,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  boxShadow: "0 0 10px rgba(138,93,20,0.65)",
                  animationDuration: mote.dur,
                  animationDelay: mote.delay,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Ornament Crest: Winged Scarab with flanking half-lines separating Hero & Work */}
      <div className="relative z-10 bg-transparent pt-10 pb-2 px-5 sm:px-8 flex items-center justify-center select-none" aria-hidden="true">
        <div className="w-full max-w-5xl flex items-center gap-5">
          <div className="h-px flex-1 bg-[#D9CEB8]" />
          <img
            src="/assets/painting/glyph-scarab.webp"
            alt=""
            width={843}
            height={427}
            className="w-20 sm:w-24 h-auto"
          />
          <div className="h-px flex-1 bg-[#D9CEB8]" />
        </div>
      </div>

      {/* SECTION 2: Work + Signature Peeking Scribe Mascot (Skiper16 Sticky Card Stack) */}
      <section
        id="work"
        data-scroll-group
        className="relative z-10 w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-10"
      >
        <div
          className="max-w-6xl mx-auto paint-work-stage"
          data-peek={peekActive ? "active" : "idle"}
        >
          <div data-scroll-item className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <h2
              data-ink-reveal
              className="font-marcellus text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-[#1F1A14]"
            >
              Work.
            </h2>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#786B59]">
              06 Selected Case Studies · Scroll to stack · Click to open
            </p>
          </div>

          <div data-scroll-item className="relative pt-10 sm:pt-12">
            {/* Peeking Scribe Mascot perched on the top-right rim of the first card */}
            <div
              className="paint-peek pointer-events-none select-none absolute -top-4 sm:-top-5 right-5 sm:right-10 z-20 w-[140px] sm:w-[180px]"
              aria-hidden="true"
            >
              <div ref={peekTrackRef} className="relative will-change-transform">
                <div
                  className="paint-stylus-aura pointer-events-none absolute top-[14%] left-[4%] w-14 h-14 rounded-full blur-md"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(212,164,74,0.85) 0%, rgba(196,154,58,0) 72%)",
                  }}
                />
                <img
                  src="/assets/painting/peeking-scribe.webp"
                  alt=""
                  width={1827}
                  height={1129}
                  className="relative z-10 w-full h-auto drop-shadow-[0_6px_14px_rgba(31,26,20,0.12)]"
                />
              </div>
            </div>

            <StickyCardStack
              items={MADHAVAN_PROJECTS}
              onFirstCardHover={(active) => setPeekActive(active)}
            />
          </div>
        </div>
      </section>

      {/* Nile Water Zigzag Scroll-Drawn Divider separating Work & About */}
      <ScrollSvgDivider />

      {/* SECTION 3: About Me + Dropping Senior Product Designer Skills (ShapeHero) & Resume Printer */}
      <div id="about" data-scroll-group className="relative z-10 overflow-hidden border-b border-[#D9CEB8]">
        <ShapeHero
          shapes={SENIOR_DESIGNER_SHAPES}
          fill={0.22}
          className="min-h-0 pt-20 pb-[300px] sm:pt-28 sm:pb-[300px] px-5 sm:px-8 !bg-transparent items-stretch justify-start"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-12 lg:gap-16 items-center">
            <div data-scroll-item className="space-y-7">
              <div className="flex items-center gap-4">
                <h2
                  data-ink-reveal
                  className="font-marcellus text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-[#1F1A14]"
                >
                  About Me.
                </h2>
                <img
                  src="/assets/painting/ornament-papyrus.webp"
                  alt=""
                  width={478}
                  height={800}
                  aria-hidden="true"
                  className="w-8 sm:w-9 h-auto select-none"
                />
              </div>

              <div className="space-y-4">
                {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                  <div key={idx} className="overflow-hidden">
                    <motion.p
                      initial={{ y: 22, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.6,
                        delay: idx * 0.14,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="text-base sm:text-[1.0625rem] leading-[1.75] text-[#352E25]"
                    >
                      {paragraph}
                    </motion.p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Madhavan Portrait inside the Twin-Pillar Alcove Frame */}
            <div data-scroll-item className="pointer-events-auto flex justify-center lg:justify-end">
              <div className="w-full max-w-[330px] sm:max-w-[356px]">
                <TwinPillarAlcove className="w-full">
                  <img
                    src="/assets/painting/madhavan-profile.webp"
                    alt="Portrait of Madhavan Chandran framed inside a carved Egyptian limestone sanctuary arch"
                    width={1025}
                    height={1534}
                    className="block w-full aspect-[864/1112] object-cover object-top"
                  />
                </TwinPillarAlcove>
              </div>
            </div>
          </div>
        </ShapeHero>
      </div>

      {/* SECTION 4: FAQ — How I work + Laptop Scribe */}
      <section id="faq" data-scroll-group className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 border-b border-[#D9CEB8]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-12 lg:gap-16 items-start">
          {/* Sticky companion panel with Animated Laptop Scribe Loop */}
          <div data-scroll-item className="lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="flex items-center gap-3.5">
                <h2
                  data-ink-reveal
                  className="font-marcellus text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-[#1F1A14]"
                >
                  FAQ — How I work
                </h2>
                <img
                  src="/assets/painting/ornament-eye-horus.webp"
                  alt=""
                  width={648}
                  height={518}
                  aria-hidden="true"
                  className="w-11 sm:w-12 h-auto select-none"
                />
              </div>
              <p className="mt-3 text-base text-[#5C5245] max-w-md">
                Change the interface, keep the empathy. Tech shifts but values stay.
              </p>
            </div>

            <div className="hidden lg:flex relative justify-center pt-2">
              {/* Screen aura brightens cleanly when AI question is expanded (GPU opacity/scale only) */}
              <div
                data-active={isAiFaqOpen ? "true" : "false"}
                aria-hidden="true"
                className="paint-laptop-glow pointer-events-none absolute top-[24%] left-[14%] w-48 h-48 rounded-full blur-2xl z-30"
                style={{
                  background: "radial-gradient(circle, rgba(196,154,58,0.45) 0%, rgba(30,58,95,0.18) 55%, transparent 75%)",
                }}
              />

              {/* Soft radial plaster dissolve replacing column frame until new treatment is chosen */}
              <div className="relative w-full max-w-[404px] paint-scribe-mist">
                <SeamlessFrescoVideo
                  videoSrc="/assets/painting/laptop-scribe-loop.mp4"
                  posterSrc="/assets/painting/laptop-scribe-poster.webp"
                  alt="Ancient scribe wearing spectacles typing on a carved sandstone AI laptop beside a steaming mug and scrolls"
                  width={864}
                  height={1112}
                  className="relative z-10 w-full"
                  mediaClassName="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Crisp Accessible Accordions */}
          <div data-scroll-item className="space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="paint-card rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                    className="paint-focus paint-accordion-btn w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-xs font-semibold text-[#9A3F1B]">
                        0{idx + 1}
                      </span>
                      <span className="font-marcellus text-lg sm:text-xl text-[#1F1A14] leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className="paint-accordion-icon shrink-0 w-8 h-8 rounded-full border border-[#D9CEB8] bg-[#F4EFE2] inline-flex items-center justify-center text-[#1F1A14]"
                      aria-hidden="true"
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="paint-accordion-grid" data-open={isOpen ? "true" : "false"}>
                    <div className="paint-accordion-inner px-6 pb-6 space-y-4">
                      <p className="pt-1 border-t border-[#EAE2CF] text-sm sm:text-[0.98rem] leading-[1.72] text-[#453D32]">
                        {item.answer}
                      </p>

                      {item.highlightsAi && (
                        <div className="rounded-xl border border-[#D9CEB8] bg-[#EAE2CF]/55 p-4 flex items-center gap-3.5">
                          <img
                            src="/assets/painting/glyph-rosette.webp"
                            alt=""
                            width={900}
                            height={896}
                            aria-hidden="true"
                            className="w-10 h-10 shrink-0 select-none"
                          />
                          <p className="text-sm sm:text-[0.95rem] leading-relaxed text-[#1F1A14] font-medium">
                            &ldquo;Ultimately, it comes down to taking ownership and being responsible for every design
                            decision—something a tool can&apos;t do (as of now 🤐).&rdquo;
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: Centered Footer — CausticsBackground + Stone + InkBackground + Download Resume Modal */}
      <footer id="contact" data-scroll-group className="relative z-20 bg-[#F2ECE1]">
        <CausticsBackground
          title=""
          interactive
          waterColor="#EAE2CF"
          lightColor="#FFFDF8"
          className="min-h-0 bg-[#F2ECE1]"
          contentClassName="min-h-0 pt-12 pb-16 sm:pt-14 sm:pb-20 px-5 sm:px-8 items-stretch text-left"
        >
          <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] gap-12 lg:gap-16 items-center">
            {/* Left Column: Small Seamless Plinth + Left-Aligned Closing Message & CTAs */}
            <div data-scroll-item className="min-w-0 w-full flex flex-col items-center text-center lg:items-start lg:text-left">
              <SeamlessFrescoVideo
                videoSrc="/assets/monument/hero_plinth_rot_loop.mp4"
                posterSrc="/assets/monument/hero_plinth_rot_poster.webp"
                alt="Rotating ancient carved cream sandstone pedestal fractured with golden kintsugi seams"
                width={1280}
                height={720}
                maskUrl="/assets/monument/hero_plinth_mask.png"
                className="w-[260px] sm:w-[300px] lg:w-[360px] mx-auto lg:mx-0 lg:-ml-12 select-none pointer-events-none"
                mediaClassName="object-contain brightness-[1.016]"
              />

              <div className="mt-3 max-w-xl space-y-3">
                <div className="flex items-center gap-3.5">
                  <h2 className="font-marcellus text-[clamp(2rem,3.7vw,3rem)] leading-[1.08] tracking-[-0.02em] text-[#1F1A14]">
                    Thanks for dropping by!
                  </h2>
                  <img
                    src="/assets/painting/ornament-ankh.webp"
                    alt=""
                    width={460}
                    height={800}
                    aria-hidden="true"
                    className="w-7 sm:w-8 h-auto shrink-0 select-none"
                  />
                </div>
                <p className="text-sm sm:text-base text-[#5C5245] leading-relaxed lg:whitespace-nowrap">
                  Drop me a message if you are interested in having a conversation.
                </p>

                <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                  <a
                    href="https://calendly.com/madhavan7393/15-minute-google-meet"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-shadow="box"
                    className="group paint-focus paint-btn min-h-[46px] px-6 inline-flex items-center gap-2 rounded-full bg-[#9A3F1B] text-[#FBF8F0] hover:bg-[#823415] text-sm font-semibold shadow-sm whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <TextRoll>Schedule Call</TextRoll>
                  </a>

                  <button
                    type="button"
                    onClick={copyEmail}
                    data-shadow="box"
                    aria-label="Copy madhavan7393@gmail.com to clipboard"
                    className={`paint-focus paint-btn min-h-[46px] min-w-[235px] px-5 inline-flex items-center justify-center gap-2 rounded-full border text-sm font-semibold whitespace-nowrap cursor-pointer ${copiedEmail
                      ? "border-[#1E3A5F] bg-[#1E3A5F] text-[#FBF8F0]"
                      : "border-[#C8B99B] bg-[#FBF8F0] text-[#1F1A14] hover:bg-[#EAE2CF]"
                      }`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Email copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0 text-[#5C5245]" aria-hidden="true" />
                        <span>madhavan7393@gmail.com</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Black Social Brand Marks (Behance, Medium, LinkedIn) */}
              <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-[#1F1A14]">
                <a
                  href="https://www.behance.net/madhavan7393"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance"
                  className="paint-focus inline-flex items-center hover:opacity-70 transition-opacity"
                >
                  <svg viewBox="0 0 88 20" className="h-[17px] w-auto fill-current" aria-hidden="true">
                    <text x="0" y="16" fontFamily="Plus Jakarta Sans, system-ui, sans-serif" fontWeight="800" fontSize="17" letterSpacing="-0.03em">
                      Bēhance
                    </text>
                  </svg>
                </a>

                <a
                  href="https://madhavan7393.medium.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Medium"
                  className="group paint-focus inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity"
                >
                  <svg viewBox="0 0 26 16" className="h-[14px] w-auto fill-current" aria-hidden="true">
                    <circle cx="7" cy="8" r="7" />
                    <ellipse cx="18" cy="8" rx="3.4" ry="6.2" />
                    <ellipse cx="24" cy="8" rx="1.4" ry="5.4" />
                  </svg>
                  <TextRoll className="font-serif text-[16px] font-bold tracking-tight leading-none">
                    Medium
                  </TextRoll>
                </a>

                <a
                  href="https://www.linkedin.com/in/madhavan7393/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="group paint-focus inline-flex items-center gap-0.5 hover:opacity-80 transition-opacity"
                >
                  <TextRoll className="font-sans text-[16px] font-bold tracking-tight leading-none">
                    Linked
                  </TextRoll>
                  <span className="inline-flex items-center justify-center rounded-[3px] bg-[#1F1A14] text-[#F2ECE1] font-sans text-[13px] font-extrabold leading-none px-1 py-0.5">
                    in
                  </span>
                </a>
              </div>

              <div className="pt-3 space-y-1.5 text-xs sm:text-[13px] text-[#5C5245]">
                <div className="pt-3 space-y-1.5 text-xs sm:text-[13px] text-[#5C5245]">
                  <p>Designed, Debated &amp; Built with AI in Google Antigravity</p>
                </div>

                {/* Micro-Tile White Card for GitHub Contributions */}
                <div className="w-full max-w-[500px] mt-4 rounded-2xl border border-[#D9CEB8] bg-white/95 p-3 shadow-sm space-y-2 text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono-tech text-[11px] text-[#5C5245]">
                      <span className="font-semibold text-[#1F1A14]">
                        {(githubActivity.data?.reduce((a, b) => a + b, 0) ?? 0).toLocaleString()}
                      </span>{" "}
                      contributions in the last year
                    </p>
                    <div className="flex items-center gap-1 font-mono-tech text-[10px] text-[#5C5245]">
                      <span>Less</span>
                      {["#EAE2CF", "#9BE9A8", "#40C463", "#30A14E", "#216E39"].map((c) => (
                        <span
                          key={c}
                          className="w-2 h-2 rounded-[2px]"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                      <span>More</span>
                    </div>
                  </div>

                  <div
                    className="grid gap-[2px] w-full pb-0.5"
                    style={{
                      gridTemplateRows: "repeat(7, minmax(0, 1fr))",
                      gridAutoFlow: "column",
                      gridAutoColumns: "minmax(0, 1fr)",
                    }}
                    aria-label="GitHub contribution activity grid"
                  >
                    {(githubActivity.data ?? Array.from({ length: 371 }, () => 0)).map((count, idx) => {
                      const color =
                        count === 0
                          ? "#EAE2CF"
                          : count <= 2
                            ? "#9BE9A8"
                            : count <= 5
                              ? "#40C463"
                              : count <= 10
                                ? "#30A14E"
                                : "#216E39";
                      return (
                        <div
                          key={idx}
                          title={`${count} contribution${count === 1 ? "" : "s"}`}
                          className="aspect-square w-full rounded-[2px] transition-transform duration-150 hover:scale-125"
                          style={{ backgroundColor: color }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Bigger Interactive ReceiptPrinter aligned to bottom of GitHub widget */}
            <div data-scroll-item className="flex justify-center lg:justify-end lg:self-end">
              <ReceiptPrinter
                merchant="Resume"
                previewImage="/assets/painting/madhavan-resume-preview.png"
                previewAlt="Madhavan Chandran Resume"
                printLabel="Print Resume"
                tornLabel="Print Resume Again"
                printSpeed={1}
                onTear={handleResumeTear}
                className="w-[330px] sm:w-[370px] h-[35rem]"
              />
            </div>
          </div>
        </CausticsBackground>
      </footer>

      <style jsx global>{`
        @keyframes assetScarabHover {
          0%, 100% { transform: translateY(0px) scaleX(1); }
          50% { transform: translateY(-7px) scaleX(1.04); }
        }
        @keyframes assetLotusBloom {
          0%, 100% { transform: rotate(-3deg) scale(1); }
          50% { transform: rotate(3deg) scale(1.06); }
        }
        @keyframes assetScribePeek {
          0%, 100% { transform: translateY(0px) rotate(-1.5deg); }
          50% { transform: translateY(-5px) rotate(1.5deg); }
        }
        @keyframes assetNileDrift {
          0% { transform: translate(0px, 0px); }
          25% { transform: translate(5px, -3px); }
          50% { transform: translate(0px, -5px); }
          75% { transform: translate(-5px, -2px); }
          100% { transform: translate(0px, 0px); }
        }
        @keyframes assetPapyrusBend {
          0%, 100% { transform: rotate(-4deg) skewX(-2deg); }
          50% { transform: rotate(4deg) skewX(2deg); }
        }
        @keyframes assetAmphoraBob {
          0%, 100% { transform: translateY(0px) rotate(-2deg); }
          50% { transform: translateY(-6px) rotate(2deg); }
        }
        @keyframes assetEyeShimmer {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 2px 4px rgba(154,63,27,0.12)); }
          50% { transform: scale(1.07); filter: drop-shadow(0 6px 14px rgba(212,163,64,0.42)); }
        }
        @keyframes assetRosetteSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes assetAnkhPulse {
          0%, 100% { transform: translateY(0px) scale(1); filter: drop-shadow(0 2px 4px rgba(154,63,27,0.1)); }
          50% { transform: translateY(-5px) scale(1.05); filter: drop-shadow(0 5px 10px rgba(154,63,27,0.28)); }
        }

        img[src*="/assets/painting/glyph-scarab"] {
          animation: assetScarabHover 4.2s ease-in-out infinite;
          will-change: transform;
        }
        img[src*="/assets/painting/ornament-lotus-bouquet"] {
          animation: assetLotusBloom 4.8s ease-in-out infinite;
          transform-origin: center bottom;
          will-change: transform;
        }
        img[src*="/assets/painting/peeking-scribe"] {
          animation: assetScribePeek 3.8s ease-in-out infinite;
          transform-origin: center bottom;
          will-change: transform;
        }
        img[src*="/assets/painting/glyph-nile-wave"] {
          animation: assetNileDrift 6.5s ease-in-out infinite;
          will-change: transform;
        }
        img[src*="/assets/painting/ornament-papyrus"] {
          animation: assetPapyrusBend 5.2s ease-in-out infinite;
          transform-origin: center bottom;
          will-change: transform;
        }
        img[src*="/assets/painting/ornament-amphora"] {
          animation: assetAmphoraBob 4.5s ease-in-out infinite;
          will-change: transform;
        }
        img[src*="/assets/painting/ornament-eye-horus"] {
          animation: assetEyeShimmer 4s ease-in-out infinite;
          will-change: transform, filter;
        }
        img[src*="/assets/painting/glyph-rosette"] {
          animation: assetRosetteSpin 18s linear infinite;
          will-change: transform;
        }
        img[src*="/assets/painting/ornament-ankh"] {
          animation: assetAnkhPulse 3.6s ease-in-out infinite;
          will-change: transform, filter;
        }
        @keyframes heroSunburstSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes heroDustRise {
          0% { transform: translate3d(0px, 0px, 0) scale(0.8); opacity: 0; }
          20% { opacity: 0.75; }
          50% { transform: translate3d(10px, -65px, 0) scale(1.1); opacity: 0.55; }
          80% { opacity: 0.25; }
          100% { transform: translate3d(-8px, -135px, 0) scale(0.75); opacity: 0; }
        }
        .hero-sunburst-rays {
          animation: heroSunburstSpin 48s linear infinite;
          will-change: transform;
        }
        .hero-dust-mote {
          animation-name: heroDustRise;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          will-change: transform, opacity;
        }
      `}</style>
    </div>
  );
}
