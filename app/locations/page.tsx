import Link from "next/link";
import type { Metadata } from "next";
import { locations, site, locationUrl } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBanner from "@/components/CtaBanner";
import { PinIcon } from "@/components/Icons";

export const metadata: Metadata = buildMetadata({
  title: "Areas We Serve – Car Parking Shades Across Kenya & East Africa",
  description: "We install car parking shades and shade structures in Nairobi, Mombasa, Kisumu, Nakuru, Kitengela and all 47 counties, plus Uganda, Tanzania, Rwanda and South Sudan.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Areas We Serve", path: "/locations" }]} />
      <section className="container-x pb-16 pt-6">
        <h1 className="text-4xl font-bold sm:text-5xl">Areas we serve</h1>
        <p className="lead mt-4 max-w-3xl">From our Nairobi workshop we install across Kenya and East Africa.</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((l) => (
            <Link key={l.slug} href={locationUrl(l.slug)} className="card group p-5 transition hover:border-accent hover:shadow-md">
              <p className="flex items-center gap-1.5 text-sm text-muted"><PinIcon className="h-4 w-4" /> {l.county}</p>
              <h2 className="mt-1 text-xl font-bold group-hover:text-accent">Car Parking Shades {l.name}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{l.nearbyAreas.slice(0, 5).join(" · ")}</p>
            </Link>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-bold">Other towns</h2>
        <p className="mt-2 text-muted">{site.otherTowns.join(", ")} and more.</p>

        <h2 className="mt-10 text-2xl font-bold">East Africa</h2>
        <p className="mt-2 text-muted">{site.servedCountries.filter((c) => c !== "Kenya").join(", ")}. Send us your location and drawings on WhatsApp.</p>

        <h2 className="mt-10 text-2xl font-bold">Counties served</h2>
        <ul className="mt-3 columns-2 gap-6 text-sm text-ink-soft sm:columns-3 lg:columns-5">
          {site.servedCounties.map((c) => <li key={c} className="py-0.5">{c}</li>)}
        </ul>
      </section>
      <CtaBanner />
    </>
  );
}
