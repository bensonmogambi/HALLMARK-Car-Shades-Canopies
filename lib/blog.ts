import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { fillTokens } from "./content";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  author: string;
  image: string;
  imageAlt: string;
  relatedServices: string[];
  html: string;
  readingMinutes: number;
};

const DIR = path.join(process.cwd(), "content", "blog");

function readPost(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(fillTokens(raw));
  const words = content.split(/\s+/).length;
  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    updated: String(data.updated ?? data.date ?? ""),
    author: String(data.author ?? ""),
    image: String(data.image ?? "/images/placeholders/hero.svg"),
    imageAlt: String(data.imageAlt ?? data.title ?? ""),
    relatedServices: Array.isArray(data.relatedServices) ? data.relatedServices.map(String) : [],
    html: marked.parse(content, { async: false }) as string,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
}

export function getPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readPost)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}
