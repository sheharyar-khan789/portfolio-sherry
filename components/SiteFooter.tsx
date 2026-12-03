import Link from "next/link";
import { profile, projects, whatsappLink } from "@/lib/data";
import { Arrow } from "./ui";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-night text-night-text">
      <div aria-hidden className="bg-grid-dark mask-fade absolute inset-0 opacity-60" />
      <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand/25 blur-[120px]" />

      <div className="container-page relative">
        {/* Closing call to action */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-night-line py-16 sm:py-20 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#8EA2FF]">Have a project in mind?</p>
            <p className="mt-4 text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[2.9rem]">
              Let&apos;s build something your team will rely on every day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/#contact" className="btn-brand group">
              Start a project <Arrow />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
              WhatsApp me
            </a>
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[0.78rem] font-semibold text-ink">
                SK
              </span>
              <span className="font-semibold text-white">{profile.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              {profile.role} and founder of {profile.brand}. Web platforms, e-commerce and automation, built properly.
            </p>
          </div>
          <FooterCol title="Work">
            {projects.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}`} className="hover:text-white">
                  {p.title}
                </Link>
              </li>
            ))}
          </FooterCol>
          <FooterCol title="Contact">
            <li>
              <a href={`mailto:${profile.email}`} className="break-all hover:text-white">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp {profile.phone}
              </a>
            </li>
            <li>{profile.location}</li>
          </FooterCol>
          <FooterCol title="Profiles">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                LinkedIn
              </a>
            </li>
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="flex flex-col gap-2 border-t border-night-line py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name} · {profile.brand}
          </p>
          <p className="flex gap-5">
            <Link href="/work" className="hover:text-white">
              All case studies
            </Link>
            <a href={profile.resumeUrl} className="hover:text-white">
              CV (PDF)
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}
