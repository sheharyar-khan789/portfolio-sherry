import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/data";
import ProjectVisual from "@/components/ProjectVisual";
import { Arrow, StatusBadge } from "@/components/ui";

export const metadata: Metadata = {
  title: "Work and case studies",
  description:
    "Case studies by Shaharyar Khan: a multi-role school management system, an e-commerce store with server-priced checkout, a lead qualification engine, public web tools and more.",
  alternates: { canonical: "/work" },
  openGraph: {
    url: "/work",
    title: "Work and case studies — Shaharyar Khan",
    description: "Case studies: school management platform, e-commerce store, lead qualification engine, public web tools and more.",
  },
};

export default function WorkIndex() {
  return (
    <>
      <header className="relative -mt-[4.25rem] overflow-hidden pt-[4.25rem]">
        <div aria-hidden className="bg-grid mask-fade pointer-events-none absolute inset-0" />
        <div className="container-page relative pb-6 pt-16 text-center sm:pt-24">
          <p className="eyebrow justify-center">Case studies</p>
          <h1 className="mx-auto mt-5 max-w-3xl animate-fade-up text-[2.6rem] font-semibold leading-[1.03] tracking-[-0.045em] sm:text-[4rem]">
            Work that <span className="text-gradient">runs in the real world.</span>
          </h1>
          <p className="lead mx-auto mt-6 max-w-2xl">
            The problem, what was built, the features and the engineering behind each project. Screenshots come from the
            live product or, where labelled, a local demo with sample data.
          </p>
        </div>
      </header>

      <div className="container-page pb-28 pt-12">
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.slug} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 2) * 80}ms` }} className="group relative min-w-0">
              <div className="card card-hover h-full p-5 sm:p-6">
                <ProjectVisual project={p} priority={i < 2} sizes="(min-width: 768px) 560px, 100vw" />
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <StatusBadge status={p.status} />
                  <span className="text-[0.82rem] font-medium text-muted">{p.kind}</span>
                </div>
                <h2 className="mt-3 text-[1.45rem] font-semibold leading-snug tracking-[-0.025em]">
                  <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-brand">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-body">{p.summary}</p>
                <p className="mt-5 inline-flex items-center gap-2 text-[0.9rem] font-medium text-ink">
                  Read case study <Arrow />
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
