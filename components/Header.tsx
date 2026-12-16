import Link from "next/link";
import { services, site } from "@/lib/content";
import { telLink, waLink } from "@/lib/contact";
import { ClockIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import MobileMenu from "./MobileMenu";
import DesktopNav from "./DesktopNav";
import Logo from "./Logo";

export type NavLink = { href: string; label: string };
export type ServiceLink = NavLink & { summary: string };

/** Main navigation (order matters). "Services" is inserted as a dropdown after Home. */
export const mainNav: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/car-shade-prices", label: "Prices" },
  { href: "/projects", label: "Projects" },
  { href: "/locations", label: "Areas" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const serviceLinks: ServiceLink[] = services.map((s) => ({ href: `/${s.slug}`, label: s.navLabel, summary: s.summary }));
  const hours = site.hoursDisplay[0]?.replace(" [PLACEHOLDER]", "");

  return (
    <header className="sticky top-0 z-50 bg-charcoal text-white shadow-[0_1px_0_rgba(255,255,255,0.06),0_8px_24px_-12px_rgba(0,0,0,0.5)]">
      {/* Top utility bar: desktop only */}
      <div className="hidden border-b border-white/10 bg-ink lg:block">
        <div className="container-x flex h-10 items-center justify-between text-[0.8rem] text-silver">
          <p className="font-medium italic text-gold">{site.tagline}</p>
          <ul className="flex items-center gap-7">
            <li>
              <a href={telLink} data-track="call_click" className="flex items-center gap-2 hover:text-white">
                <PhoneIcon className="h-3.5 w-3.5" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
                <MailIcon className="h-3.5 w-3.5" /> {site.email}
              </a>
            </li>
            {hours && (
              <li className="flex items-center gap-2">
                <ClockIcon className="h-3.5 w-3.5" /> {hours}
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Main bar */}
      <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-20">
        <Logo light />

        <DesktopNav nav={mainNav} services={serviceLinks} />

        <div className="flex items-center gap-3">
          <a
            href={waLink(`Hello ${site.name}, I'd like a quote.`)}
            target="_blank"
            rel="noopener"
            data-track="whatsapp_click"
            aria-label="Chat on WhatsApp"
            className="hidden h-11 w-11 items-center justify-center rounded-full bg-wa text-white transition hover:bg-wa-dark sm:flex xl:hidden"
          >
            <WhatsAppIcon />
          </a>
          <Link href="/get-a-quote" className="btn-gold hidden min-h-11 px-6 py-2 text-[0.95rem] sm:inline-flex">
            Free Quote
          </Link>
          <MobileMenu nav={mainNav} services={serviceLinks} />
        </div>
      </div>
    </header>
  );
}
