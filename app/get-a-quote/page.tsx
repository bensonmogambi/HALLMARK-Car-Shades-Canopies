import type { Metadata } from "next";
import { locations, services, site } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { telLink, waLink } from "@/lib/contact";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteForm from "@/components/QuoteForm";
import HowItWorks from "@/components/HowItWorks";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = buildMetadata({
  title: "Get a Free Quote & Site Visit – Car Shades and Shade Nets",
  description: "Request a free site visit and quote for car parking shades, carports, shade nets or shade sails anywhere in Kenya. Send a photo of your site. We reply fast.",
  path: "/get-a-quote",
});

export default function QuotePage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Get a Free Quote", path: "/get-a-quote" }]} />
      <section className="container-x grid gap-10 pb-16 pt-6 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h1 className="text-4xl font-bold sm:text-5xl">Get a free site visit and quote</h1>
          <p className="lead mt-4">Fill in the form or message us directly. Attach a photo of the space if you can; it helps us quote faster.</p>
          <ul className="mt-6 space-y-2">
            {["Free, no-obligation quote", "We measure on site before fixing the price", `Most installs completed in ${site.installTime}`].map((t) => (
              <li key={t} className="flex items-center gap-2 text-ink-soft"><CheckIcon className="h-5 w-5 text-accent" /> {t}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={waLink(`Hello ${site.name}, I'd like a free quote.`)} target="_blank" rel="noopener" data-track="whatsapp_click" className="btn-wa">
              <WhatsAppIcon /> Tuma Ujumbe WhatsApp
            </a>
            <a href={telLink} data-track="call_click" className="btn-outline"><PhoneIcon /> {site.phoneDisplay}</a>
          </div>
        </div>
        <QuoteForm
          services={services.map((s) => ({ value: s.slug, label: s.name }))}
          locations={[...locations.map((l) => l.name), ...site.otherTowns]}
        />
      </section>
      <HowItWorks installTime={site.installTime} />
    </>
  );
}
