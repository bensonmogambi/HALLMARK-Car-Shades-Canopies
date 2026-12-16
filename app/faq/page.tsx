import type { Metadata } from "next";
import { faqs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import FaqList from "@/components/FaqList";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = buildMetadata({
  title: "Car Shade FAQ – Prices, Installation, Colours, Shade Net vs PVC",
  description: "Answers to common car shade questions in Kenya: cheapest design, cost per car, installation time, shade net vs PVC, colours, warranty, repairs and installation outside Nairobi.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs items={[{ name: "FAQ", path: "/faq" }]} />
      <section className="container-x max-w-3xl pb-16 pt-6">
        <h1 className="text-4xl font-bold sm:text-5xl">Car shade questions, answered</h1>
        <p className="lead mt-4">Can&apos;t find your answer? Send us a message on WhatsApp.</p>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBanner heading="Still have a question?" text="Send us a photo of your space and your question on WhatsApp. We reply fast." />
    </>
  );
}
