import type { Faq } from "@/lib/content";
import { inlineMd } from "@/lib/text";

export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line rounded-3xl border border-white bg-white shadow-float">
      {items.map((f) => (
        <details key={f.q} className="group px-5 py-1 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-ink">
            <h3 className="font-sans text-lg font-semibold">{f.q}</h3>
            <span aria-hidden="true" className="text-2xl leading-none text-accent transition group-open:rotate-45">+</span>
          </summary>
          <div className="rich pb-4" dangerouslySetInnerHTML={{ __html: `<p>${inlineMd(f.a)}</p>` }} />
        </details>
      ))}
    </div>
  );
}
