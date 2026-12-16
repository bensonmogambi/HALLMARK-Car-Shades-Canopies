import Link from "next/link";
import type { Service } from "@/lib/content";
import { getService, locations, projectsForService, site, locationUrl } from "@/lib/content";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { inlineMd } from "@/lib/text";
import Breadcrumbs from "./Breadcrumbs";
import JsonLd from "./JsonLd";
import Img from "./Img";
import CtaButtons from "./CtaButtons";
import HowItWorks from "./HowItWorks";
import CtaBanner from "./CtaBanner";
import FaqList from "./FaqList";
import ColourPreview from "./ColourPreview";
import BeforeAfter from "./BeforeAfter";
import { ProjectCard, ServiceCard } from "./Cards";
import { CheckIcon } from "./Icons";

export default function ServicePage({ service }: { service: Service }) {
  const path = `/${service.slug}`;
  const parent = service.parent ? getService(service.parent) : undefined;
  const crumbs = [...(parent ? [{ name: parent.name, path: `/${parent.slug}` }] : []), { name: service.name, path }];
  const related = service.related.map(getService).filter((s): s is Service => !!s);
  const projects = projectsForService(service).slice(0, 3);
  const has = (f: Service["features"][number]) => service.features.includes(f);
  const waMessage = `Hello ${site.name}, I'd like a quote for ${service.name}.`;

  return (
    <>
      <JsonLd data={serviceSchema(service, path)} />
      {service.faqs.length > 0 && <JsonLd data={faqSchema(service.faqs)} />}
      <Breadcrumbs items={crumbs} />

      {/* Hero: H1 + CTA above the fold */}
      <section className="container-x grid items-center gap-8 pb-12 pt-6 lg:grid-cols-2 lg:gap-12 lg:pb-16">
        <div>
          <p className="eyebrow">{service.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-bold leading-[1.08] sm:text-5xl">{service.h1}</h1>
          <p className="lead mt-5">{service.intro[0]}</p>
          <div className="mt-7">
            <CtaButtons quoteHref={`/get-a-quote?service=${service.slug}`} waMessage={waMessage} />
          </div>
          <ul className="mt-7 grid gap-2 sm:grid-cols-2">
            {service.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-ink-soft">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" /> {h}
              </li>
            ))}
          </ul>
        </div>
        <Img src={service.image} alt={service.imageAlt} width={1200} height={800} priority sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] max-h-[460px] w-full rounded-3xl object-cover shadow-xl" />
      </section>

      {/* Body copy + specs */}
      <section className="border-t border-line bg-white">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1.6fr_1fr]">
          <div className="rich max-w-none">
            {service.intro.slice(1).map((p) => <p key={p} className="text-lg" dangerouslySetInnerHTML={{ __html: inlineMd(p) }} />)}
            {service.sections.map((sec) => (
              <div key={sec.heading} data-reveal className="mt-8">
                <h2 className="mb-3 text-2xl font-bold sm:text-3xl">{sec.heading}</h2>
                {sec.paragraphs.map((p) => <p key={p} dangerouslySetInnerHTML={{ __html: inlineMd(p) }} />)}
              </div>
            ))}
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card shadow-float-lg overflow-hidden">
              <h2 className="bg-mist px-5 py-3 text-lg font-bold">At a glance</h2>
              <dl className="divide-y divide-line">
                {service.specs.map((s) => (
                  <div key={s.label} className="grid grid-cols-[7.5rem_1fr] gap-3 px-5 py-3 text-sm">
                    <dt className="font-semibold text-ink">{s.label}</dt>
                    <dd className="text-ink-soft">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {has("calculator") && (
              <Link href="/car-shade-prices" className="btn-dark mt-4 w-full">Estimate your price →</Link>
            )}
          </aside>
        </div>
      </section>

      {has("colourPreview") && (
        <section className="section surface-dots">
          <div className="container-x">
            <ColourPreview colours={site.colours} />
          </div>
        </section>
      )}

      {has("beforeAfter") && (
        <section className="section">
          <div className="container-x grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <BeforeAfter
              before={{ src: "/images/placeholders/repair-before.svg", alt: "Car parking shade with torn, faded shade net before re-netting" }}
              after={{ src: "/images/placeholders/repair-after.svg", alt: "The same car parking shade after re-netting with new green UV-treated net" }}
            />
            <div>
              <p className="eyebrow">Before &amp; after</p>
              <h2 className="h2 mt-2">Same frame, brand-new shade</h2>
              <p className="lead mt-3">If your steel frame is sound, re-netting costs far less than a new structure and looks just as good.</p>
            </div>
          </div>
        </section>
      )}

      <HowItWorks installTime={site.installTime} />

      {projects.length > 0 && (
        <section className="section">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="h2">Recent {service.name.toLowerCase()} projects</h2>
              <Link href="/projects" className="font-semibold text-accent underline underline-offset-4">All projects →</Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => <ProjectCard key={p.slug} p={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Internal links: every service page → location pages */}
      <section className="section surface-dots">
        <div className="container-x">
          <h2 className="h2">{service.name} near you</h2>
          <p className="lead mt-3 max-w-3xl">
            We install {service.name.toLowerCase()} across Kenya and East Africa. See local information for your area:
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link href={locationUrl(l.slug)} className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 font-medium hover:border-accent hover:text-accent">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            Also serving {site.otherTowns.join(", ")}, plus {site.servedCountries.filter((c) => c !== "Kenya").join(", ")}.
          </p>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className="section">
          <div className="container-x max-w-3xl">
            <h2 className="h2 mb-6">{service.name}: common questions</h2>
            <FaqList items={service.faqs} />
            <p className="mt-4"><Link href="/faq" className="font-semibold text-accent underline underline-offset-4">More questions answered →</Link></p>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section border-t border-line">
          <div className="container-x">
            <h2 className="h2">Related services</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((s) => <ServiceCard key={s.slug} s={s} />)}
            </div>
          </div>
        </section>
      )}

      <CtaBanner heading={`Get a free quote for ${service.name.toLowerCase()}`} waMessage={waMessage} />
    </>
  );
}
