"use client";

import { useMemo, useState } from "react";
import type { Colour, Prices } from "@/lib/content";
import { waLink } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";
import { formatKsh } from "@/lib/text";
import { WhatsAppIcon } from "./Icons";

type Range = { min: number; max: number } | null;

/** Returns null when any needed number in content/prices.json is still unset. */
function estimate(p: Prices, designId: string, cars: number, fabricId: string, county: string): Range {
  const d = p.designs.find((x) => x.id === designId);
  const f = p.fabrics.find((x) => x.id === fabricId);
  const c = p.counties.find((x) => x.name === county);
  if (!d || !f || !c || d.perCarMin == null || d.perCarMax == null || f.multiplier == null || c.multiplier == null) return null;
  const tier = [...p.volumeDiscounts].sort((a, b) => b.minCars - a.minCars).find((v) => cars >= v.minCars);
  if (tier && tier.multiplier == null) return null;
  const m = f.multiplier * c.multiplier * (tier?.multiplier ?? 1);
  const r = (n: number) => Math.round(n / p.roundTo) * p.roundTo;
  return { min: r(d.perCarMin * cars * m), max: r(d.perCarMax * cars * m) };
}

export default function PriceCalculator({ prices, colours }: { prices: Prices; colours: Colour[] }) {
  const [design, setDesign] = useState(prices.designs[0].id);
  const [cars, setCars] = useState(2);
  const [fabric, setFabric] = useState(prices.fabrics[0].id);
  const [colour, setColour] = useState(colours[0].name);
  const [county, setCounty] = useState(prices.counties[0].name);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");

  const d = prices.designs.find((x) => x.id === design)!;
  const carsOk = Math.max(d.minCars, Math.min(500, cars || 1));
  const range = useMemo(() => estimate(prices, design, carsOk, fabric, county), [prices, design, carsOk, fabric, county]);
  const fabricName = prices.fabrics.find((x) => x.id === fabric)!.name;

  function send(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErr("Please enter your name and phone number so we can reply.");
      return;
    }
    setErr("");
    const msg = [
      "Hello, I used your car shade price calculator. My spec:",
      `• Design: ${d.name}`,
      `• Number of cars: ${carsOk}`,
      `• Cover: ${fabricName}`,
      `• Colour: ${colour}`,
      `• County: ${county}`,
      range ? `• Estimate shown: ${formatKsh(range.min)} – ${formatKsh(range.max)}` : "• Estimate: price on request",
      `Name: ${name}`,
      `Phone: ${phone}`,
      "Please confirm the price and book a site visit.",
    ].join("\n");

    // Email copy of the lead (fire-and-forget), then open WhatsApp.
    const fd = new FormData();
    fd.set("name", name);
    fd.set("phone", phone);
    fd.set("location", county);
    fd.set("service", "car-parking-shades");
    fd.set("cars", String(carsOk));
    fd.set("notes", msg);
    fd.set("source", "calculator");
    fetch("/api/quote", { method: "POST", body: fd, keepalive: true }).catch(() => {});
    trackEvent("generate_lead", { method: "calculator", design, cars: carsOk });
    window.location.href = waLink(msg);
  }

  const chip = (active: boolean) =>
    `min-h-12 rounded-xl border-2 px-4 py-2 text-left transition ${active ? "border-accent bg-accent-tint" : "border-line bg-white hover:border-ink/30"}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="card shadow-float-lg space-y-8 p-6 sm:p-8">
        <fieldset>
          <legend className="label mb-3 text-base">1. Choose a design</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {prices.designs.map((x) => (
              <button type="button" key={x.id} aria-pressed={design === x.id} onClick={() => setDesign(x.id)} className={chip(design === x.id)}>
                <span className="block font-semibold">{x.name}</span>
                <span className="block text-sm text-muted">{x.description}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="calc-cars" className="label mb-2 text-base">2. Number of cars</label>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Fewer cars" onClick={() => setCars(Math.max(d.minCars, carsOk - 1))} className="btn-outline h-12 w-12 px-0 text-xl">−</button>
            <input id="calc-cars" type="number" inputMode="numeric" min={d.minCars} max={500} value={cars} onChange={(e) => setCars(parseInt(e.target.value, 10) || 0)} className="field mt-0 w-24 text-center text-lg font-semibold" />
            <button type="button" aria-label="More cars" onClick={() => setCars(carsOk + 1)} className="btn-outline h-12 w-12 px-0 text-xl">+</button>
          </div>
          {d.minCars > 1 && <p className="mt-2 text-sm text-muted">{d.name} starts from {d.minCars} cars.</p>}
        </div>

        <fieldset>
          <legend className="label mb-3 text-base">3. Cover material</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {prices.fabrics.map((x) => (
              <button type="button" key={x.id} aria-pressed={fabric === x.id} onClick={() => setFabric(x.id)} className={chip(fabric === x.id)}>
                <span className="block font-semibold">{x.name}</span>
                <span className="block text-sm text-muted">{x.description}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="label mb-3 text-base">4. Colour: <span className="font-normal">{colour}</span></legend>
          <div className="flex flex-wrap gap-3">
            {colours.map((c) => (
              <button
                type="button"
                key={c.name}
                aria-pressed={colour === c.name}
                aria-label={c.name}
                title={c.name}
                onClick={() => setColour(c.name)}
                className={`h-12 w-12 rounded-full border-4 transition ${colour === c.name ? "border-accent ring-2 ring-accent/30" : "border-white ring-1 ring-line"}`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="calc-county" className="label mb-2 text-base">5. County / location</label>
          <select id="calc-county" value={county} onChange={(e) => setCounty(e.target.value)} className="field">
            {prices.counties.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
        </div>
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl bg-gradient-to-br from-charcoal to-ink p-7 text-white shadow-float-lg sm:p-8" aria-live="polite">
          <p className="text-sm uppercase tracking-wider text-white/60">Estimated price</p>
          {range ? (
            <p className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              {formatKsh(range.min)} – {formatKsh(range.max)}
            </p>
          ) : (
            <p className="mt-2 font-display text-2xl font-bold">Price on request</p>
          )}
          <p className="mt-2 text-sm text-white/70">
            {d.name} · {carsOk} {carsOk === 1 ? "car" : "cars"} · {fabricName} · {colour} · {county}
          </p>
          <p className="mt-4 text-xs text-white/55">{prices.disclaimer}</p>

          <form onSubmit={send} className="mt-6 space-y-3 border-t border-white/15 pt-6">
            <p className="font-semibold">Get your exact quote on WhatsApp</p>
            <div>
              <label htmlFor="calc-name" className="sr-only">Your name</label>
              <input id="calc-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" className="field mt-0" />
            </div>
            <div>
              <label htmlFor="calc-phone" className="sr-only">Phone number</label>
              <input id="calc-phone" value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="Phone (07XX XXX XXX)" className="field mt-0" />
            </div>
            {err && <p role="alert" className="text-sm text-red-300">{err}</p>}
            <button type="submit" className="btn-wa w-full">
              <WhatsAppIcon /> Send My Spec on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
