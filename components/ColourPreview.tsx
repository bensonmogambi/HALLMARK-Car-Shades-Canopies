"use client";

import { useState } from "react";
import type { Colour } from "@/lib/content";

/** Tap a swatch to see a cantilever car shade in that net colour. */
export default function ColourPreview({ colours }: { colours: Colour[] }) {
  const [c, setC] = useState(colours[0]);
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
      <div data-tilt className="float overflow-hidden rounded-3xl bg-gradient-to-b from-[#d4e2e8] to-[#f3f2ec] shadow-float-lg">
        <svg viewBox="0 0 800 420" role="img" aria-label={`Illustration of a cantilever car shade with ${c.name.toLowerCase()} shade net`} className="h-auto w-full">
          <defs>
            <pattern id="cp-mesh" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 0H8M0 0V8" stroke="#000" strokeOpacity=".15" strokeWidth="1.3" />
            </pattern>
          </defs>
          <rect y="330" width="800" height="90" fill="#d8d4c9" />
          {[140, 400, 660].map((x) => (
            <g key={x}>
              <rect x={x - 6} y="150" width="12" height="180" fill="#2b2f2c" />
              <path d={`M${x} 154 L${x - 220} 182`} stroke="#2b2f2c" strokeWidth="7" />
            </g>
          ))}
          <polygon points="30,160 770,132 770,160 30,190" fill={c.hex} style={{ transition: "fill .35s ease" }} />
          <polygon points="30,160 770,132 770,160 30,190" fill="url(#cp-mesh)" />
          <rect x="30" y="190" width="740" height="140" fill="#000" opacity=".07" />
          {[60, 300, 540].map((x, i) => (
            <g key={x} transform={`translate(${x} 262)`}>
              <rect y="20" width="180" height="34" rx="12" fill={["#5b6470", "#a33b32", "#e8e8e6"][i]} />
              <path d="M30 22 Q46 -2 80 0 H118 Q142 2 160 22Z" fill={["#5b6470", "#a33b32", "#e8e8e6"][i]} />
              <circle cx="42" cy="56" r="14" fill="#1d1f1e" />
              <circle cx="138" cy="56" r="14" fill="#1d1f1e" />
            </g>
          ))}
        </svg>
      </div>
      <div>
        <p className="eyebrow">Colour preview</p>
        <h2 className="h2 mt-2">See your shade in {c.name.toLowerCase()}</h2>
        <p className="lead mt-3">Tap a colour to preview it. Darker nets hide dust well; lighter nets reflect more heat.</p>
        <div className="mt-6 flex flex-wrap gap-3" role="group" aria-label="Shade net colours">
          {colours.map((x) => (
            <button
              key={x.name}
              type="button"
              onClick={() => setC(x)}
              aria-pressed={c.name === x.name}
              className={`flex min-h-12 items-center gap-2 rounded-full border-2 py-1.5 pl-1.5 pr-4 text-sm font-semibold transition ${c.name === x.name ? "border-accent bg-accent-tint" : "border-line bg-white hover:border-ink/30"}`}
            >
              <span className="h-8 w-8 rounded-full ring-1 ring-black/10" style={{ backgroundColor: x.hex }} />
              {x.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
