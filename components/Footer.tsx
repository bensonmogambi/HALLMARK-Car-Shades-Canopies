import Link from "next/link";
import { locations, services, site } from "@/lib/content";
import { telLink, waLink } from "@/lib/contact";
import { locationUrl } from "@/lib/content";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  const a = site.address;
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        <div>
          <Logo light />
          <p className="mt-5 font-display text-lg italic text-gold">{site.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed">{site.description}</p>
          {/* NAP: keep identical to your Google Business Profile */}
          <address className="mt-5 space-y-1 text-sm not-italic">
            <p className="font-semibold text-white">{site.name}</p>
            <p>{a.street}, {a.locality}</p>
            <p>{a.city}, {a.region}, Kenya</p>
            <p><a href={telLink} data-track="call_click" className="hover:text-white">{site.phoneDisplay}</a></p>
            <p><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></p>
          </address>
        </div>

        <div>
          <h2 className="mb-4 text-base font-bold text-white">Services</h2>
          <ul className="space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/${s.slug}`} className="hover:text-white">{s.navLabel}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-base font-bold text-white">Car shades near you</h2>
          <ul className="space-y-3 text-sm">
            {locations.map((l) => (
              <li key={l.slug}><Link href={locationUrl(l.slug)} className="hover:text-white">Car Parking Shades {l.name}</Link></li>
            ))}
            <li><Link href="/locations" className="hover:text-white">All areas we serve →</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-base font-bold text-white">Company</h2>
          <ul className="space-y-3 text-sm">
            <li><Link href="/"  className="hover:text-white">Home</Link></li>
            <li><Link href="/car-shade-prices" className="hover:text-white">Car shade prices</Link></li>
            <li><Link href="/projects" className="hover:text-white">Projects</Link></li>
            <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link href="/blog" className="hover:text-white">Guides</Link></li>
            <li><Link href="/about" className="hover:text-white">About us</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
          <h2 className="mb-2 mt-6 text-base font-bold text-white">Opening hours</h2>
          <ul className="space-y-1 text-sm">
            {site.hoursDisplay.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <a href={waLink(`Hello ${site.name}, I'd like a quote.`)} target="_blank" rel="noopener" data-track="whatsapp_click" className="btn-wa mt-5 min-h-11 px-5 py-2 text-sm">
            Tuma Ujumbe WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>Serving Kenya, Uganda, Tanzania, Rwanda &amp; South Sudan</p>
        </div>
      </div>
    </footer>
  );
}
