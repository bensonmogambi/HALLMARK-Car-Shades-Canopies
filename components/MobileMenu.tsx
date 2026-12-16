"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { PHONE_DISPLAY, telLink, waLink } from "@/lib/contact";
import type { NavLink, ServiceLink } from "./Header";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

/** Phone & tablet menu (below xl): full-screen panel, large tap targets, services accordion. */
export default function MobileMenu({ nav, services }: { nav: NavLink[]; services: ServiceLink[] }) {
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
    setSvcOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const item = (active: boolean) =>
    `flex min-h-14 items-center justify-between rounded-xl px-4 text-lg font-semibold transition ${active ? "bg-white/10 text-gold" : "text-white hover:bg-white/5"}`;

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex h-12 w-12 items-center justify-center rounded-full text-white hover:bg-white/10"
      >
        {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[72px] z-50 overflow-y-auto bg-charcoal px-5 pb-28 pt-4 lg:top-[120px]">
          <nav aria-label="Mobile" className="mx-auto max-w-xl">
            <ul className="space-y-1">
              <li>
                <Link href="/" className={item(pathname === "/")}>Home</Link>
              </li>
              <li>
                <button type="button" onClick={() => setSvcOpen((o) => !o)} aria-expanded={svcOpen} className={`${item(false)} w-full`}>
                  Services
                  <svg viewBox="0 0 20 20" className={`h-5 w-5 transition ${svcOpen ? "rotate-180" : ""}`} aria-hidden="true">
                    <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                  </svg>
                </button>
                {svcOpen && (
                  <ul className="mb-2 ml-3 space-y-0.5 border-l-2 border-accent-bright/40 pl-3">
                    {services.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className={`block rounded-lg px-3 py-3 text-base ${isActive(pathname, s.href) ? "text-gold" : "text-silver hover:text-white"}`}>
                          {s.label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href="/services" className="block rounded-lg px-3 py-3 text-base font-semibold text-accent-bright">All services →</Link>
                    </li>
                  </ul>
                )}
              </li>
              {nav.slice(1).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={item(isActive(pathname, l.href))}>{l.label}</Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3 border-t border-white/10 pt-8">
              <Link href="/get-a-quote" className="btn-gold">Get a Free Quote</Link>
              <a href={waLink("Hello, I'd like a quote for a car shade.")} data-track="whatsapp_click" className="btn-wa" target="_blank" rel="noopener">
                <WhatsAppIcon /> Tuma Ujumbe WhatsApp
              </a>
              <a href={telLink} data-track="call_click" className="btn-ghost-light">
                <PhoneIcon /> Call {PHONE_DISPLAY}
              </a>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
