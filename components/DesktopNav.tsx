"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavLink, ServiceLink } from "./Header";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

/** Desktop navigation (xl and up). The Services dropdown opens on hover, click/tap and keyboard. */
export default function DesktopNav({ nav, services }: { nav: NavLink[]; services: ServiceLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const servicesActive = services.some((s) => isActive(pathname, s.href)) || pathname === "/services";
  const link = (active: boolean) =>
    `relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${
      active ? "text-white after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gold" : "text-silver hover:bg-white/5 hover:text-white"
    }`;

  const [home, ...rest] = nav;

  return (
    <nav aria-label="Main" className="hidden xl:block">
      <ul className="flex items-center gap-1">
        <li>
          <Link href={home.href} className={link(isActive(pathname, home.href))} aria-current={pathname === "/" ? "page" : undefined}>
            {home.label}
          </Link>
        </li>

        <li
          ref={wrap}
          className="relative"
          onMouseEnter={() => {
            if (closeTimer.current) clearTimeout(closeTimer.current);
            setOpen(true);
          }}
          onMouseLeave={() => {
            closeTimer.current = setTimeout(() => setOpen(false), 150);
          }}
        >
          <button
            type="button"
            className={`${link(servicesActive)} inline-flex items-center gap-1.5`}
            aria-expanded={open}
            aria-controls="services-menu"
            onClick={() => setOpen((o) => !o)}
          >
            Services
            <svg viewBox="0 0 20 20" className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} aria-hidden="true">
              <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
          </button>

          {open && (
            <div id="services-menu" className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-3">
              <div className="rounded-2xl border border-line bg-white p-3 text-ink shadow-2xl">
                <ul className="grid grid-cols-2 gap-1">
                  {services.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className={`block rounded-xl px-4 py-3 transition hover:bg-mist ${isActive(pathname, s.href) ? "bg-accent-tint" : ""}`}
                      >
                        <span className="block font-semibold text-ink">{s.label}</span>
                        <span className="mt-1 line-clamp-2 text-sm leading-snug text-muted">{s.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/services" className="mt-2 block rounded-xl bg-mist px-4 py-3 text-sm font-semibold text-accent hover:bg-accent-tint">
                  View all services →
                </Link>
              </div>
            </div>
          )}
        </li>

        {rest.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={link(isActive(pathname, l.href))} aria-current={isActive(pathname, l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
