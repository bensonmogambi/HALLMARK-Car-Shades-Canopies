import type { Metadata } from "next";
import { getService } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import ServicePage from "@/components/ServicePage";

const service = getService("car-parking-shades")!;

export const metadata: Metadata = buildMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/car-parking-shades",
});

export default function Page() {
  return <ServicePage service={service} />;
}
