import Link from "next/link";
import { site } from "@/lib/content";

/** Web version of the Hallmark sign: blue roof peak over a car swoosh. Swap for a designer SVG if available. */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden="true">
      <path d="M24 2 L46 36 H38.5 L24 13.5 L9.5 36 H2Z" fill="#1f5fbf" />
      <path d="M24 2 L46 36 H43 L24 7Z" fill="#5b9bf5" />
      <path d="M5 33 Q13 24.5 25 25.5 Q34 26.5 43 33 Q34 30.5 25 30.5 Q14 30.5 5 33Z" fill="#b7c0cd" />
      <path d="M12 31.5 Q18 27.5 27 28.2" stroke="#c9a55a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle cx="21" cy="19" r="1.3" fill="#c9a55a" />
      <circle cx="26.5" cy="17" r="1.3" fill="#c9a55a" />
      <circle cx="27.5" cy="21.5" r="1.1" fill="#c9a55a" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <LogoMark className="h-10 w-12 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-bold tracking-wide ${light ? "text-gold" : "text-ink"}`}>HALLMARK</span>
        <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] ${light ? "text-silver" : "text-muted"}`}>
          Car Shades &amp; Canopies
        </span>
      </span>
    </Link>
  );
}
