"use client";

import { useState } from "react";
import type { Project, ProjectType } from "@/lib/content";
import { ProjectCard } from "./Cards";

type Props = {
  projects: Project[];
  types: { id: ProjectType; label: string }[];
  locations: { slug: string; name: string }[];
};

export default function ProjectFilter({ projects, types, locations }: Props) {
  const [type, setType] = useState<string>("all");
  const [loc, setLoc] = useState<string>("all");
  const shown = projects.filter((p) => (type === "all" || p.type === type) && (loc === "all" || p.location === loc));

  const btn = (active: boolean) =>
    `min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition ${active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink-soft hover:border-ink/40"}`;

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by project type">
          <button type="button" className={btn(type === "all")} aria-pressed={type === "all"} onClick={() => setType("all")}>All</button>
          {types.map((t) => (
            <button key={t.id} type="button" className={btn(type === t.id)} aria-pressed={type === t.id} onClick={() => setType(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <div>
          <label htmlFor="pf-loc" className="sr-only">Filter by location</label>
          <select id="pf-loc" value={loc} onChange={(e) => setLoc(e.target.value)} className="field mt-0 lg:w-56">
            <option value="all">All locations</option>
            {locations.map((l) => <option key={l.slug} value={l.slug}>{l.name}</option>)}
          </select>
        </div>
      </div>

      <p className="mt-5 text-sm text-muted" aria-live="polite">{shown.length} project{shown.length === 1 ? "" : "s"}</p>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => <ProjectCard key={p.slug} p={p} />)}
      </div>
      {shown.length === 0 && <p className="mt-6 rounded-xl bg-mist p-6 text-center text-muted">No projects match that filter yet. Try another type or location.</p>}
    </div>
  );
}
