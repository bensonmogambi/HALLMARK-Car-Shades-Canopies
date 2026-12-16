import { reviews, site } from "@/lib/content";
import { CheckIcon } from "./Icons";
import DevNote from "./DevNote";
import Img from "./Img";

export default function TrustSection() {
  const hasReviews = reviews.reviews.length > 0;
  return (
    <section className="section" aria-labelledby="trust-heading">
      <div className="container-x">
        <p className="eyebrow">Why clients trust us</p>
        <h2 id="trust-heading" className="h2 mt-2">Built properly, from footing to fabric</h2>

        <dl className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {site.stats.map((s) => (
            <div key={s.label} data-reveal data-tilt className="card float min-w-0 p-5 sm:p-7">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="mt-2 font-display text-xl font-bold text-ink [overflow-wrap:anywhere] sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {site.materialBadges.map((b) => (
            <li key={b.title} data-reveal className="flex gap-3 rounded-3xl border border-white bg-gradient-to-br from-accent-tint to-white p-6 shadow-float">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                <CheckIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="font-bold text-ink">{b.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>

        {hasReviews ? (
          <div className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h3 className="text-2xl font-bold">What our clients say on Google</h3>
              {reviews.rating && reviews.count && (
                <p className="text-muted">
                  <strong className="text-ink">{reviews.rating}/5</strong> from {reviews.count} Google reviews
                </p>
              )}
            </div>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {reviews.reviews.slice(0, 6).map((r) => (
                <li key={r.author + r.text.slice(0, 12)} className="card p-5">
                  <p aria-label={`${r.rating} out of 5 stars`} className="text-amber-500">{"★".repeat(Math.round(r.rating))}</p>
                  <blockquote className="mt-2 text-ink-soft">“{r.text}”</blockquote>
                  <p className="mt-3 text-sm font-semibold">{r.author}</p>
                </li>
              ))}
            </ul>
            {reviews.googleReviewsUrl && (
              <a href={reviews.googleReviewsUrl} target="_blank" rel="noopener" className="mt-4 inline-block font-semibold text-accent underline">
                Read all reviews on Google
              </a>
            )}
          </div>
        ) : (
          <DevNote>Google reviews are hidden until you add real ones to <code>content/reviews.json</code>.</DevNote>
        )}

        {reviews.clientLogos.length > 0 ? (
          <div className="mt-12">
            <p className="text-center text-sm font-semibold uppercase tracking-wider text-muted">Trusted by</p>
            <ul className="mt-5 flex flex-wrap items-center justify-center gap-8">
              {reviews.clientLogos.map((c) => (
                <li key={c.name}>
                  <Img src={c.logo} alt={`${c.name} logo`} width={140} height={60} className="h-12 w-auto object-contain opacity-70 grayscale" />
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <DevNote>Client logos are hidden until you add some (with permission) to <code>content/reviews.json</code>.</DevNote>
        )}
      </div>
    </section>
  );
}
