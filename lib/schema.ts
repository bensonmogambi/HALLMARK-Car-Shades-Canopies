import { site, reviews, type Faq, type Service, type Location } from "./content";
import { SITE_URL, absoluteUrl } from "./seo";
import { stripMd } from "./text";

const BUSINESS_ID = `${SITE_URL}/#business`;

export function localBusinessSchema() {
  const sameAs = Object.values(site.social).filter(Boolean);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": BUSINESS_ID,
    name: site.name,
    description: site.description,
    url: SITE_URL,
    telephone: site.phone,
    email: site.email,
    image: absoluteUrl("/og.png"),
    logo: absoluteUrl("/icon.svg"),
    priceRange: "KSh",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.locality}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: site.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: [
      ...site.servedCounties.map((c) => ({ "@type": "AdministrativeArea", name: `${c} County, Kenya` })),
      ...site.servedCountries.filter((c) => c !== "Kenya").map((c) => ({ "@type": "Country", name: c })),
    ],
  };
  if (sameAs.length) data.sameAs = sameAs;
  // Only output ratings that come from real reviews.
  if (reviews.reviews.length && reviews.rating && reviews.count) {
    data.aggregateRating = { "@type": "AggregateRating", ratingValue: reviews.rating, reviewCount: reviews.count };
    data.review = reviews.reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      reviewRating: { "@type": "Rating", ratingValue: r.rating },
      reviewBody: r.text,
      ...(r.date ? { datePublished: r.date } : {}),
    }));
  }
  return data;
}

export function serviceSchema(service: Service, path: string, location?: Location) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: location ? `${service.name} in ${location.name}` : service.name,
    serviceType: service.name,
    description: location ? location.metaDescription : service.metaDescription,
    url: absoluteUrl(path),
    image: absoluteUrl(service.image),
    provider: { "@id": BUSINESS_ID },
    areaServed: location
      ? { "@type": "City", name: location.name, containedInPlace: { "@type": "AdministrativeArea", name: location.county } }
      : site.servedCountries.map((c) => ({ "@type": "Country", name: c })),
  };
}

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: stripMd(f.a) },
    })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function articleSchema(a: { title: string; description: string; path: string; image: string; date: string; updated: string; author: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    image: absoluteUrl(a.image),
    datePublished: a.date,
    dateModified: a.updated,
    author: { "@type": "Person", name: a.author },
    publisher: { "@id": BUSINESS_ID },
    mainEntityOfPage: absoluteUrl(a.path),
  };
}
