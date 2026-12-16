import type { Metadata } from "next";
import { site } from "./content";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.yourdomain.co.ke").replace(/\/$/, "");

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const OG_IMAGE = { url: "/og.png", width: 1200, height: 630 };

type Args = {
  title: string;
  description: string;
  path: string;
  /** Set true when the title already includes the brand / should not get the template suffix. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
};

export function buildMetadata({ title, description, path, absoluteTitle, type = "website" }: Args): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.shortName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_KE",
      type,
      images: [{ ...OG_IMAGE, alt: fullTitle }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [OG_IMAGE.url] },
  };
}
