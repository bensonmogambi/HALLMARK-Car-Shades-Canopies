"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * 3D tilt for any element with [data-tilt]: it leans toward the mouse in perspective and lifts,
 * as if floating above the page. Mouse devices only; disabled for reduced motion.
 */
export default function TiltEffect() {
  const pathname = usePathname();
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const MAX = 7; // degrees

    const cleanups = els.map((el) => {
      let raf = 0;
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.style.setProperty("--rx", `${(-py * MAX).toFixed(2)}deg`);
          el.style.setProperty("--ry", `${(px * MAX).toFixed(2)}deg`);
          el.style.setProperty("--gx", `${((px + 0.5) * 100).toFixed(1)}%`);
          el.style.setProperty("--gy", `${((py + 0.5) * 100).toFixed(1)}%`);
        });
        el.classList.add("is-tilting");
      };
      const onLeave = () => {
        cancelAnimationFrame(raf);
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
        el.classList.remove("is-tilting");
      };
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    });
    return () => cleanups.forEach((c) => c());
  }, [pathname]);
  return null;
}
