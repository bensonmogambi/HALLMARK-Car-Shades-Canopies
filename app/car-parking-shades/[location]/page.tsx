import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { faqs, getLocation, getService, locations, projects, projectsForLocation, services, site, locationUrl, type Service } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import Img from "@/components/Img";
import CtaButtons from "@/components/CtaButtons";
import HowItWorks from "@/components/HowItWorks";
import CtaBanner from "@/components/CtaBanner";
import FaqList from "@/components/FaqList";
import QuoteForm from "@/components/QuoteForm";
import { ProjectCard, ServiceCard } from "@/components/Cards";
import { PinIcon } from "@/components/Icons";

type Params = { params: Promise<{ location: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((l) => ({ location: l.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const l = getLocation((await params).location);
  if (!l) return {};
  return buildMetadata({ title: l.metaTitle, description: l.metaDescription, path: locationUrl(l.slug) });
}

export default async function LocationPage({ params }: Params) {
  const l = getLocation((await params).location);
  if (!l) notFound();

  const hub = getService("car-parking-shades")!;
  const path = locationUrl(l.slug);
  const local = projectsForLocation(l.slug);
  const shownProjects = (local.length ? local : projects).slice(0, 3);
  const featured = l.featuredServices.map(getService).filter((s): s is Service => !!s);
  const otherServices = services.filter((s) => !l.featuredServices.includes(s.slug));
  const localFaqs = [
    { q: `Do you install car parking shades in ${l.name}?`, a: `Yes. We design, fabricate and install car parking shades, carports and shade structures in ${l.name} and nearby areas including ${l.nearbyAreas.slice(0, 4).join(", ")}.` },
    ...faqs.filter((f) => /cheapest|installation take|net vs PVC|colours/i.test(f.q)),
  ];
  const waMessage = `Hello ${site.name}, I'd like a quote for a car parking shade in ${l.name}.`;
  // Real (illustrative) photos rotate across location pages until Hallmark's own local project photos are added.
  const heroPhotos = [
    { src: "/images/real/suv-parking-shade.jpg", alt: "SUV parked under a steel car parking shade" },
    { src: "/images/real/car-modern-canopy.jpg", alt: "Car parked under a modern curved steel car shade" },
    { src: "/images/real/car-house-canopy.jpg", alt: "Family car parked under a carport beside a house" },
    { src: "/images/real/car-white-roof.jpg", alt: "Car parked under a cantilever-style shade roof" },
    { src: "/images/real/truck-metal-carport.jpg", alt: "Pickup parked under an arched steel carport" },
  ];
  const heroImg = heroPhotos[locations.findIndex((x) => x.slug === l.slug) % heroPhotos.length];

  return (
    <>
      <JsonLd data={serviceSchema(hub, path, l)} />
      <JsonLd data={faqSchema(localFaqs)} />
      <Breadcrumbs items={[{ name: "Car Parking Shades", path: "/car-parking-shades" }, { name: l.name, path }]} />

      <section className="container-x grid items-center gap-8 pb-12 pt-6 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="eyebrow flex items-center gap-1.5"><PinIcon className="h-4 w-4" /> {l.county}, {l.country}</p>
          <h1 className="mt-3 text-4xl font-bold leading-[1.08] sm:text-5xl">{l.h1}</h1>
          <p className="lead mt-5">{l.intro[0]}</p>
          <div className="mt-7">
            <CtaButtons quoteHref={`/get-a-quote?location=${encodeURIComponent(l.name)}`} waMessage={waMessage} />
          </div>
        </div>
        <Img src={heroImg.src} alt={heroImg.alt} width={1200} height={800} priority sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] max-h-[460px] w-full rounded-3xl object-cover shadow-xl" />
      </section>

      <section className="border-t border-line">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1.6fr_1fr]">
          <div className="rich">
            {l.intro.slice(1).map((p) => <p key={p} className="text-lg">{p}</p>)}
            <h2 className="mb-3 mt-8 text-2xl font-bold sm:text-3xl">{l.localNote.heading}</h2>
            <p>{l.localNote.text}</p>
            <h2 className="mb-3 mt-8 text-2xl font-bold sm:text-3xl">Popular car shade designs in {l.name}</h2>
            <p>
              Most homeowners in {l.name} choose <Link href="/cantilever-car-shades">cantilever car shades</Link> because there are no posts at the front of the bay. Schools and churches often prefer neat rows of <Link href="/pyramid-dome-car-shades">pyramid or dome shades</Link>, while offices and malls use <Link href="/multi-bay-carports">double-cantilever carports</Link> to cover two rows of cars at once.
            </p>
          </div>
          <aside className="card self-start p-5">
            <h2 className="text-lg font-bold">Areas we cover near {l.name}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {l.nearbyAreas.map((a) => <li key={a} className="rounded-full bg-mist px-3 py-1 text-sm">{a}</li>)}
            </ul>
            <Link href="/car-shade-prices" className="btn-dark mt-5 w-full">Estimate your price →</Link>
          </aside>
        </div>
      </section>

      {/* Every location page links to all services */}
      <section className="section surface-dots">
        <div className="container-x">
          <h2 className="h2">Our services in {l.name}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((s) => <ServiceCard key={s.slug} s={s} />)}
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {otherServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 font-medium hover:border-accent hover:text-accent">
                  {s.name} in {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="h2">{local.length ? `Projects in and around ${l.name}` : "Recent projects"}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shownProjects.map((p) => <ProjectCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <HowItWorks installTime={site.installTime} />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h2 mb-6">Car shade questions from {l.name}</h2>
            <FaqList items={localFaqs} />
          </div>
          <div className="lg:pt-16">
            <QuoteForm
              heading={`Free site visit in ${l.name}`}
              services={services.map((s) => ({ value: s.slug, label: s.name }))}
              locations={[l.name, ...l.nearbyAreas]}
              defaultLocation={l.name}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-line py-10">
        <div className="container-x">
          <h2 className="text-lg font-bold">Car parking shades in other areas</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {locations.filter((x) => x.slug !== l.slug).map((x) => (
              <li key={x.slug}><Link href={locationUrl(x.slug)} className="text-accent underline underline-offset-4">Car parking shades {x.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner heading={`Get your car shade in ${l.name}`} waMessage={waMessage} />
    </>
  );
}
