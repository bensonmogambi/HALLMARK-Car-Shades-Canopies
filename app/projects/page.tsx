import type { Metadata } from "next";
import { locations, projects, projectTypes } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProjectFilter from "@/components/ProjectFilter";
import CtaBanner from "@/components/CtaBanner";
import DevNote from "@/components/DevNote";

export const metadata: Metadata = buildMetadata({
  title: "Car Shade Projects & Gallery – Homes, Schools, Hospitals, Malls",
  description: "Photos of car parking shades, carports, shade sails and shade structures we've installed for homes, offices, schools, hospitals, churches and malls across Kenya.",
  path: "/projects",
});

export default function ProjectsPage() {
  const usedLocations = locations.filter((l) => projects.some((p) => p.location === l.slug)).map((l) => ({ slug: l.slug, name: l.name }));
  return (
    <>
      <Breadcrumbs items={[{ name: "Projects", path: "/projects" }]} />
      <section className="container-x pb-16 pt-6">
        <h1 className="text-4xl font-bold sm:text-5xl">Projects and gallery</h1>
        <p className="lead mt-4 max-w-3xl">Car parking shades, carports and shade structures we&apos;ve designed and installed. Filter by type or location.</p>
        <DevNote>Projects marked “Sample” are placeholders. Replace them with real projects in <code>content/projects.json</code>.</DevNote>
        <div className="mt-8">
          <ProjectFilter projects={projects} types={projectTypes} locations={usedLocations} />
        </div>
      </section>
      <CtaBanner heading="Want a shade like these?" />
    </>
  );
}
