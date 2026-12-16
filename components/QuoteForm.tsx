"use client";

import { useEffect, useRef, useState } from "react";
import { waLink } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "./Icons";

type Opt = { value: string; label: string };

type Props = {
  services: Opt[];
  locations: string[];
  defaultService?: string;
  defaultLocation?: string;
  heading?: string;
};

const MAX_PHOTO_MB = 4;

export default function QuoteForm({ services, locations, defaultService = "", defaultLocation = "", heading = "Get a free site visit & quote" }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  // Pre-select service/location from ?service=…&location=… (keeps the page statically generated).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const f = formRef.current;
    if (!f) return;
    const svc = q.get("service");
    const loc = q.get("location");
    if (svc && services.some((s) => s.value === svc)) (f.elements.namedItem("service") as HTMLSelectElement).value = svc;
    if (loc) (f.elements.namedItem("location") as HTMLInputElement).value = loc;
  }, [services]);

  function summary(fd: FormData) {
    const svc = services.find((s) => s.value === fd.get("service"))?.label || "Not sure yet";
    const lines = [
      "Hello, I'd like a free site visit / quote.",
      `Name: ${fd.get("name")}`,
      `Phone: ${fd.get("phone")}`,
      `Location: ${fd.get("location") || "-"}`,
      `Service: ${svc}`,
      `Number of cars: ${fd.get("cars") || "-"}`,
    ];
    const notes = String(fd.get("notes") || "").trim();
    if (notes) lines.push(`Notes: ${notes}`);
    return lines.join("\n");
  }

  function validate(fd: FormData) {
    if (!String(fd.get("name") || "").trim() || !String(fd.get("phone") || "").trim()) {
      setStatus("error");
      setMessage("Please enter your name and phone number.");
      return false;
    }
    const photo = fd.get("photo");
    if (photo instanceof File && photo.size > MAX_PHOTO_MB * 1024 * 1024) {
      setStatus("error");
      setMessage(`The photo is larger than ${MAX_PHOTO_MB} MB. Please choose a smaller one or send it on WhatsApp.`);
      return false;
    }
    return true;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (!validate(fd)) return;
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("sent");
      trackEvent("generate_lead", { method: "form", service: fd.get("service") });
    } catch (err) {
      setStatus("error");
      setMessage(`${err instanceof Error ? err.message : "Could not send."} Please use the WhatsApp button instead.`);
    }
  }

  function sendWhatsApp() {
    const f = formRef.current;
    if (!f) return;
    const fd = new FormData(f);
    if (!validate(fd)) return;
    trackEvent("generate_lead", { method: "whatsapp_form", service: fd.get("service") });
    window.open(waLink(summary(fd)), "_blank", "noopener");
  }

  if (status === "sent") {
    return (
      <div className="card p-6 text-center" role="status">
        <h2 className="text-2xl font-bold">Asante! We&apos;ve received your request.</h2>
        <p className="mt-2 text-muted">We&apos;ll call or WhatsApp you shortly to arrange your free site visit.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-5">Send another request</button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="card shadow-float-lg p-6 sm:p-8" noValidate>
      <h2 className="text-2xl font-bold">{heading}</h2>
      <p className="mt-1 text-sm text-muted">Takes 30 seconds. We reply fast, usually the same day.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="qf-name" className="label">Your name *</label>
          <input id="qf-name" name="name" required autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor="qf-phone" className="label">Phone / WhatsApp *</label>
          <input id="qf-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="07XX XXX XXX" className="field" />
        </div>
        <div>
          <label htmlFor="qf-location" className="label">Location / estate</label>
          <input id="qf-location" name="location" list="qf-locations" defaultValue={defaultLocation} placeholder="e.g. Syokimau" className="field" />
          <datalist id="qf-locations">
            {locations.map((l) => <option key={l} value={l} />)}
          </datalist>
        </div>
        <div>
          <label htmlFor="qf-service" className="label">Service</label>
          <select id="qf-service" name="service" defaultValue={defaultService} className="field">
            <option value="">Not sure yet</option>
            {services.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="qf-cars" className="label">Number of cars</label>
          <input id="qf-cars" name="cars" type="number" min={0} max={1000} inputMode="numeric" className="field" />
        </div>
        <div>
          <label htmlFor="qf-photo" className="label">Photo of the site (optional)</label>
          <input id="qf-photo" name="photo" type="file" accept="image/*" className="field file:mr-3 file:rounded-full file:border-0 file:bg-mist file:px-3 file:py-1 file:text-sm" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="qf-notes" className="label">Anything else? (optional)</label>
          <textarea id="qf-notes" name="notes" rows={3} className="field" placeholder="e.g. preferred colour, deadline, cabro already laid" />
        </div>
        {/* Honeypot: hidden from people, filled by bots */}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label htmlFor="qf-website">Website</label>
          <input id="qf-website" name="company_website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status === "error" && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">{message}</p>}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Request Free Quote"}
        </button>
        <button type="button" onClick={sendWhatsApp} className="btn-wa">
          <WhatsAppIcon /> Send via WhatsApp
        </button>
      </div>
      <p className="mt-3 text-xs text-muted">We only use your details to reply to your request.</p>
    </form>
  );
}
