/** Lightweight constants that are safe to import from client components (no content JSON). */
export type ProjectType = "residential" | "commercial" | "schools" | "hospitals" | "churches" | "malls";

export const projectTypes: { id: ProjectType; label: string }[] = [
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "schools", label: "Schools" },
  { id: "hospitals", label: "Hospitals" },
  { id: "churches", label: "Churches" },
  { id: "malls", label: "Malls" },
];

export const serviceUrl = (slug: string) => `/${slug}`;
export const locationUrl = (slug: string) => `/car-parking-shades/${slug}`;
export const projectUrl = (slug: string) => `/projects/${slug}`;
export const blogUrl = (slug: string) => `/blog/${slug}`;
