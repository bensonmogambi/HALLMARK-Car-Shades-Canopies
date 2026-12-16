import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-bold">We couldn&apos;t find that page</h1>
      <p className="lead mx-auto mt-4 max-w-xl">It may have moved. Try one of these instead:</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/car-parking-shades" className="btn-primary">Car Parking Shades</Link>
        <Link href="/car-shade-prices" className="btn-outline">Price Calculator</Link>
        <Link href="/contact" className="btn-outline">Contact Us</Link>
      </div>
    </section>
  );
}
