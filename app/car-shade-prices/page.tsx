import Link from "next/link";
import type { Metadata } from "next";
import { faqs, prices, site } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import PriceCalculator from "@/components/PriceCalculator";
import FaqList from "@/components/FaqList";
import HowItWorks from "@/components/HowItWorks";
import DevNote from "@/components/DevNote";

export const metadata: Metadata = buildMetadata({
  title: "Car Shade Prices in Kenya – Car Shade Cost Calculator (KSh)",
  description: "How much does a car shade or carport cost in Kenya? Use our free calculator: choose design, number of cars, shade net or PVC, colour and county to get an estimated KSh price range.",
  path: "/car-shade-prices",
});

export default function PricesPage() {
  const priceFaqs = faqs.filter((f) => /cost|cheapest|net vs PVC|pay|site visit/i.test(f.q));
  const unset = prices.designs.some((d) => d.perCarMin == null || d.perCarMax == null);
  return (
    <>
      <JsonLd data={faqSchema(priceFaqs)} />
      <Breadcrumbs items={[{ name: "Car Shade Prices", path: "/car-shade-prices" }]} />
      <section className="container-x pb-16 pt-6">
        <p className="eyebrow">Car shade cost calculator</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold sm:text-5xl">Car Shade and Carport Prices in Kenya</h1>
        <p className="lead mt-4 max-w-3xl">
          Pick your design, number of cars, cover and colour to see an estimated price range in KSh. Then send the spec to us on WhatsApp and we&apos;ll confirm a fixed price after a free site visit.
        </p>
        {unset && <DevNote>Price ranges are not set yet, so the calculator shows “Price on request”. Fill in <code>content/prices.json</code>.</DevNote>}
        <div className="mt-10">
          <PriceCalculator prices={prices} colours={site.colours} />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div className="rich">
            <h2 className="mb-4 text-2xl font-bold sm:text-3xl">What affects the price of a car shade?</h2>
            <p><strong>Design:</strong> cantilever shades are usually the most economical per car; double-cantilever carports suit large car parks.</p>
            <p><strong>Number of cars:</strong> the more bays, the lower the cost per car.</p>
            <p><strong>Cover:</strong> UV-treated HDPE shade net costs less than waterproof PVC.</p>
            <p><strong>Site and location:</strong> slopes, rocky ground, existing paving and distance from Nairobi all affect the final price.</p>
            <p>
              Read our full guide: <Link href="/blog/car-parking-shade-prices-kenya">Car parking shade prices in Kenya</Link>.
            </p>
          </div>
          <div>
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">Price questions</h2>
            <FaqList items={priceFaqs} />
          </div>
        </div>
      </section>
      <HowItWorks installTime={site.installTime} />
    </>
  );
}
