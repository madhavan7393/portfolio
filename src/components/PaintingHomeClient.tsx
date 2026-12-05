"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Calendar, Check, Copy, Plus } from "lucide-react";
import "@/app/painting/painting.css";

interface WorkProject {
  id: string;
  num: string;
  year: string;
  category: string;
  title: string;
  subtitle: string;
  impactBadge: string;
  ticker: string;
  href: string;
  image: string;
  imageAlt: string;
  isContain?: boolean;
}

const MADHAVAN_PROJECTS: WorkProject[] = [
  {
    id: "agriculture",
    num: "01",
    year: "2025",
    category: "Digital Transformation · Government",
    title: "Empowering TN Government through Digital Solutions",
    subtitle:
      "Redesigning TNAU's agriculture marketplace from a manual single-vendor system to an automated multi-vendor platform—reducing order cancellations and driving Year-on-Year revenue growth.",
    impactBadge: "Multi-Vendor State AgriCommerce",
    ticker:
      "Digital Transformation · 2025 · Government · Land Acquisition · Stakeholder Mapping · Field Research · User Interviews · B2B · Service Design · Ownership · ",
    href: "/work/tnau-agricart",
    image: "/assets/work/tnau.png",
    imageAlt: "TNAU AgriCart multi-vendor branch order management interface",
  },
  {
    id: "skilllync",
    num: "02",
    year: "2022",
    category: "Ed-Tech Redesign · LMS",
    title: "Improving Student Experience with Ed-tech Platform",
    subtitle:
      "Revamping Skill-Lync's post-sales student experience—from NPS analysis and qualitative research to redesigning mentoring sessions and the LMS interface.",
    impactBadge: "NPS & O3 Mentoring Overhaul",
    ticker:
      "Ed-Tech Redesign · 2022 · Student Journey · LMS · Usability Testing · Heuristic Evaluation · Data-Driven · Course Experience · Retention · ",
    href: "/work/skill-lync",
    image: "/assets/work/skilllync.png",
    imageAlt: "Skill-Lync LMS student dashboard usability audit and redesign",
  },
  {
    id: "v2web",
    num: "03",
    year: "2020",
    category: "Legacy Modernization · SaaS",
    title: "QueueBuster Web Application Redesign",
    subtitle:
      "A complete redesign of the QueueBuster POS web app—solving speed, navigation, and usability issues across 11 modules with 100s of wireframes and a full design system.",
    impactBadge: "11 Modules · Full Design System",
    ticker:
      "Legacy Modernization · 2020 · SaaS · Dashboard · Web App · Information Architecture · Design System · Workflow Optimization · B2B · ",
    href: "/work/queuebuster",
    image: "/assets/work/v2.png",
    imageAlt: "QueueBuster web application reactive dashboard mockup on laptop",
  },
  {
    id: "qbapp",
    num: "04",
    year: "2019",
    category: "POS Application · Retail",
    title: "Improving QueueBuster Android Application",
    subtitle:
      "Redesigning the POS Android app to reduce support calls—tackling feature visibility, cart customization, product information, and complex create-product flows.",
    impactBadge: "30,000+ Merchants Scaled",
    ticker:
      "POS Application · 2019 · Retail · Mobile · Tablet · Billing · Inventory · Android · Offline-First · Ownership · ",
    href: "/work/qbapp",
    image: "/assets/work/qbapp.png",
    imageAlt: "QueueBuster Android POS tablet application billing interface",
  },
  {
    id: "estore",
    num: "05",
    year: "2021",
    category: "E-Commerce Platform · Storefront",
    title: "Khata & eStore: Universal Commerce",
    subtitle:
      "Designing a storefront builder and digital Khata credit ledger for QueueBuster's Android POS app, replacing traditional notebooks for Kirana, Retail, Services, and Hospitality.",
    impactBadge: "Omnichannel POS + Khata",
    ticker:
      "E-Commerce Platform · 2021 · Storefront Builder · Catalog · Payments · Order Management · Responsive · Multi-Vendor · B2B · Ownership · ",
    href: "/work/estore",
    image: "/assets/work/estore.png",
    imageAlt: "QueueBuster eStore multi-vertical commerce architecture diagram",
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
        className={`paint-video-fade block w-full h-full object-contain ${
          ready && !reduceMotion ? "opacity-0" : "opacity-100"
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
          className={`paint-video-fade absolute inset-0 pointer-events-none w-full h-full ${mediaClassName} ${
            ready ? "opacity-100" : "opacity-0"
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

export function PaintingHomeClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroArtRef = useRef<HTMLDivElement>(null);
  const peekTrackRef = useRef<HTMLDivElement>(null);
  const stoneWrapRef = useRef<HTMLDivElement>(null);
  const glyphGroupRef = useRef<HTMLDivElement>(null);
  const sanctuaryStageRef = useRef<HTMLDivElement>(null);

  const [awakening, setAwakening] = useState(false);
  const [sanctuaryRevealed, setSanctuaryRevealed] = useState(false);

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
    setAwakening(true);
    setSanctuaryRevealed(true);
  }, []);

  const triggerAwakening = useCallback(() => {
    if (awakeningStartedRef.current || sanctuaryRevealedRef.current) return;
    awakeningStartedRef.current = true;
    setAwakening(true);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      completeSanctuaryInstant();
      return;
    }

    const glyphLines = glyphGroupRef.current?.querySelectorAll<HTMLElement>("[data-glyph-line]");
    const glyphChars = glyphGroupRef.current?.querySelectorAll<HTMLElement>("[data-glyph-char]");
    const stoneEl = stoneWrapRef.current;
    const portalEl = sanctuaryStageRef.current;
    const artEl = heroArtRef.current;

    const tl = gsap.timeline();

    // Rosetta Decipher: tactile stone sink + sequential terracotta glow -> English Hero H1
    if (stoneEl) {
      tl.to(stoneEl, { scale: 0.94, y: 6, duration: 0.22, ease: "power2.out" }, 0)
        .to(stoneEl, { y: 68, scale: 0.84, opacity: 0, duration: 0.9, ease: "power3.out" }, 0.22);
    }
    if (glyphChars?.length) {
      tl.to(
        glyphChars,
        { color: "#9A3F1B", y: -8, scale: 1.18, duration: 0.35, stagger: 0.08, ease: "power2.out" },
        0.08
      ).to(
        glyphChars,
        { y: 36, scale: 0.9, opacity: 0, duration: 0.65, stagger: 0.06, ease: "power3.out" },
        0.75
      );
    }
    if (glyphLines?.length) {
      tl.to(
        [glyphLines[0], glyphLines[2]].filter(Boolean),
        { y: 24, opacity: 0, duration: 0.65, stagger: 0.12, ease: "power2.out" },
        0.35
      );
    }

    tl.add(() => {
      sanctuaryRevealedRef.current = true;
      setSanctuaryRevealed(true);
    }, 0.95);

    if (portalEl) {
      tl.fromTo(portalEl, { opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1, duration: 1.1, ease: "power3.out" }, 0.95);
    }
    if (artEl) {
      tl.fromTo(artEl, { scale: 1.08 }, { scale: 1.03, duration: 0.72, ease: "power3.out" }, 0.36);
    }
  }, [completeSanctuaryInstant]);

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

          if (heroArtRef.current) {
            gsap.set(heroArtRef.current, { x: curX, y: curY });
          }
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
      className={`painting-shell font-jakarta selection:bg-[#9A3F1B]/15 selection:text-[#1F1A14] ${
        sanctuaryRevealed ? "" : "h-[100dvh] overflow-hidden"
      }`}
    >
      {/* Fixed Hieroglyph Navigation Bar — appears cleanly once the sandstone plinth explodes into the Sanctuary */}
      <header
        aria-hidden={!sanctuaryRevealed}
        className={`paint-stage-reveal fixed top-4 left-0 right-0 z-50 px-3 sm:px-6 ${
          sanctuaryRevealed
            ? "opacity-100 translate-y-0 pointer-events-none"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`max-w-4xl mx-auto flex items-center justify-between gap-2 px-3 sm:px-5 py-2 rounded-full border border-[#D9CEB8] bg-[#FBF8F0]/92 backdrop-blur-md shadow-[0_12px_32px_-18px_rgba(31,26,20,0.22)] ${
            sanctuaryRevealed ? "pointer-events-auto" : "pointer-events-none"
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
                className="paint-focus paint-nav-link min-h-[44px] px-2 sm:px-3 inline-flex items-center gap-1.5 rounded-full text-[11px] sm:text-sm font-medium text-[#5C5245] hover:text-[#1F1A14] hover:bg-[#EAE2CF]/60 whitespace-nowrap"
              >
                <span className="hidden md:inline font-hieroglyph text-sm text-[#9A3F1B]" aria-hidden="true">
                  {item.glyph}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <a
            href="https://calendly.com/madhavan7393/15-minute-google-meet"
            target="_blank"
            rel="noopener noreferrer"
            className="paint-focus paint-btn shrink-0 min-h-[44px] px-3 sm:px-4 inline-flex items-center gap-1.5 rounded-full bg-[#9A3F1B] text-[#FBF8F0] hover:bg-[#823415] text-xs font-semibold whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Schedule Call</span>
          </a>
        </nav>
      </header>

      {/* SECTION 1: Rotating Sandstone Plinth & Hieroglyphics -> Playful Sanctuary Iris Reveal */}
      <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
        {/* STAGE 1 CURTAIN: Rotating Stone Plinth + Hieroglyphics directly on seamless #F2ECE1 */}
        <div
          onClick={triggerAwakening}
          role="button"
          tabIndex={sanctuaryRevealed ? -1 : 0}
          aria-hidden={sanctuaryRevealed}
          onKeyDown={(e) => {
            if (!sanctuaryRevealed && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              triggerAwakening();
            }
          }}
          aria-label="Click the stone to enter the sanctuary"
          className={`group paint-stage-reveal absolute inset-0 z-20 flex flex-col items-center justify-center overflow-hidden bg-[#F2ECE1] select-none ${
            sanctuaryRevealed
              ? "opacity-0 pointer-events-none"
              : "opacity-100 cursor-pointer pointer-events-auto"
          }`}
        >
          {/* Hieroglyphic Identity (top center, playful staggered scatter on trigger) */}
          <div ref={glyphGroupRef} className="relative z-20 px-4 text-center space-y-2.5 sm:space-y-3 mb-2 sm:mb-4">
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
          </div>

          {/* Center Floating Stone Plinth */}
          <div className="relative flex items-center justify-center pointer-events-none">
            <div
              ref={stoneWrapRef}
              className="will-change-transform transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
            >
              <SeamlessFrescoVideo
                videoSrc="/assets/monument/hero_plinth_rot_loop.mp4"
                posterSrc="/assets/monument/hero_plinth_rot_poster.webp"
                alt="Rotating ancient carved cream sandstone pedestal fractured with golden kintsugi seams"
                width={1280}
                height={720}
                maskUrl="/assets/monument/hero_plinth_mask.png"
                className="w-[330px] sm:w-[480px] md:w-[540px] mx-auto select-none pointer-events-none"
                mediaClassName="object-contain brightness-[1.016]"
              />
            </div>
          </div>

          <span
            className={`paint-video-fade mt-4 font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#6B5F50] transition-transform duration-200 group-hover:translate-y-0.5 ${
              awakening ? "opacity-0" : "opacity-85"
            }`}
          >
            Click the stone
          </span>
        </div>

        {/* STAGE 2: Symmetrical Temple Pillars + Centered Editorial Hero */}
        <div
          ref={sanctuaryStageRef}
          onMouseMove={(e) => {
            if (!heroArtRef.current || window.innerWidth < 900) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            heroArtRef.current.style.transform = `scale(1.03) translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0)`;
          }}
          onMouseLeave={() => {
            if (heroArtRef.current) {
              heroArtRef.current.style.transform = "scale(1.03) translate3d(0px, 0px, 0)";
            }
          }}
          aria-hidden={!sanctuaryRevealed}
          className={`relative z-30 w-full min-h-[100dvh] pt-28 pb-14 md:pt-36 md:pb-12 flex items-center bg-[#F2ECE1] will-change-[clip-path,opacity] ${
            sanctuaryRevealed
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Desktop Symmetrical Sanctuary Mural (>= 900px: Columns framing left & right, sunlit center opening) */}
          <div
            data-hero-beat="art"
            className="hidden min-[900px]:block absolute inset-0 pointer-events-none select-none overflow-hidden"
            aria-hidden="true"
          >
            <div
              ref={heroArtRef}
              className="w-full h-full scale-[1.03] origin-center will-change-transform relative transition-transform duration-500 ease-out"
            >
              <img
                src="/assets/painting/hero-fresco.webp"
                alt=""
                width={2752}
                height={1536}
                className="w-full h-full object-cover object-center"
              />
              {/* Ambient warm glow pulsing gently over top-center Aten disk */}
              <div
                className="paint-sun-aura pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(226,184,87,0.3) 0%, rgba(196,154,58,0.12) 48%, transparent 72%)",
                }}
              />
            </div>
            {/* Soft bottom plaster horizon melt into #F2ECE1 */}
            <div
              className="absolute inset-x-0 bottom-0 h-28"
              style={{
                background: "linear-gradient(180deg, rgba(242,236,225,0) 0%, rgba(242,236,225,0.96) 100%)",
              }}
            />
          </div>

          {/* Living Fresco Atmosphere: Top-Center Sunburst Rays + Drifting Gold Dust Motes */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
            <div className="absolute -top-[450px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] opacity-35">
              <div
                className="hero-sunburst-rays w-full h-full"
                style={{
                  background:
                    "repeating-conic-gradient(from 0deg, rgba(226,184,87,0.18) 0deg 6deg, transparent 6deg 18deg)",
                  maskImage: "radial-gradient(circle at center, rgba(0,0,0,0.85) 0%, transparent 62%)",
                  WebkitMaskImage: "radial-gradient(circle at center, rgba(0,0,0,0.85) 0%, transparent 62%)",
                }}
              />
            </div>
            {[
              { left: "34%", top: "78%", size: 3, dur: "8.5s", delay: "0s" },
              { left: "41%", top: "84%", size: 4, dur: "10.2s", delay: "1.4s" },
              { left: "48%", top: "72%", size: 2.5, dur: "7.8s", delay: "0.7s" },
              { left: "53%", top: "86%", size: 3.5, dur: "9.4s", delay: "2.1s" },
              { left: "59%", top: "75%", size: 3, dur: "8.8s", delay: "0.3s" },
              { left: "64%", top: "82%", size: 4, dur: "11s", delay: "1.9s" },
              { left: "38%", top: "64%", size: 2.5, dur: "9.1s", delay: "3.2s" },
              { left: "46%", top: "58%", size: 3, dur: "7.5s", delay: "2.6s" },
              { left: "56%", top: "62%", size: 3.5, dur: "10.5s", delay: "0.9s" },
              { left: "62%", top: "55%", size: 2.5, dur: "8.2s", delay: "3.8s" },
              { left: "44%", top: "90%", size: 3, dur: "9.8s", delay: "1.1s" },
              { left: "52%", top: "48%", size: 2.5, dur: "7.9s", delay: "4.1s" },
            ].map((mote, i) => (
              <span
                key={i}
                className="hero-dust-mote absolute rounded-full bg-[#D4A340]"
                style={{
                  left: mote.left,
                  top: mote.top,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  boxShadow: "0 0 8px rgba(212,163,64,0.65)",
                  animationDuration: mote.dur,
                  animationDelay: mote.delay,
                }}
              />
            ))}
          </div>

          {/* Tablet Symmetrical Sanctuary Mural (768px - 899px) */}
          <div
            data-hero-beat="art"
            className="hidden md:block min-[900px]:hidden absolute inset-0 pointer-events-none select-none overflow-hidden"
            aria-hidden="true"
          >
            <img
              src="/assets/painting/hero-fresco-tablet.webp"
              alt=""
              width={1792}
              height={2400}
              className="w-full h-full object-cover object-center opacity-25"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-28"
              style={{
                background: "linear-gradient(180deg, rgba(242,236,225,0) 0%, rgba(242,236,225,0.96) 100%)",
              }}
            />
          </div>

          {/* Living Fresco Atmosphere: Top-Center Sunburst Rays + Drifting Gold Dust Motes */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
            <div className="absolute -top-[450px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] opacity-35">
              <div
                className="hero-sunburst-rays w-full h-full"
                style={{
                  background:
                    "repeating-conic-gradient(from 0deg, rgba(226,184,87,0.18) 0deg 6deg, transparent 6deg 18deg)",
                  maskImage: "radial-gradient(circle at center, rgba(0,0,0,0.85) 0%, transparent 62%)",
                  WebkitMaskImage: "radial-gradient(circle at center, rgba(0,0,0,0.85) 0%, transparent 62%)",
                }}
              />
            </div>
            {[
              { left: "34%", top: "78%", size: 3, dur: "8.5s", delay: "0s" },
              { left: "41%", top: "84%", size: 4, dur: "10.2s", delay: "1.4s" },
              { left: "48%", top: "72%", size: 2.5, dur: "7.8s", delay: "0.7s" },
              { left: "53%", top: "86%", size: 3.5, dur: "9.4s", delay: "2.1s" },
              { left: "59%", top: "75%", size: 3, dur: "8.8s", delay: "0.3s" },
              { left: "64%", top: "82%", size: 4, dur: "11s", delay: "1.9s" },
              { left: "38%", top: "64%", size: 2.5, dur: "9.1s", delay: "3.2s" },
              { left: "46%", top: "58%", size: 3, dur: "7.5s", delay: "2.6s" },
              { left: "56%", top: "62%", size: 3.5, dur: "10.5s", delay: "0.9s" },
              { left: "62%", top: "55%", size: 2.5, dur: "8.2s", delay: "3.8s" },
              { left: "44%", top: "90%", size: 3, dur: "9.8s", delay: "1.1s" },
              { left: "52%", top: "48%", size: 2.5, dur: "7.9s", delay: "4.1s" },
            ].map((mote, i) => (
              <span
                key={i}
                className="hero-dust-mote absolute rounded-full bg-[#D4A340]"
                style={{
                  left: mote.left,
                  top: mote.top,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  boxShadow: "0 0 8px rgba(212,163,64,0.65)",
                  animationDuration: mote.dur,
                  animationDelay: mote.delay,
                }}
              />
            ))}
          </div>

          {/* Mobile Symmetrical Sanctuary Mural Background (< 768px) */}
          <div
            data-hero-beat="art"
            className="md:hidden absolute inset-0 pointer-events-none select-none overflow-hidden"
            aria-hidden="true"
          >
            <img
              src="/assets/painting/hero-fresco-mobile.webp"
              alt=""
              width={1536}
              height={2752}
              className="w-full h-full object-cover object-center opacity-25"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-28"
              style={{
                background: "linear-gradient(180deg, rgba(242,236,225,0) 0%, rgba(242,236,225,0.96) 100%)",
              }}
            />
          </div>

          {/* Living Fresco Atmosphere: Top-Center Sunburst Rays + Drifting Gold Dust Motes */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
            <div className="absolute -top-[450px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] opacity-35">
              <div
                className="hero-sunburst-rays w-full h-full"
                style={{
                  background:
                    "repeating-conic-gradient(from 0deg, rgba(226,184,87,0.18) 0deg 6deg, transparent 6deg 18deg)",
                  maskImage: "radial-gradient(circle at center, rgba(0,0,0,0.85) 0%, transparent 62%)",
                  WebkitMaskImage: "radial-gradient(circle at center, rgba(0,0,0,0.85) 0%, transparent 62%)",
                }}
              />
            </div>
            {[
              { left: "34%", top: "78%", size: 3, dur: "8.5s", delay: "0s" },
              { left: "41%", top: "84%", size: 4, dur: "10.2s", delay: "1.4s" },
              { left: "48%", top: "72%", size: 2.5, dur: "7.8s", delay: "0.7s" },
              { left: "53%", top: "86%", size: 3.5, dur: "9.4s", delay: "2.1s" },
              { left: "59%", top: "75%", size: 3, dur: "8.8s", delay: "0.3s" },
              { left: "64%", top: "82%", size: 4, dur: "11s", delay: "1.9s" },
              { left: "38%", top: "64%", size: 2.5, dur: "9.1s", delay: "3.2s" },
              { left: "46%", top: "58%", size: 3, dur: "7.5s", delay: "2.6s" },
              { left: "56%", top: "62%", size: 3.5, dur: "10.5s", delay: "0.9s" },
              { left: "62%", top: "55%", size: 2.5, dur: "8.2s", delay: "3.8s" },
              { left: "44%", top: "90%", size: 3, dur: "9.8s", delay: "1.1s" },
              { left: "52%", top: "48%", size: 2.5, dur: "7.9s", delay: "4.1s" },
            ].map((mote, i) => (
              <span
                key={i}
                className="hero-dust-mote absolute rounded-full bg-[#D4A340]"
                style={{
                  left: mote.left,
                  top: mote.top,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  boxShadow: "0 0 8px rgba(212,163,64,0.65)",
                  animationDuration: mote.dur,
                  animationDelay: mote.delay,
                }}
              />
            ))}
          </div>

          <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-xl lg:max-w-[630px] mx-auto text-center space-y-6">
              <div data-hero-beat="headline">
                <h1 className="font-marcellus text-[clamp(2.6rem,5.2vw,4.35rem)] leading-[1.09] tracking-[-0.025em] text-[#1F1A14] text-balance">
                  I&apos;m Madhavan, a data-driven product designer{" "}
                  <span data-hero-beat="headline-accent" className="inline-block text-[#9A3F1B]">
                    crafting experiences.
                  </span>
                </h1>
              </div>

              <div data-hero-beat="cta">
                <p className="text-base sm:text-[1.15rem] leading-[1.65] text-[#453D32] max-w-[54ch] mx-auto">
                  7 years of shipping products across Therapy Management, E-Learning, POS, AI Products and government—bridging
                  business strategy with user-centric research to drive impactful solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Ornament Crest: Winged Scarab with flanking half-lines separating Hero & Work */}
      <div className="relative bg-[#F2ECE1] pt-10 pb-2 px-5 sm:px-8 flex items-center justify-center select-none" aria-hidden="true">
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

      {/* SECTION 2: Work + Signature Peeking Scribe Mascot */}
      <section id="work" data-scroll-group className="py-16 sm:py-24 px-5 sm:px-8">
        <div
          className="max-w-6xl mx-auto paint-work-stage"
          data-peek={peekActive ? "active" : "idle"}
        >
          <div data-scroll-item className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-18">
            <div className="flex items-end gap-4">
              <h2
                data-ink-reveal
                className="font-marcellus text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-[#1F1A14]"
              >
                Work.
              </h2>
              <img
                src="/assets/painting/ornament-lotus-bouquet.webp"
                alt=""
                width={652}
                height={800}
                aria-hidden="true"
                className="w-9 sm:w-10 h-auto -mb-1 select-none"
              />
            </div>

            <p className="text-sm sm:text-base text-[#5C5245] max-w-md">
              Five shipped engagements across state agricultural infrastructure, EdTech retention, and large-scale POS commerce systems.
            </p>
          </div>

          {/* Featured Card 01 with Peeking Scribe perched directly on top-right card rim */}
          {(() => {
            const featured = MADHAVAN_PROJECTS[0];
            return (
              <div data-scroll-item className="relative pt-14 sm:pt-20 mb-8">
                {/* Peeking Scribe Mascot breaking the grid upward (cursor-tracked lean + wand aura) */}
                <div
                  className="paint-peek pointer-events-none select-none absolute -top-2 sm:-top-4 right-5 sm:right-12 z-20 w-[165px] sm:w-[235px]"
                  aria-hidden="true"
                >
                  <div ref={peekTrackRef} className="relative will-change-transform">
                    <div
                      className="paint-stylus-aura pointer-events-none absolute top-[14%] left-[4%] w-16 h-16 rounded-full blur-md"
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

                <Link
                  href={featured.href}
                  onMouseEnter={() => setPeekActive(true)}
                  onMouseLeave={() => setPeekActive(false)}
                  onFocus={() => setPeekActive(true)}
                  onBlur={() => setPeekActive(false)}
                  className="paint-focus paint-card group block rounded-3xl overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] gap-7 p-6 sm:p-8 items-center">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EAE2CF] text-[#1F1A14]">
                          {featured.num} · {featured.year}
                        </span>
                        <span className="text-xs font-semibold text-[#9A3F1B] uppercase tracking-wider">
                          {featured.category}
                        </span>
                      </div>

                      <h3 className="font-marcellus text-2xl sm:text-3xl leading-[1.2] text-[#1F1A14]">
                        {featured.title}
                      </h3>

                      <p className="text-sm sm:text-base leading-relaxed text-[#5C5245]">
                        {featured.subtitle}
                      </p>

                      <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#E6DEC9]">
                        <span className="text-xs font-semibold text-[#1E3A5F]">{featured.impactBadge}</span>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F1A14] whitespace-nowrap">
                          <span>Read Case Study</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-[#D9CEB8] bg-[#F4EFE2] aspect-[16/10]">
                      <img
                        src={featured.image}
                        alt={featured.imageAlt}
                        width={1200}
                        height={750}
                        className="paint-work-thumb w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            );
          })()}

          {/* Remaining 4 Projects in 2x2 Balanced Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
            {MADHAVAN_PROJECTS.slice(1).map((project) => (
              <Link
                key={project.id}
                href={project.href}
                data-scroll-item
                onMouseEnter={() => setPeekActive(true)}
                onMouseLeave={() => setPeekActive(false)}
                onFocus={() => setPeekActive(true)}
                onBlur={() => setPeekActive(false)}
                className="paint-focus paint-card group flex flex-col justify-between rounded-3xl overflow-hidden"
              >
                <div className="p-6 sm:p-8 flex flex-col gap-5 flex-1">
                  <div className="rounded-2xl overflow-hidden border border-[#E2D9C5] bg-[#F8FAFC] aspect-[16/10] flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={840}
                      height={560}
                      className={`paint-work-thumb w-full h-full ${project.isContain ? "object-contain p-2 bg-[#F8FAFC]" : "object-cover object-center"}`}
                    />
                  </div>

                  <div className="space-y-3 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-full bg-[#EAE2CF] text-[#1F1A14]">
                        {project.num} · {project.year}
                      </span>
                      <span className="text-xs font-medium text-[#9A3F1B]">{project.impactBadge}</span>
                    </div>

                    <h3 className="font-marcellus text-xl sm:text-2xl leading-[1.22] text-[#1F1A14]">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#5C5245]">{project.subtitle}</p>
                  </div>

                  <div className="pt-3 border-t border-[#E6DEC9] flex items-center justify-between text-sm font-semibold text-[#1E3A5F]">
                    <span>{project.category}</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <span>Open</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Nile Water Zigzag Divider separating Work & About */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex items-center gap-4 select-none" aria-hidden="true">
        <div className="h-px flex-1 bg-[#D9CEB8]" />
        <img
          src="/assets/painting/glyph-nile-wave.webp"
          alt=""
          width={879}
          height={154}
          className="w-56 sm:w-72 h-auto opacity-85"
        />
        <div className="h-px flex-1 bg-[#D9CEB8]" />
      </div>

      {/* SECTION 3: About Me + Skills & Egyptian Builder Mascot */}
      <section id="about" data-scroll-group className="py-20 sm:py-28 px-5 sm:px-8 border-b border-[#D9CEB8]">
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

            <div className="space-y-4 text-base sm:text-[1.0625rem] leading-[1.7] text-[#352E25]">
              <p>
                I’m a designer who’s genuinely fascinated by human psychology and the puzzle of building complex
                systems. I’m not one to just &apos;move pixels&apos;—I’d much rather dig into the research to make
                sure we’re tackling the right problems from the start. Whether I’m untangling a complex legacy workflow
                or architecting something brand new in the AI space, I love teaming up with engineers and PMs to turn
                a messy shared vision into a polished, user-tested reality that actually works for people.
              </p>
              <p>
                For 7 years, I have developed a diverse portfolio of digital products, from Therapy Management, E-learning,
                point of sale solutions to specialized projects in land acquisition, AI, and government services.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <h3 className="font-marcellus text-lg text-[#1F1A14]">Skills.</h3>
                <img
                  src="/assets/painting/ornament-amphora.webp"
                  alt=""
                  width={660}
                  height={546}
                  aria-hidden="true"
                  className="w-10 h-auto select-none"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full border border-[#D9CEB8] bg-[#FBF8F0] text-xs sm:text-sm font-medium text-[#1E3A5F]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Animated Builder Loop holding Giant Cubit Ruler & Mechanic Wrench */}
          <div data-scroll-item className="paint-builder-stage relative flex flex-col items-center justify-center">
            <SeamlessFrescoVideo
              videoSrc="/assets/painting/builder-loop.mp4"
              posterSrc="/assets/painting/builder-fresco.webp"
              alt="Egyptian builder inspecting a carved wireframe tablet while adjusting his measuring rod and wrench"
              width={892}
              height={1316}
              feathered
              className="w-full max-w-[390px]"
              mediaClassName="object-contain brightness-[1.01]"
            />
          </div>
        </div>
      </section>

      {/* SECTION 4: FAQ — How I work + Laptop Scribe */}
      <section id="faq" data-scroll-group className="py-24 sm:py-32 px-5 sm:px-8 border-b border-[#D9CEB8]">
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

            <div className="relative flex justify-center pt-2">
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

      {/* SECTION 5: Split Footer — Left Plinth & CTA + Right Portrait in Twin-Pillar Sanctuary Frame */}
      <footer id="contact" data-scroll-group className="pt-16 pb-28 sm:pt-20 sm:pb-36 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-12 lg:gap-16 items-center">
          {/* Left Column: Small Seamless Plinth + Left-Aligned Closing Message & CTAs */}
          <div data-scroll-item className="flex flex-col items-start text-left">
            <SeamlessFrescoVideo
              videoSrc="/assets/monument/hero_plinth_rot_loop.mp4"
              posterSrc="/assets/monument/hero_plinth_rot_poster.webp"
              alt="Rotating ancient carved cream sandstone pedestal fractured with golden kintsugi seams"
              width={1280}
              height={720}
              maskUrl="/assets/monument/hero_plinth_mask.png"
              className="w-[260px] sm:w-[320px] -ml-4 sm:-ml-6 select-none pointer-events-none"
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
              <p className="text-sm sm:text-base text-[#5C5245] leading-relaxed max-w-md">
                Drop me a message if you are interested in having a conversation.
              </p>

              <div className="pt-3 flex flex-wrap items-center justify-start gap-3.5">
                <a
                  href="https://calendly.com/madhavan7393/15-minute-google-meet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="paint-focus paint-btn min-h-[46px] px-6 inline-flex items-center gap-2 rounded-full bg-[#9A3F1B] text-[#FBF8F0] hover:bg-[#823415] text-sm font-semibold shadow-sm whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Schedule Call</span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy madhavan7393@gmail.com to clipboard"
                  className={`paint-focus paint-btn min-h-[46px] min-w-[235px] px-5 inline-flex items-center justify-center gap-2 rounded-full border text-sm font-semibold whitespace-nowrap cursor-pointer ${
                    copiedEmail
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

              {/* Black Social Brand Marks (Behance, Medium, LinkedIn) */}
              <div className="pt-5 flex flex-wrap items-center gap-6 text-[#1F1A14]">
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
                  className="paint-focus inline-flex items-center gap-1.5 hover:opacity-70 transition-opacity"
                >
                  <svg viewBox="0 0 26 16" className="h-[14px] w-auto fill-current" aria-hidden="true">
                    <circle cx="7" cy="8" r="7" />
                    <ellipse cx="18" cy="8" rx="3.4" ry="6.2" />
                    <ellipse cx="24" cy="8" rx="1.4" ry="5.4" />
                  </svg>
                  <span className="font-serif text-[16px] font-bold tracking-tight leading-none">Medium</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/madhavan7393/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="paint-focus inline-flex items-center gap-0.5 hover:opacity-70 transition-opacity"
                >
                  <span className="font-sans text-[16px] font-bold tracking-tight leading-none">Linked</span>
                  <span className="inline-flex items-center justify-center rounded-[3px] bg-[#1F1A14] text-[#F2ECE1] font-sans text-[13px] font-extrabold leading-none px-1 py-0.5">
                    in
                  </span>
                </a>
              </div>

              <div className="pt-3 space-y-1.5 text-xs sm:text-[13px] text-[#5C5245]">
                <p>Designed, Debated &amp; Built with AI in Google Antigravity</p>
                <p>
                  <a
                    href="https://test.madhvan.site"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-[#1F1A14] transition"
                  >
                    Old Portfolio
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Madhavan Portrait inside the same Twin-Pillar Alcove Frame */}
          <div data-scroll-item className="flex justify-center md:justify-end">
            <TwinPillarAlcove className="w-full max-w-[330px] sm:max-w-[356px]">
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
