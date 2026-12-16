import Link from "next/link";
import Img from "./Img";
import { ArrowIcon } from "./Icons";
import type { Project, Service } from "@/lib/content";
import { projectTypes, projectUrl } from "@/lib/constants";
import type { Post } from "@/lib/blog";

export function ServiceCard({ s }: { s: Service }) {
  return (
    <article data-reveal data-tilt className="card float group relative hover:shadow-float-lg">
      <div className="overflow-hidden rounded-t-3xl"><Img src={s.image} alt={s.imageAlt} width={600} height={400} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.04]" /></div>
      <div className="p-6 sm:p-7">
        <h3 className="text-xl font-bold">
          <Link href={`/${s.slug}`} className="after:absolute after:inset-0">{s.name}</Link>
        </h3>
        <p className="mt-3 leading-relaxed text-muted">{s.summary}</p>
        <span className="mt-4 inline-flex items-center gap-1 font-semibold text-accent">
          Learn more <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  const type = projectTypes.find((t) => t.id === p.type)?.label ?? p.type;
  const img = p.images[0];
  return (
    <article data-reveal data-tilt className="card float group relative hover:shadow-float-lg">
      {img && <div className="overflow-hidden rounded-t-3xl"><Img src={img.src} alt={img.alt} width={600} height={400} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.04]" /></div>}
      <div className="p-6 sm:p-7">
        <p className="text-sm font-semibold text-accent">
          {type} · {p.locationName}
          {p.sample && <span className="ml-2 rounded bg-note px-1.5 py-0.5 text-xs text-amber-900">Sample</span>}
        </p>
        <h3 className="mt-1 text-lg font-bold">
          <Link href={projectUrl(p.slug)} className="after:absolute after:inset-0">{p.title}</Link>
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
      </div>
    </article>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article data-reveal data-tilt className="card float group relative hover:shadow-float-lg">
      <div className="overflow-hidden rounded-t-3xl"><Img src={post.image} alt={post.imageAlt} width={600} height={400} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.04]" /></div>
      <div className="p-6 sm:p-7">
        <p className="text-sm text-muted">{post.readingMinutes} min read</p>
        <h3 className="mt-1 text-lg font-bold">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">{post.title}</Link>
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{post.description}</p>
      </div>
    </article>
  );
}
