import { education, experience, profile, skillGroups } from "@/lib/data";
import TechLogo from "../TechLogo";
import { Arrow, SectionHeader } from "../ui";

export default function About() {
  const facts = [
    { k: "Based in", v: profile.location },
    { k: "Works with", v: "Clients worldwide, remotely" },
    { k: "Education", v: `${education.degree}, CGPA ${education.cgpa}` },
    { k: "Languages", v: "English, Urdu" },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="section bg-canvas">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
          {/* Profile card */}
          <aside data-reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="card overflow-hidden">
              <div className="relative h-28 overflow-hidden bg-night">
                <div aria-hidden className="bg-grid-dark absolute inset-0" />
                <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/50 blur-[60px]" />
              </div>
              <div className="px-6 pb-6">
                <div className="relative z-10 -mt-10 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-gradient-to-br from-brand to-brand-violet text-[1.6rem] font-semibold tracking-tight text-white shadow-float">
                  SK
                </div>
                <p className="mt-4 text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">{profile.name}</p>
                <p className="text-[0.95rem] text-muted">
                  {profile.role} · Founder, {profile.brand}
                </p>
                <dl className="mt-6 divide-y divide-line border-y border-line">
                  {facts.map((f) => (
                    <div key={f.k} className="flex justify-between gap-4 py-3 text-[0.9rem]">
                      <dt className="text-muted">{f.k}</dt>
                      <dd className="text-right font-medium text-ink">{f.v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 grid grid-cols-2 gap-2">
                  <a href={profile.resumeUrl} className="btn-primary min-h-[2.6rem] px-4 text-[0.88rem]">
                    Download CV
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary min-h-[2.6rem] px-4 text-[0.88rem]">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </aside>

          <div>
            <SectionHeader id="about-title" eyebrow="About" title="One developer, accountable for the whole system." />
            <div data-reveal className="lead mt-6 space-y-5">
              <p>
                I&apos;m {profile.name}, a full-stack developer from Pakistan working as {profile.brand}. I studied
                Information Technology at the {education.institution}, and I build software for organisations that
                need more than a brochure website.
              </p>
              <p>
                That has meant a school platform that runs admissions, attendance, exams and fees with separate
                portals for staff, students and parents; a wedding venue&apos;s booking, payments and event-operations
                system; an online store whose prices can&apos;t be tampered with in the browser; and an internal
                system that qualifies leads on evidence rather than guesswork.
              </p>
              <p>
                I care about what matters after launch — who can see what, whether the numbers are right, whether
                it&apos;s tested, and whether someone else can maintain it.
              </p>
            </div>

            <h3 data-reveal className="mt-14 text-[1.3rem] font-semibold tracking-[-0.02em]">Experience and education</h3>
            <ol className="mt-6 space-y-4">
              {[
                ...experience,
                { period: education.period, title: education.degree, org: education.institution, body: `CGPA ${education.cgpa}.` },
              ].map((e, i) => (
                <li key={e.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 60}ms` }} className="card grid gap-1 p-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <p className="font-mono text-[0.78rem] text-brand">{e.period}</p>
                  <div>
                    <p className="font-semibold text-ink">{e.title}</p>
                    <p className="text-[0.9rem] text-muted">{e.org}</p>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-body">{e.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Skills */}
        <div id="skills" className="mt-24 scroll-mt-28">
          <SectionHeader eyebrow="Technical skills" title="The stack behind the work." center />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((g, i) => (
              <div key={g.title} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }} className="card p-6">
                <h3 className="text-[1rem] font-semibold">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s}>
                      <TechLogo name={s} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p data-reveal className="mt-10 text-center">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-[0.95rem] font-medium text-brand">
              Browse the public repositories on GitHub <Arrow />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
