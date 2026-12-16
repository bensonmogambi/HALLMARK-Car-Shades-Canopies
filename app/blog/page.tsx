import type { Metadata } from "next";
import { getPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { PostCard } from "@/components/Cards";

export const metadata: Metadata = buildMetadata({
  title: "Car Shade Guides – Prices, Designs & Shade Net Tips for Kenya",
  description: "Buyer guides on car parking shade prices in Kenya, cantilever vs pyramid car shades, choosing shade net and carports for your home or business.",
  path: "/blog",
});

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <>
      <Breadcrumbs items={[{ name: "Guides", path: "/blog" }]} />
      <section className="container-x pb-16 pt-6">
        <h1 className="text-4xl font-bold sm:text-5xl">Guides for car shade buyers</h1>
        <p className="lead mt-4 max-w-3xl">Practical advice on prices, designs and materials, written for Kenyan homes and businesses.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>
    </>
  );
}
