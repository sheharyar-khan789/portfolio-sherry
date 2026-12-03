import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, profile, projects, siteConfig } from "@/lib/data";
import JsonLd from "@/components/JsonLd";
import CoverArt from "@/components/CoverArt";
import ScreenTabs from "@/components/ScreenTabs";
import TechLogo from "@/components/TechLogo";
import { alliedTabs } from "@/components/home/Work";
import { Arrow, BrowserFrame, Check, ExternalArrow, PhoneFrame, StatusBadge } from "@/components/ui";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  const title = `${p.title} — case study`;
  const images = p.cover ? [{ url: p.cover.src, width: p.cover.width, height: p.cover.height, alt: p.cover.alt }] : undefined;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { type: "article", url: `/work/${p.slug}`, title, description: p.summary, ...(images ? { images } : {}) },
    twitter: { card: "summary_large_image", title, description: p.summary, ...(images ? { images: [images[0].url] } : {}) },
  };
}

export default function CaseStudy({ params }: Props) {
  const p = getProject(params.slug);
  if (!p) notFound();

  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length];

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: p.title,
      description: p.summary,
      url: `${siteConfig.url}/work/${p.slug}`,
      dateCreated: p.year.slice(0, 4),
      creator: { "@type": "Person", name: profile.name, url: siteConfig.url },
      keywords: p.stack.join(", "),
      ...(p.cover ? { image: `${siteConfig.url}${p.cover.src}` } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Work", item: `${siteConfig.url}/work` },
        { "@type": "ListItem", position: 3, name: p.title, item: `${siteConfig.url}/work/${p.slug}` },
      ],
    },
  ];

  const meta = [
    { label: "Type", value: p.kind },
    { label: "Role", value: p.role },
    { label: "Year", value: p.year },
    { label: p.client ? "Client" : "Status", value: p.client ?? p.status },
  ];

  const tabbed = Boolean(p.cover && p.gallery.length > 0);

  return (
    <article>
      <JsonLd data={structuredData} />

      {/* Hero */}
      <header className="relative -mt-[4.25rem] overflow-hidden pt-[4.25rem]">
        <div aria-hidden className="bg-grid mask-fade pointer-events-none absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-12rem] h-[30rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,84,235,0.14),transparent)]" />
        <div className="container-page relative pb-14 pt-12 sm:pt-16">
          <nav aria-label="Breadcrumb" className="text-[0.88rem] text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/work" className="hover:text-ink">
                  Case studies
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">
                {p.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-3">
            <StatusBadge status={p.status} />
            <span className="text-[0.88rem] font-medium text-muted">{p.kind}</span>
          </div>
          <h1 className="mt-5 max-w-4xl animate-fade-up text-[2.5rem] font-semibold leading-[1.03] tracking-[-0.045em] [animation-delay:80ms] sm:text-[3.6rem] lg:text-[4.2rem]">
            {p.title}
          </h1>
          <p className="lead mt-6 max-w-3xl animate-fade-up [animation-delay:160ms]">{p.summary}</p>

          <div className="mt-9 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:240ms]">
            {p.links.map((l) =>
              l.kind === "download" ? (
                <a key={l.href} href={l.href} download className="btn-brand">
                  {l.label}
                </a>
              ) : (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={l.kind === "live" ? "btn-brand" : "btn-secondary"}>
                  {l.label} <ExternalArrow />
                </a>
              )
            )}
            {p.privateNote && (
              <p className="flex max-w-xl items-start gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-[0.9rem] text-body shadow-card">
                <span aria-hidden className="mt-0.5 text-brand">🔒</span>
                {p.privateNote}
              </p>
            )}
          </div>

          <dl className="mt-14 grid overflow-hidden rounded-2xl border border-line bg-white shadow-card sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((m, i) => (
              <div key={m.label} className={`p-5 ${i > 0 ? "border-t border-line sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""} ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} border-line`}>
                <dt className="text-[0.78rem] font-medium uppercase tracking-[0.1em] text-muted">{m.label}</dt>
                <dd className="mt-1.5 text-[0.95rem] font-medium text-ink">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Visual */}
      <div className="container-page">
        <div className="relative mx-auto max-w-6xl">
          {tabbed ? (
            <div className="rounded-[1.75rem] bg-night p-4 sm:p-8">
              <ScreenTabs shots={alliedTabs(p)} dark priority sizes="(min-width: 1216px) 1100px, 100vw" />
            </div>
          ) : p.cover ? (
            <figure className="relative pb-6">
              <BrowserFrame shot={p.cover} priority sizes="(min-width: 1216px) 1100px, 100vw" />
              {p.mobile && <PhoneFrame shot={p.mobile} priority className="absolute -bottom-4 right-4 hidden w-[180px] sm:block lg:-right-10 lg:w-[220px]" sizes="220px" />}
              <figcaption className="mt-4 text-[0.82rem] text-muted">{p.cover.caption}</figcaption>
            </figure>
          ) : (
            <CoverArt project={p} />
          )}
        </div>
      </div>

      {/* Problem / solution */}
      <section aria-label="Problem and solution" className="container-page mt-20 grid gap-5 sm:mt-24 lg:grid-cols-2">
        <div data-reveal className="card p-8 sm:p-10">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#C2410C]">The problem</p>
          <p className="mt-4 text-[1.08rem] leading-relaxed text-ink">{p.problem}</p>
        </div>
        <div data-reveal style={{ ["--reveal-delay" as string]: "80ms" }} className="relative overflow-hidden rounded-2xl bg-night p-8 text-night-text sm:p-10">
          <div aria-hidden className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand/40 blur-[90px]" />
          <p className="relative font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#8EA2FF]">What I built</p>
          <p className="relative mt-4 text-[1.08rem] leading-relaxed text-white">{p.solution}</p>
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features" className="container-page mt-24">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Features</p>
            <h2 id="features" className="h-section mt-4">
              What it does
            </h2>
          </div>
          <p className="max-w-sm text-[0.9rem] text-muted">{p.verifiedBy}</p>
        </div>
        <div className={`mt-10 grid gap-5 ${p.features.length > 1 ? "md:grid-cols-2" : ""} ${p.features.length === 3 || p.features.length > 4 ? "xl:grid-cols-3" : ""}`}>
          {p.features.map((g, i) => (
            <div key={g.title} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }} className="card p-7">
              <h3 className="text-[1.1rem] font-semibold">{g.title}</h3>
              <ul className={`mt-5 space-y-3 ${p.features.length === 1 ? "sm:grid sm:grid-cols-2 sm:gap-x-8 sm:space-y-0 sm:gap-y-3" : ""}`}>
                {g.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-body">
                    <Check className="mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering + stack */}
      <section className="container-page mt-24 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        {p.engineering ? (
          <div id="engineering" data-reveal className="relative scroll-mt-28 overflow-hidden rounded-2xl bg-night p-8 text-night-text sm:p-10">
            <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-50" />
            <div className="relative">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#8EA2FF]">Engineering notes</p>
              <h2 className="mt-3 text-[1.6rem] font-semibold tracking-[-0.03em] text-white">How it&apos;s built</h2>
              <ol className="mt-7 space-y-5">
                {p.engineering.map((e, i) => (
                  <li key={e} className="grid grid-cols-[2.25rem_1fr] gap-2 text-[0.96rem] leading-relaxed">
                    <span className="font-mono text-[0.8rem] text-[#8EA2FF]">{String(i + 1).padStart(2, "0")}</span>
                    {e}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : (
          <div data-reveal className="card p-8 sm:p-10">
            <p className="eyebrow">Outcome</p>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-ink">{p.solution}</p>
          </div>
        )}
        <div className="space-y-5">
          <div data-reveal className="card p-7">
            <h2 className="text-[1.1rem] font-semibold">Technology</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s}>
                  <TechLogo name={s} />
                </li>
              ))}
            </ul>
          </div>
          {p.outcome && (
            <div data-reveal className="card p-7">
              <h2 className="text-[1.1rem] font-semibold">Where it stands</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-body">{p.outcome}</p>
            </div>
          )}
          <div data-reveal className="rounded-2xl border border-brand/20 bg-brand-soft p-7">
            <h2 className="text-[1.1rem] font-semibold">Need something similar?</h2>
            <p className="mt-2 text-[0.93rem] leading-relaxed text-body">Tell me what you&apos;re trying to solve and I&apos;ll suggest a sensible first step.</p>
            <Link href="/#contact" className="btn-brand group mt-5 w-full">
              Start a project <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Next project */}
      <div className="container-page my-24">
        <Link href={`/work/${next.slug}`} data-reveal className="group card card-hover flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">Next case study</p>
            <p className="mt-2 text-[1.8rem] font-semibold tracking-[-0.035em] text-ink group-hover:text-brand sm:text-[2.2rem]">{next.title}</p>
            <p className="mt-1 text-[0.95rem] text-muted">{next.kind}</p>
          </div>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white transition-transform group-hover:translate-x-1">
            <Arrow />
          </span>
        </Link>
      </div>
    </article>
  );
}
