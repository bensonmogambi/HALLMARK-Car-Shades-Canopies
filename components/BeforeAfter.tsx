"use client";

import { useState } from "react";
import Img from "./Img";

type Pic = { src: string; alt: string };

/** Drag (or use arrow keys on) the handle to compare before and after re-netting. */
export default function BeforeAfter({ before, after }: { before: Pic; after: Pic }) {
  const [pos, setPos] = useState(50);
  return (
    <figure>
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-mist select-none">
        <Img src={after.src} alt={after.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Img src={before.src} alt={before.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow" style={{ left: `${pos}%` }} />
        <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-sm font-semibold text-white">Before</span>
        <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-white">After</span>
        <label className="sr-only" htmlFor="ba-range">Compare before and after</label>
        <input
          id="ba-range"
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="ba-range absolute inset-0 h-full w-full cursor-ew-resize"
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted">Drag the slider to compare the shade before and after re-netting.</figcaption>
    </figure>
  );
}
