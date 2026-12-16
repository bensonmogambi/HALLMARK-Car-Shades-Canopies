import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getService, services } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import ServicePage from "@/components/ServicePage";

type Params = { params: Promise<{ service: string }> };

// Only slugs from content/services.json exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  // /car-parking-shades has its own folder (it also hosts the location pages).
  return services.filter((s) => s.slug !== "car-parking-shades").map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getService((await params).service);
  if (!s) return {};
  return buildMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/${s.slug}` });
}

export default async function Page({ params }: Params) {
  const s = getService((await params).service);
  if (!s) notFound();
  return <ServicePage service={s} />;
}
