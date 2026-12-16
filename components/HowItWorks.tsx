import Link from "next/link";

const steps = [
  { n: "1", title: "Choose a design", text: "Browse cantilever, pyramid, dome and multi-bay designs, or use the price calculator.", href: "/car-parking-shades" },
  { n: "2", title: "Send your inquiry", text: "WhatsApp us a photo of the space or fill in the short quote form. Tuma ujumbe, we reply fast.", href: "/get-a-quote" },
  { n: "3", title: "We measure, fabricate & install", text: "Free site visit, fixed quote, then our team fabricates and installs, usually in {{installTime}}.", href: "/projects" },
];

export default function HowItWorks({ installTime }: { installTime: string }) {
  return (
    <section className="section surface-dots" aria-labelledby="how-heading">
      <div className="container-x">
        <p className="eyebrow">How it works</p>
        <h2 id="how-heading" className="h2 mt-2">Three simple steps to a shaded car park</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} data-reveal data-tilt className="card float relative p-7 sm:p-8">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-dark font-display text-2xl font-bold text-white shadow-[0_10px_24px_-8px_rgba(31,95,191,0.7)]">{s.n}</span>
              <h3 className="mt-5 text-xl font-bold">
                <Link href={s.href} className="after:absolute after:inset-0">{s.title}</Link>
              </h3>
              <p className="mt-2 text-muted">{s.text.replace("{{installTime}}", installTime)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
