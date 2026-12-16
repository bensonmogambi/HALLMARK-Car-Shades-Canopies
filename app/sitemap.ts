import type { MetadataRoute } from "next";
import { locations, projects, services, locationUrl } from "@/lib/content";
import { getPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly", lastModified: Date = now) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    entry("/", 1, "weekly"),
    ...services.map((s) => entry(`/${s.slug}`, s.slug === "car-parking-shades" ? 0.95 : 0.85)),
    ...locations.map((l) => entry(locationUrl(l.slug), 0.8)),
    entry("/car-shade-prices", 0.9, "weekly"),
    entry("/get-a-quote", 0.7),
    entry("/services", 0.6),
    entry("/locations", 0.6),
    entry("/projects", 0.7, "weekly"),
    ...projects.map((p) => entry(`/projects/${p.slug}`, 0.5)),
    entry("/faq", 0.7),
    entry("/blog", 0.6, "weekly"),
    ...getPosts().map((p) => entry(`/blog/${p.slug}`, 0.6, "monthly", new Date(p.updated || p.date))),
    entry("/about", 0.5),
    entry("/contact", 0.6),
  ];
}
