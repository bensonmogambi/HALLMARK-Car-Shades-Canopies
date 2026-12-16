import siteJson from "@/content/site.json";
import servicesJson from "@/content/services.json";
import locationsJson from "@/content/locations.json";
import projectsJson from "@/content/projects.json";
import faqsJson from "@/content/faqs.json";
import pricesJson from "@/content/prices.json";
import reviewsJson from "@/content/reviews.json";

/* ---------- Types ---------- */

export type Faq = { q: string; a: string };
export type ServiceFeature = "colourPreview" | "calculator" | "beforeAfter";

export type Service = {
  slug: string;
  parent?: string;
  name: string;
  navLabel: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  summary: string;
  intro: string[];
  image: string;
  imageAlt: string;
  highlights: string[];
  sections: { heading: string; paragraphs: string[] }[];
  specs: { label: string; value: string }[];
  faqs: Faq[];
  related: string[];
  projectServices: string[];
  features: ServiceFeature[];
};

export type Location = {
  slug: string;
  name: string;
  county: string;
  country: string;
  geo: { lat: number; lng: number };
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  localNote: { heading: string; text: string };
  nearbyAreas: string[];
  featuredServices: string[];
};

import { projectTypes, type ProjectType } from "./constants";
export { projectTypes, serviceUrl, locationUrl, projectUrl, blogUrl } from "./constants";
export type { ProjectType } from "./constants";

export type Project = {
  slug: string;
  sample?: boolean;
  title: string;
  type: ProjectType;
  location: string;
  locationName: string;
  service: string;
  cars: number;
  size: string;
  materials: string[];
  colour: string;
  installTime: string;
  year: string;
  summary: string;
  body: string[];
  images: { src: string; alt: string }[];
};

export type Colour = { name: string; hex: string };

export type Prices = {
  currency: string;
  designs: { id: string; name: string; description: string; perCarMin: number | null; perCarMax: number | null; minCars: number }[];
  fabrics: { id: string; name: string; description: string; multiplier: number | null }[];
  volumeDiscounts: { minCars: number; multiplier: number | null }[];
  counties: { name: string; multiplier: number | null }[];
  roundTo: number;
  disclaimer: string;
};

export type Review = { author: string; rating: number; text: string; date?: string };

/* ---------- Token replacement ({{name}}, {{installTime}}, {{warranty}}, {{year}}) ---------- */

const tokens: Record<string, string> = {
  name: siteJson.name,
  installTime: siteJson.installTime,
  warranty: siteJson.warranty,
  year: String(new Date().getFullYear()),
};

export function fillTokens(text: string): string {
  return text.replace(/\{\{(\w+)\}\}/g, (m, k: string) => tokens[k] ?? m);
}

function fill<T>(data: T): T {
  // Replace tokens inside every string of a JSON structure. Values are JSON-escaped first.
  const json = JSON.stringify(data).replace(/\{\{(\w+)\}\}/g, (m, k: string) =>
    k in tokens ? JSON.stringify(tokens[k]).slice(1, -1) : m,
  );
  return JSON.parse(json) as T;
}

/* ---------- Data ---------- */

export const site = siteJson;
export const services: Service[] = fill(servicesJson as Service[]);
export const locations: Location[] = fill(locationsJson as Location[]);
export const projects: Project[] = fill(projectsJson as unknown as Project[]);
export const faqs: Faq[] = fill(faqsJson as Faq[]);
export const prices: Prices = pricesJson as Prices;
export const reviews = reviewsJson as {
  googleReviewsUrl: string;
  rating: number | null;
  count: number | null;
  reviews: Review[];
  clientLogos: { name: string; logo: string }[];
};

/* ---------- Lookups ---------- */

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export function projectsForService(service: Service) {
  return projects.filter((p) => service.projectServices.includes(p.service));
}

export function projectsForLocation(slug: string) {
  return projects.filter((p) => p.location === slug);
}

export const isPlaceholder = (v: unknown) => typeof v === "string" && v.includes("[PLACEHOLDER");
