import CtaButtons from "./CtaButtons";

export default function CtaBanner({
  heading = "Ready to shade your parking?",
  text = "Send us your location and number of cars. We'll arrange a free site visit and a fixed quote.",
  waMessage = "Hello, I'd like a free site visit and quote for a car shade.",
}: { heading?: string; text?: string; waMessage?: string }) {
  return (
    <section className="surface-dots py-16 sm:py-24">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent-dark via-ink to-charcoal px-7 py-12 text-white shadow-float-lg sm:px-12 sm:py-16">
          <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(91,155,245,0.45),transparent)]" />
          <div aria-hidden="true" className="absolute -bottom-28 left-10 -z-10 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,rgba(201,165,90,0.3),transparent)]" />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">{heading}</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/75">{text}</p>
            </div>
            <CtaButtons dark waMessage={waMessage} quoteLabel="Get a Free Quote" />
          </div>
        </div>
      </div>
    </section>
  );
}
