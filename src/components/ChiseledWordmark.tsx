import React from "react";

interface ChiseledWordmarkProps {
  tone?: "dark-ink" | "light-gold";
  className?: string;
}

/**
 * Custom hand-crafted chiseled epigraphic vector wordmark ("WORLD OF MADHAVAN")
 * modeled on ancient Tamil/Egyptian carved inscription geometry:
 * faceted diamond 'O's, crossed twin-blade 'W', flared split-chisel serifs,
 * and spiked crossbars. Infinitely crisp during scroll-zoom transitions.
 */
export function ChiseledWordmark({
  tone = "dark-ink",
  className = "",
}: ChiseledWordmarkProps) {
  const primaryFill = tone === "dark-ink" ? "#1A1815" : "#F3ECE0";
  const accentFill = tone === "dark-ink" ? "#9C6D1E" : "#D4A44A";
  const hairlineStroke = tone === "dark-ink" ? "rgba(26,24,21,0.18)" : "rgba(212,164,74,0.35)";

  return (
    <div className={`w-full select-none ${className}`} role="heading" aria-level={1} aria-label="World of Madhavan">
      <svg
        viewBox="0 0 920 205"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        <defs>
          <linearGradient id="chiselGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={tone === "dark-ink" ? "#8A5E14" : "#E8BE6B"} />
            <stop offset="50%" stopColor={tone === "dark-ink" ? "#B88428" : "#D4A44A"} />
            <stop offset="100%" stopColor={tone === "dark-ink" ? "#6E490D" : "#A67725"} />
          </linearGradient>
        </defs>

        {/* TOP LINE: WORLD OF (Compact chiseled lapidary capitals, matching World of Vēṭṭuvam proportions) */}
        <g stroke={primaryFill} strokeWidth="3.2" strokeLinecap="square" strokeLinejoin="miter" fill="none">
          {/* W (crossed double V blades) */}
          <path d="M294 22 L305 60 L317 26 L328 60 L339 22" />
          <path d="M291 22 L297 22 M336 22 L342 22" strokeWidth="2.4" />

          {/* O (sharp vertical diamond lozenge) */}
          <polygon points="365,20 378,41 365,62 352,41" fill="none" stroke={accentFill} strokeWidth="3" />
          <polygon points="365,36 368,41 365,46 362,41" fill={accentFill} stroke="none" />

          {/* R (chiseled bow + flared descending spur leg) */}
          <path d="M394 60 L394 22 L408 22 C417 22 419 37 408 39 L394 39" />
          <path d="M402 39 L418 61" />
          <path d="M390 22 L396 22 M390 60 L398 60" strokeWidth="2.4" />

          {/* L (tall incised shaft + angled foot spur) */}
          <path d="M435 22 L435 60 L453 57" />
          <path d="M431 22 L439 22" strokeWidth="2.4" />

          {/* D (chiseled D with slight bottom point flare) */}
          <path d="M469 22 L469 60 C486 60 492 49 492 41 C492 31 486 22 469 22 Z" />
          <path d="M465 22 L472 22 M465 60 L472 60" strokeWidth="2.4" />

          {/* Spacer -> OF */}
          {/* O (tall diamond lozenge) */}
          <polygon points="538,20 551,41 538,62 525,41" fill="none" stroke={accentFill} strokeWidth="3" />
          <polygon points="538,36 541,41 538,46 535,41" fill={accentFill} stroke="none" />

          {/* F (dagger crossbar extending downward) */}
          <path d="M569 60 L569 22 L589 22" />
          <path d="M563 40 L583 40 M578 34 L578 46" strokeWidth="2.8" />
          <path d="M565 60 L573 60" strokeWidth="2.4" />
        </g>

        {/* BOTTOM LINE: M A D H A V A N (Monumental Egyptian-Dravidian stone-cut glyphs) */}
        <g
          fill={primaryFill}
          stroke={primaryFill}
          strokeWidth="1.2"
          strokeLinejoin="miter"
        >
          {/* M */}
          <path d="M54 182 L67 98 L77 98 L104 148 L131 98 L141 98 L154 182 L144 182 L134 118 L104 168 L74 118 L64 182 Z" />
          <path d="M48 182 L71 182 M137 182 L160 182 M62 98 L79 98 M129 98 L146 98" strokeWidth="3" />

          {/* A (with spiked downward-barb crossbar) */}
          <path d="M174 182 L208 96 L216 96 L250 182 L240 182 L212 110 L184 182 Z" />
          <path d="M192 146 L232 146 L212 154 Z" fill={accentFill} stroke={accentFill} />
          <path d="M169 182 L189 182 M235 182 L255 182" strokeWidth="3" />

          {/* D */}
          <path d="M276 98 L276 182 L304 182 C336 182 350 162 350 140 C350 116 336 98 304 98 Z M286 107 L303 107 C327 107 339 121 339 140 C339 159 327 173 303 173 L286 173 Z" fillRule="evenodd" />
          <path d="M269 98 L288 98 M269 182 L288 182" strokeWidth="3" />

          {/* H (with diamond stone stud on crossbar) */}
          <path d="M376 98 L386 98 L386 135 L438 135 L438 98 L448 98 L448 182 L438 182 L438 144 L386 144 L386 182 L376 182 Z" />
          <polygon points="412,130 420,139.5 412,149 404,139.5" fill={accentFill} stroke="none" />
          <path d="M370 98 L392 98 M432 98 L454 98 M370 182 L392 182 M432 182 L454 182" strokeWidth="3" />

          {/* A (second chisel A with diamond core) */}
          <path d="M472 182 L506 96 L514 96 L548 182 L538 182 L510 110 L482 182 Z" />
          <path d="M490 146 L530 146 L510 154 Z" fill={accentFill} stroke={accentFill} />
          <path d="M467 182 L487 182 M533 182 L553 182" strokeWidth="3" />

          {/* V (sweeping sharp chisel apex matching Vēṭṭuvam) */}
          <path d="M565 98 L576 98 L607 171 L638 98 L649 98 L611 186 L603 186 Z" />
          <path d="M559 98 L582 98 M632 98 L655 98" strokeWidth="3" />

          {/* A (third chisel A) */}
          <path d="M663 182 L697 96 L705 96 L739 182 L729 182 L701 110 L673 182 Z" />
          <path d="M681 146 L721 146 L701 154 Z" fill={accentFill} stroke={accentFill} />
          <path d="M658 182 L678 182 M724 182 L744 182" strokeWidth="3" />

          {/* N (tall diagonal chisel column) */}
          <path d="M764 182 L764 98 L775 98 L826 168 L826 98 L836 98 L836 182 L825 182 L774 112 L774 182 Z" />
          <path d="M758 98 L778 98 M822 98 L842 98 M758 182 L778 182 M822 182 L842 182" strokeWidth="3" />
        </g>

        {/* Delicate kintsugi architectural rule under lettering */}
        <line x1="120" y1="199" x2="800" y2="199" stroke={hairlineStroke} strokeWidth="1" />
        <polygon points="460,194 466,199 460,204 454,199" fill="url(#chiselGold)" />
      </svg>
    </div>
  );
}
