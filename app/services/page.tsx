import type { Metadata } from "next";
import { services } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ServiceCard } from "@/components/Cards";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = buildMetadata({
  title: "Our Services – Car Shades, Shade Nets, Sails & Carports in Kenya",
  description: "All our shade services: car parking shades, cantilever and pyramid car shades, carports, shade nets, shade sails, canopies, pergolas, tensile structures, privacy screens and repairs.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
      <section className="container-x pb-16 pt-6">
        <h1 className="text-4xl font-bold sm:text-5xl">Shade services across Kenya</h1>
        <p className="lead mt-4 max-w-3xl">Design, supply and installation of car parking shades, shade nets and shade structures for homes, businesses and institutions.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.slug} s={s} />)}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
