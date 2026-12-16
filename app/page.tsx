import Link from "next/link";
import type { Metadata } from "next";
import { faqs, locations, projects, services, site, locationUrl } from "@/lib/content";
import { getPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { telLink, waLink } from "@/lib/contact";
import Img from "@/components/Img";
import JsonLd from "@/components/JsonLd";
import HowItWorks from "@/components/HowItWorks";
import TrustSection from "@/components/TrustSection";
import ColourPreview from "@/components/ColourPreview";
import FaqList from "@/components/FaqList";
import QuoteForm from "@/components/QuoteForm";
import { PostCard, ProjectCard, ServiceCard } from "@/components/Cards";
import { ArrowIcon, CheckIcon, ClockIcon, PhoneIcon, RulerIcon, ShieldIcon, SunIcon, ToolIcon, TruckIcon, WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = buildMetadata({
  title: `Car Parking Shades Nairobi & Kenya | ${site.shortName}`,
  description:
    `Car parking shades, shade nets, shade sails and carports designed, supplied and installed across Nairobi, Kenya and East Africa. Free site visit, install in ${site.installTime}.`,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const homeFaqs = faqs.slice(0, 5);
  const posts = getPosts().slice(0, 3);
  const mainServices = services.filter((s) => !s.parent);
  const carShadeTypes = services.filter((s) => s.parent === "car-parking-shades");

  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* HERO: split layout, framed photo (not full-screen) */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(31,95,191,0.55),transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-32 -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(201,165,90,0.22),transparent)]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        />
        <div className="container-x grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm font-semibold tracking-wide text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {site.tagline}
            </p>
            <h1 className="mt-6 text-[2.4rem] font-bold leading-[1.06] text-white sm:text-[3.4rem] lg:text-[3.75rem]">
              Car Parking Shades Built for <span className="bg-gradient-to-r from-gold to-[#e9d4a3] bg-clip-text text-transparent">Kenyan Sun and Rain</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-[1.75] text-white/75">
              Hallmark designs, fabricates and installs car shades, shade nets, canopies and carports for homes, businesses and institutions across Kenya.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href="/get-a-quote" className="btn-gold">Get a Free Quote</Link>
              <a href={waLink(`Hello ${site.name}, I'd like a quote for a car parking shade.`)} target="_blank" rel="noopener" data-track="whatsapp_click" className="btn-wa">
                <WhatsAppIcon /> WhatsApp Us
              </a>
            </div>
            <a href={telLink} data-track="call_click" className="mt-8 inline-flex items-center gap-3 text-white/80 transition hover:text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5"><PhoneIcon className="h-5 w-5 text-gold" /></span>
              <span><span className="block text-xs uppercase tracking-wider text-white/50">Call us today</span><span className="font-display text-xl font-bold">{site.phoneDisplay}</span></span>
            </a>
          </div>

          <div data-tilt className="float relative mx-auto w-full max-w-[560px] rounded-[2rem] lg:mx-0 lg:justify-self-end">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_80px_-20px_rgba(14,23,38,0.7)]">
              <Img
                src="/images/real/car-modern-canopy.jpg"
                alt="White car parked under a modern curved steel car parking shade"
                width={1600}
                height={1067}
                priority
                sizes="(min-width:1024px) 560px, 92vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            </div>
            <div className="bob absolute -bottom-5 left-4 z-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-float-lg sm:-left-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-tint text-accent"><ClockIcon className="h-5 w-5" /></span>
              <span className="leading-tight"><span className="block text-xs text-muted">Installed in</span><span className="font-bold">{site.installTime}</span></span>
            </div>
            <div className="bob-delay absolute -top-4 right-4 z-10 hidden items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 text-ink shadow-float-lg sm:flex sm:-right-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20 text-gold-dark"><ShieldIcon className="h-5 w-5" /></span>
              <span className="leading-tight"><span className="block text-xs text-muted">Built with</span><span className="font-bold">UV-treated nets</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section className="surface-dots border-b border-line">
        <ul className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4 lg:py-12">
          {[
            { Icon: RulerIcon, t: "Free site visit", d: "We measure before we quote" },
            { Icon: ToolIcon, t: "Own workshop", d: "Fabricated in Nairobi" },
            { Icon: SunIcon, t: "UV-treated HDPE", d: "Made for equator sun" },
            { Icon: TruckIcon, t: "Countrywide install", d: "Kenya & East Africa" },
          ].map(({ Icon, t, d }) => (
            <li key={t} className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-accent shadow-float"><Icon /></span>
              <span><span className="block font-semibold text-ink">{t}</span><span className="block text-sm text-muted">{d}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* CAR SHADE DESIGNS: photo bento grid */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">Car parking shades</p>
              <h2 className="h2 mt-3">Choose the right car shade for your space</h2>
            </div>
            <Link href="/car-parking-shades" className="btn-outline">Compare all designs</Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
            {carShadeTypes.map((s, i) => (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                data-reveal
                data-tilt
                className={`float shadow-float-lg group relative isolate flex min-h-[280px] flex-col justify-end overflow-hidden rounded-3xl p-7 text-white ${i === 0 ? "md:col-span-2 lg:col-span-2 lg:row-span-2 lg:min-h-[520px]" : ""}`}
              >
                <Img src={s.image} alt={s.imageAlt} fill sizes={i === 0 ? "(min-width:1024px) 66vw, 100vw" : "(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"} className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/10" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">{s.eyebrow}</span>
                <h3 className={`mt-2 font-bold text-white ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{s.name}</h3>
                <p className={`mt-2 max-w-md text-white/85 ${i === 0 ? "" : "line-clamp-2"}`}>{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-semibold text-white">
                  Explore <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks installTime={site.installTime} />

      {/* ALL SERVICES */}
      <section className="section">
        <div className="container-x">
          <p className="eyebrow">What we do</p>
          <h2 className="h2 mt-2">Shade solutions for every space</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {mainServices.map((s) => <ServiceCard key={s.slug} s={s} />)}
          </div>
        </div>
      </section>

      {/* COLOUR PREVIEW */}
      <section className="section surface-dots">
        <div className="container-x">
          <ColourPreview colours={site.colours} />
        </div>
      </section>

      {/* WORKSHOP */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Img src="/images/stock/welder-frame.jpg" alt="Welder joining a steel frame in a fabrication workshop" width={1600} height={1067} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-float-lg" />
          <div>
            <p className="eyebrow">Made in our workshop</p>
            <h2 className="h2 mt-3">Fabricated by us. Installed by us.</h2>
            <p className="lead mt-5">Every Hallmark structure is measured on site, cut and welded in our own workshop, rust-protected, then installed and tensioned by our own team. No middlemen, no shortcuts.</p>
            <ul className="mt-8 space-y-4">
              {["Free site visit and fixed quote", "Steel sized for your site, wind and span", "Clean installation, usually in " + site.installTime].map((t) => (
                <li key={t} className="flex items-start gap-3 text-ink-soft"><CheckIcon className="mt-1 h-5 w-5 shrink-0 text-accent" /> {t}</li>
              ))}
            </ul>
            <Link href="/about" className="btn-dark mt-10">About Hallmark</Link>
          </div>
        </div>
      </section>

      <TrustSection />

      {/* PROJECTS */}
      <section className="section surface-dots">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Our work</p>
              <h2 className="h2 mt-2">Recent projects</h2>
            </div>
            <Link href="/projects" className="font-semibold text-accent underline underline-offset-4">View all projects →</Link>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => <ProjectCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* CALCULATOR TEASER */}
      <section className="section">
        <div className="container-x">
          <div className="grid items-center gap-8 rounded-3xl bg-accent p-8 text-white sm:p-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">How much does a car shade cost?</h2>
              <p className="mt-3 text-lg text-white/85">Pick a design, number of cars, cover and colour to get an estimated price range in KSh, then send your spec to us on WhatsApp.</p>
            </div>
            <Link href="/car-shade-prices" className="btn-light justify-self-start lg:justify-self-end">Open the Price Calculator</Link>
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="section border-t border-line">
        <div className="container-x">
          <p className="eyebrow">Areas we serve</p>
          <h2 className="h2 mt-2">Car parking shades across Kenya and East Africa</h2>
          <p className="lead mt-3 max-w-3xl">From our Nairobi workshop we install countrywide, and take projects in Uganda, Tanzania, Rwanda and South Sudan.</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link href={locationUrl(l.slug)} className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 font-medium hover:border-accent hover:text-accent">
                  Car shades {l.name}
                </Link>
              </li>
            ))}
            {site.otherTowns.filter((t) => !locations.some((l) => l.name === t)).map((t) => (
              <li key={t} className="inline-flex min-h-11 items-center rounded-full bg-mist px-4 text-muted">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section surface-dots">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">FAQ</p>
          <h2 className="h2 mb-8 mt-2">Questions buyers ask us most</h2>
          <FaqList items={homeFaqs} />
          <p className="mt-5"><Link href="/faq" className="font-semibold text-accent underline underline-offset-4">See all FAQs →</Link></p>
        </div>
      </section>

      {/* BLOG */}
      {posts.length > 0 && (
        <section className="section">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="h2">Guides for buyers</h2>
              <Link href="/blog" className="font-semibold text-accent underline underline-offset-4">All guides →</Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* QUOTE FORM */}
      <section className="section bg-ink" id="quote">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="text-white">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Get a free site visit</h2>
            <p className="mt-3 text-lg text-white/75">Tell us where you are and how many cars. We&apos;ll call you back, visit to measure and give you a fixed quote.</p>
            <ul className="mt-6 space-y-2 text-white/85">
              {["No-obligation quote", `Installed in ${site.installTime}`, "Prefer WhatsApp? Tuma ujumbe, we reply fast"].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckIcon className="h-5 w-5 text-gold" /> {t}</li>
              ))}
            </ul>
          </div>
          <QuoteForm
            services={services.map((s) => ({ value: s.slug, label: s.name }))}
            locations={[...locations.map((l) => l.name), ...site.otherTowns]}
          />
        </div>
      </section>
    </>
  );
}
