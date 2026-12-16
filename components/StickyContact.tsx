"use client";

import { pageWaMessage, telLink, waLink } from "@/lib/contact";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

/** Builds the WhatsApp message at click time so it names the page the visitor is on. */
function onWaClick(e: React.MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.href = waLink(pageWaMessage(document.title, window.location.href));
}

export default function StickyContact() {
  const fallback = waLink("Hello, I'd like a quote for a car shade.");
  return (
    <>
      {/* Mobile: thumb-friendly bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:hidden">
        <a href={telLink} data-track="call_click" className="flex h-16 items-center justify-center gap-2 font-semibold text-ink">
          <PhoneIcon /> Call Us
        </a>
        <a href={fallback} onClick={onWaClick} target="_blank" rel="noopener" data-track="whatsapp_click" className="flex h-16 items-center justify-center gap-2 bg-wa font-semibold text-white">
          <WhatsAppIcon /> WhatsApp
        </a>
      </div>

      {/* Desktop: floating WhatsApp button */}
      <a
        href={fallback}
        onClick={onWaClick}
        target="_blank"
        rel="noopener"
        data-track="whatsapp_click"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-wa px-5 py-4 font-semibold text-white shadow-xl transition hover:bg-wa-dark md:flex"
      >
        <WhatsAppIcon className="h-6 w-6" />
        Chat on WhatsApp
      </a>
    </>
  );
}
