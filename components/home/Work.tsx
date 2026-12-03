import Link from "next/link";
import Image from "next/image";
import { projects, type Project } from "@/lib/data";
import ScreenTabs, { type TabShot } from "../ScreenTabs";
import CoverArt from "../CoverArt";
import TechLogo from "../TechLogo";
import { Arrow, BrowserFrame, Check, ExternalArrow, PhoneFrame, SectionHeader, StatusBadge } from "../ui";

export function alliedTabs(p: Project): TabShot[] {
  const label = (src: string) =>
    /admin\.webp$/.test(src)
      ? "Admin panel"
      : /login/.test(src)
      ? "Sign-in"
      : /classes/.test(src)
      ? "Classes"
      : /attendance/.test(src)
      ? "Attendance"
      : /fees/.test(src)
      ? "Fees"
      : "Screen";
  const first = p.tier === "flagship" ? "Dashboard" : "Website";
  return [{ ...p.cover!, label: first }, ...p.gallery.map((g) => ({ ...g, label: label(g.src) }))];
}

export default function Work() {
  const flagship = projects.find((p) => p.tier === "flagship")!;
  const featured = projects.filter((p) => p.tier === "featured");
  const more = projects.filter((p) => p.tier === "more");

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            id="work-title"
            eyebrow="Selected work"
            title={
              <>
                Real products. <span className="text-muted">Live, tested and documented.</span>
              </>
            }
            intro="Every project links to a live deployment, a public repository or a downloadable build — and each case study states exactly where its features were verified."
          />
          <Link href="/work" data-reveal className="btn-secondary group">
            All case studies <Arrow />
          </Link>
        </div>

        {/* Flagship */}
        <article data-reveal className="relative mt-16 overflow-hidden rounded-[1.75rem] bg-night p-6 text-night-text sm:p-10 lg:p-12">
          <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
          <div aria-hidden className="absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand/30 blur-[120px]" />
          <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div className="flex min-w-0 flex-col">
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={flagship.status} dark />
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#8EA2FF]">Flagship case study</span>
              </div>
              <h3 className="mt-5 text-[1.9rem] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[2.4rem]">{flagship.title}</h3>
              <p className="mt-4 text-[1.02rem] leading-relaxed">{flagship.summary}</p>
              <ul className="mt-7 space-y-3 text-[0.95rem] text-white">
                {[
                  "Admin, teacher, student and parent portals behind one sign-in",
                  "Attendance, timetables, exams, report cards, fees and payroll",
                  "AI timetable import from a photo, with a human review step",
                  "Server-enforced access, emulator-tested security rules and CI",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/25 text-[0.7rem] text-[#B9C6FF]">
                      ✓
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technology">
                {flagship.stack.slice(0, 5).map((s) => (
                  <li key={s}>
                    <TechLogo name={s} dark />
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-9">
                <Link href={`/work/${flagship.slug}`} className="btn btn-brand group">
                  Read the case study <Arrow />
                </Link>
                <a href={flagship.links[0].href} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                  Open live system <ExternalArrow />
                </a>
              </div>
            </div>
            <div className="min-w-0">
              <ScreenTabs shots={alliedTabs(flagship)} dark sizes="(min-width: 1024px) 640px, 100vw" />
            </div>
          </div>
        </article>

        {/* Featured showcases */}
        <div className="mt-8 space-y-8">
          {featured.map((p, i) => (
            <Showcase key={p.slug} project={p} flip={i % 2 === 1} />
          ))}
        </div>

        {/* More */}
        <div className="mt-24">
          <div data-reveal className="flex items-end justify-between gap-4">
            <h3 className="text-[1.6rem] font-semibold tracking-[-0.03em]">More projects</h3>
          </div>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {more.map((p, i) => (
              <li
                key={p.slug}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
                className={`group relative min-w-0 ${more.length === 5 ? (i < 2 ? "lg:col-span-3" : "lg:col-span-2") : "lg:col-span-2"}`}
              >
                <div className="card card-hover h-full overflow-hidden">
                  <div className="relative aspect-[16/11] overflow-hidden border-b border-line bg-canvas">
                    {p.cover ? (
                      <Image
                        src={p.cover.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="absolute inset-0 p-3">
                        <CoverArt project={p} compact />
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-[0.78rem] font-medium text-muted">{p.kind}</p>
                    <h4 className="mt-1.5 text-[1.1rem] font-semibold">
                      <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-brand">
                        {p.title}
                      </Link>
                    </h4>
                    <p className="mt-2 line-clamp-3 text-[0.9rem] leading-relaxed text-body">{p.summary}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Showcase({ project: p, flip }: { project: Project; flip: boolean }) {
  return (
    <article data-reveal className="group card relative overflow-hidden">
      <div className={`grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-12 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="relative min-w-0">
          <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(closest-side,rgba(47,84,235,0.10),transparent)]" />
          <div className="relative">
            {p.cover ? (
              <>
                <BrowserFrame shot={p.cover} sizes="(min-width: 1024px) 560px, 100vw" className="transition-transform duration-500 group-hover:-translate-y-1" />
                {p.mobile && (
                  <PhoneFrame
                    shot={p.mobile}
                    className={`absolute -bottom-8 hidden w-[120px] sm:block lg:w-[140px] ${flip ? "-left-4" : "-right-4"}`}
                    sizes="140px"
                  />
                )}
              </>
            ) : (
              <CoverArt project={p} />
            )}
          </div>
        </div>
        <div className={`min-w-0 ${p.mobile ? "pt-4 sm:pt-6 lg:pt-0" : ""}`}>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={p.status} />
            <span className="text-[0.82rem] font-medium text-muted">{p.kind}</span>
          </div>
          <h3 className="mt-4 text-[1.7rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2rem]">
            <Link href={`/work/${p.slug}`} className="hover:text-brand">
              {p.title}
            </Link>
          </h3>
          <p className="mt-4 text-[1rem] leading-relaxed text-body">{p.summary}</p>
          {p.highlights && (
            <ul className="mt-6 space-y-2.5">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-[0.95rem] font-medium text-ink">
                  <Check /> {h}
                </li>
              ))}
            </ul>
          )}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology">
            {p.stack.slice(0, 4).map((s) => (
              <li key={s}>
                <TechLogo name={s} />
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/work/${p.slug}`} className="btn-primary group">
              View case study <Arrow />
            </Link>
            {p.links.find((l) => l.kind === "live") && (
              <a href={p.links.find((l) => l.kind === "live")!.href} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Live site <ExternalArrow />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
