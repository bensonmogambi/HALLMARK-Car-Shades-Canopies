import type { Metadata } from "next";
import { locations, services, site } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { telLink, waLink } from "@/lib/contact";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteForm from "@/components/QuoteForm";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us – Phone, WhatsApp, Email & Workshop Location in Nairobi",
  description: `Contact ${site.name} for car parking shades, shade nets and carports. Call, WhatsApp or email us, or visit our Nairobi workshop.`,
  path: "/contact",
});

export default function ContactPage() {
  const a = site.address;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapEmbedQuery)}&output=embed`;
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
      <section className="container-x pb-16 pt-6">
        <h1 className="text-4xl font-bold sm:text-5xl">Contact us</h1>
        <p className="lead mt-4 max-w-2xl">The fastest way to reach us is WhatsApp. Send a photo of your site and we&apos;ll reply with ideas and a price.</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <a href={waLink(`Hello ${site.name}, I'd like a quote.`)} target="_blank" rel="noopener" data-track="whatsapp_click" className="btn-wa w-full">
              <WhatsAppIcon /> Tuma Ujumbe WhatsApp
            </a>
            <ul className="card divide-y divide-line">
              <li className="flex gap-3 p-5">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div><p className="font-semibold">Phone</p><a href={telLink} data-track="call_click" className="text-ink-soft underline">{site.phoneDisplay}</a></div>
              </li>
              <li className="flex gap-3 p-5">
                <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div><p className="font-semibold">Email</p><a href={`mailto:${site.email}`} className="text-ink-soft underline">{site.email}</a></div>
              </li>
              <li className="flex gap-3 p-5">
                <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="font-semibold">Workshop &amp; office</p>
                  <address className="not-italic text-ink-soft">
                    {site.name}<br />{a.street}<br />{a.locality}<br />{a.city}, {a.region}, Kenya
                  </address>
                </div>
              </li>
              <li className="flex gap-3 p-5">
                <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="font-semibold">Business hours</p>
                  <ul className="text-ink-soft">{site.hoursDisplay.map((h) => <li key={h}>{h}</li>)}</ul>
                </div>
              </li>
            </ul>
            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe
                title={`Map showing ${site.name} location`}
                src={mapSrc}
                width="600"
                height="320"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0"
              />
            </div>
          </div>
          <QuoteForm
            heading="Send us a message"
            services={services.map((s) => ({ value: s.slug, label: s.name }))}
            locations={[...locations.map((l) => l.name), ...site.otherTowns]}
          />
        </div>
      </section>
    </>
  );
}
