import type { Metadata } from "next";
import { site } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import Img from "@/components/Img";
import TrustSection from "@/components/TrustSection";
import CtaBanner from "@/components/CtaBanner";
import DevNote from "@/components/DevNote";

export const metadata: Metadata = buildMetadata({
  title: "About Us – Car Shade Designers, Fabricators & Installers in Nairobi",
  description: `${site.name} designs, fabricates and installs car parking shades and shade structures from our Nairobi workshop. Meet the team and see how we work.`,
  path: "/about",
});

export default function AboutPage() {
  const { story, team, certifications } = site.about;
  return (
    <>
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
      <section className="container-x grid items-center gap-10 pb-14 pt-6 lg:grid-cols-2">
        <div>
          <p className="eyebrow">About {site.name}</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Shade structures, made in Nairobi</h1>
          <div className="rich mt-6">
            {story.map((p) => <p key={p} className="text-lg">{p}</p>)}
            <p className="text-lg">In business since {site.foundedYear}.</p>
          </div>
        </div>
        {/* Brand sign. [PLACEHOLDER] Add a real workshop/team photo too: /public/images/about/ */}
        <Img src="/images/brand/hallmark-sign.jpg" alt={`${site.name} sign with blue roof logo, contact ${site.phoneDisplay}`} width={904} height={960} priority sizes="(min-width:1024px) 50vw, 100vw" className="mx-auto w-full max-w-md rounded-2xl object-cover shadow-xl" />
      </section>

      <section className="section surface-dots">
        <div className="container-x">
          <h2 className="h2">How we work</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { t: "We measure first", d: "Every project starts with a site visit, so the design fits your space and the price is fixed before work starts." },
              { t: "We fabricate in-house", d: "Steel frames are cut, welded and finished in our own workshop, so we control quality and timelines." },
              { t: "Our own install team", d: "Our trained team installs and tensions every structure, then cleans up the site." },
            ].map((x) => (
              <div key={x.t} data-reveal className="card p-6">
                <h3 className="text-xl font-bold">{x.t}</h3>
                <p className="mt-2 text-muted">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="h2">Our team</h2>
          <DevNote>Add real names and photos in <code>content/site.json</code> → about.team. Photos go in <code>/public/images/team/</code>.</DevNote>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <li key={m.name + i} className="card overflow-hidden">
                {m.photo ? (
                  <Img src={m.photo} alt={`${m.name}, ${m.role}`} width={600} height={600} className="aspect-square w-full object-cover" />
                ) : (
                  <div className="flex aspect-square w-full items-center justify-center bg-mist text-6xl font-bold text-ink/15" aria-hidden="true">{m.role.charAt(0)}</div>
                )}
                <div className="p-5">
                  <p className="text-lg font-bold">{m.name}</p>
                  <p className="text-muted">{m.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {certifications.length > 0 ? (
        <section className="section border-t border-line">
          <div className="container-x">
            <h2 className="h2">Registrations & certifications</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {certifications.map((c: string) => <li key={c} className="card p-4">{c}</li>)}
            </ul>
          </div>
        </section>
      ) : (
        <div className="container-x"><DevNote>Certifications are hidden until you add real ones in <code>content/site.json</code> → about.certifications.</DevNote></div>
      )}

      <TrustSection />
      <CtaBanner />
    </>
  );
}
