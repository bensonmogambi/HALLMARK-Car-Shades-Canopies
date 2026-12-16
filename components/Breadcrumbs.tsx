import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      {/* Soft branded backdrop at the top of every inner page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-tint via-accent-tint/40 to-transparent" />
        <div className="surface-dots absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)] [background-color:transparent]" />
        <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(91,155,245,0.28),transparent)]" />
      </div>
      <nav aria-label="Breadcrumb" className="container-x pt-5 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-ink-soft">{c.name}</span>
              ) : (
                <Link href={c.path} className="hover:text-ink hover:underline">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
