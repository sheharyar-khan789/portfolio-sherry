"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/data";

const FILTERS = ["All", "Next.js", "React Native", "Firebase", "Web App"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.tech.includes(filter));
  }, [filter]);

  return (
    <section id="projects" className="section-pad relative bg-surface">
      <div className="container-px">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Real projects, live and shipped."
            description="Each one built end to end — from interface down to deployment, for real businesses."
          />

          <div
            role="tablist"
            aria-label="Filter projects by technology"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`focus-ring rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                  filter === f
                    ? "border-cyan bg-cyan/10 text-cyan"
                    : "border-line text-ink-muted hover:border-cyan/30 hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                exit={{ opacity: 0, scale: 0.96 }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-ink-muted">
            Nothing tagged with &ldquo;{filter}&rdquo; yet.
          </p>
        )}
      </div>
    </section>
  );
}
