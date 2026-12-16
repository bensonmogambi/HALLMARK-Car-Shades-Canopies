import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost, getPosts } from "@/lib/blog";
import { getService, site, type Service } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { articleSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import Img from "@/components/Img";
import CtaBanner from "@/components/CtaBanner";
import { ServiceCard } from "@/components/Cards";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return buildMetadata({ title: p.title, description: p.description, path: `/blog/${p.slug}`, type: "article" });
}

export default async function PostPage({ params }: Params) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const related = p.relatedServices.map(getService).filter((s): s is Service => !!s);
  const date = new Date(p.updated || p.date).toLocaleDateString("en-KE", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <JsonLd data={articleSchema({ ...p, path })} />
      <Breadcrumbs items={[{ name: "Guides", path: "/blog" }, { name: p.title, path }]} />
      <article className="container-x max-w-3xl pb-16 pt-6">
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-4 text-sm text-muted">
          By {p.author} · Updated <time dateTime={p.updated}>{date}</time> · {p.readingMinutes} min read
        </p>
        <Img src={p.image} alt={p.imageAlt} width={1200} height={800} priority sizes="(min-width:768px) 768px, 100vw" className="mt-8 aspect-[3/2] w-full rounded-2xl object-cover" />
        <div className="prose mt-10" dangerouslySetInnerHTML={{ __html: p.html }} />
        <div className="mt-10 rounded-2xl bg-accent-tint p-6">
          <p className="font-bold">Need a price for your site?</p>
          <p className="mt-1 text-ink-soft">
            Use the <Link href="/car-shade-prices" className="font-semibold text-accent underline">car shade price calculator</Link> or <Link href="/get-a-quote" className="font-semibold text-accent underline">request a free site visit</Link> from {site.name}.
          </p>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section surface-dots">
          <div className="container-x">
            <h2 className="h2">Related services</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => <ServiceCard key={s.slug} s={s} />)}
            </div>
          </div>
        </section>
      )}
      <CtaBanner />
    </>
  );
}
