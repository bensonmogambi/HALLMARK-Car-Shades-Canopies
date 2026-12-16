import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLocation, getProject, getService, projects, projectTypes, site, locationUrl } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import Img from "@/components/Img";
import CtaButtons from "@/components/CtaButtons";
import CtaBanner from "@/components/CtaBanner";
import { ProjectCard } from "@/components/Cards";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return buildMetadata({
    title: `${p.title} – ${p.locationName}`,
    description: `${p.summary} ${p.cars ? `${p.cars} cars. ` : ""}${p.materials.join(", ")}.`.slice(0, 158),
    path: `/projects/${p.slug}`,
  });
}

export default async function ProjectPage({ params }: Params) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const service = getService(p.service);
  const location = getLocation(p.location);
  const type = projectTypes.find((t) => t.id === p.type)?.label ?? p.type;
  const others = projects.filter((x) => x.slug !== p.slug && (x.service === p.service || x.type === p.type)).slice(0, 3);
  const facts = [
    { label: "Type", value: type },
    { label: "Location", value: p.locationName },
    { label: "Service", value: service?.name ?? p.service },
    ...(p.cars ? [{ label: "Cars covered", value: String(p.cars) }] : []),
    { label: "Size", value: p.size },
    { label: "Colour", value: p.colour },
    { label: "Install time", value: p.installTime },
    { label: "Year", value: p.year },
  ];

  return (
    <>
      <Breadcrumbs items={[{ name: "Projects", path: "/projects" }, { name: p.title, path: `/projects/${p.slug}` }]} />
      <article className="container-x pb-16 pt-6">
        {p.sample && (
          <p className="mb-4 rounded-xl bg-note px-4 py-3 text-sm text-amber-900">
            <strong>Sample project:</strong> placeholder content showing how project pages look. [PLACEHOLDER] Replace with a real project.
          </p>
        )}
        <p className="eyebrow">{type} · {p.locationName}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-bold sm:text-5xl">{p.title}</h1>
        <p className="lead mt-4 max-w-3xl">{p.summary}</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="grid gap-4">
              {p.images.map((img, i) => (
                <Img key={img.src + i} src={img.src} alt={img.alt} width={1200} height={800} priority={i === 0} sizes="(min-width:1024px) 60vw, 100vw" className="aspect-[3/2] w-full rounded-2xl object-cover" />
              ))}
            </div>
            <div className="rich mt-8">
              {p.body.map((para) => <p key={para}>{para}</p>)}
            </div>
          </div>
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="card overflow-hidden">
              <h2 className="bg-mist px-5 py-3 text-lg font-bold">Project details</h2>
              <dl className="divide-y divide-line">
                {facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[7.5rem_1fr] gap-3 px-5 py-3 text-sm">
                    <dt className="font-semibold">{f.label}</dt>
                    <dd className="text-ink-soft">{f.value}</dd>
                  </div>
                ))}
                <div className="px-5 py-3 text-sm">
                  <dt className="font-semibold">Materials</dt>
                  <dd className="mt-1 text-ink-soft">
                    <ul className="list-disc pl-5">{p.materials.map((m) => <li key={m}>{m}</li>)}</ul>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="card p-5">
              <p className="font-bold">Want something similar?</p>
              <div className="mt-4">
                <CtaButtons quoteLabel="Get a Free Quote" quoteHref={`/get-a-quote?service=${p.service}`} waMessage={`Hello ${site.name}, I saw your project "${p.title}" and would like something similar.`} />
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              {service && <li><Link href={`/${service.slug}`} className="font-semibold text-accent underline underline-offset-4">More about {service.name} →</Link></li>}
              {location && <li><Link href={locationUrl(location.slug)} className="font-semibold text-accent underline underline-offset-4">Car parking shades in {location.name} →</Link></li>}
            </ul>
          </aside>
        </div>
      </article>

      {others.length > 0 && (
        <section className="section surface-dots">
          <div className="container-x">
            <h2 className="h2">Similar projects</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((x) => <ProjectCard key={x.slug} p={x} />)}
            </div>
          </div>
        </section>
      )}
      <CtaBanner />
    </>
  );
}
