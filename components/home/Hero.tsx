import Link from "next/link";
import { getProject, profile } from "@/lib/data";
import TechLogo from "../TechLogo";
import { Arrow, BrowserFrame, PhoneFrame } from "../ui";

export default function Hero() {
  const allied = getProject("allied-school-management-system")!;
  const shoes = getProject("italian-shoes")!;
  const power = getProject("pakistan-electricity-calculator")!;

  return (
    <section aria-labelledby="hero-title" className="relative -mt-[4.25rem] overflow-hidden pt-[4.25rem]">
      {/* Background: faint grid + soft brand light */}
      <div aria-hidden className="bg-grid mask-fade pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-10rem] h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(47,84,235,0.16),transparent)]" />

      <div className="container-page relative pt-16 text-center sm:pt-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 py-1.5 pl-2 pr-4 text-[0.82rem] text-body shadow-card backdrop-blur">
            <span className="flex items-center gap-1.5 rounded-full bg-live-soft px-2 py-0.5 text-[0.75rem] font-medium text-live">
              <span className="h-1.5 w-1.5 animate-pulse2 rounded-full bg-live" />
              Available
            </span>
            Taking on new projects<span className="hidden sm:inline"> · Remote, worldwide</span>
          </span>
        </div>

        <h1
          id="hero-title"
          className="mx-auto mt-7 max-w-4xl animate-fade-up text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] [animation-delay:80ms] sm:text-[4rem] lg:text-[4.75rem]"
        >
          I build web platforms your business can <span className="text-gradient">run on.</span>
        </h1>

        <p className="lead mx-auto mt-6 max-w-2xl animate-fade-up [animation-delay:160ms]">
          {profile.name} — full-stack developer and founder of {profile.brand}. Multi-role management systems,
          e-commerce and AI automation, designed, built, tested and supported end to end.
        </p>

        <div className="mt-9 flex animate-fade-up flex-wrap items-center justify-center gap-3 [animation-delay:240ms]">
          <Link href="/#contact" className="btn-brand group">
            Start a project <Arrow />
          </Link>
          <Link href="/#work" className="btn-secondary">
            View case studies
          </Link>
        </div>

        <ul className="mt-9 flex animate-fade-up flex-wrap items-center justify-center gap-2 [animation-delay:320ms]" aria-label="Core technologies">
          {["Next.js", "TypeScript", "React", "Firebase", "Python"].map((t) => (
            <li key={t}>
              <TechLogo name={t} />
            </li>
          ))}
        </ul>
      </div>

      {/* Product composition — all real screenshots */}
      <div className="container-page relative mt-16 pb-8 sm:mt-20">
        <div className="relative mx-auto max-w-5xl animate-fade-up [animation-delay:360ms]">
          <BrowserFrame shot={allied.cover!} priority sizes="(min-width: 1024px) 1000px, 100vw" />

          <PhoneFrame
            shot={shoes.mobile!}
            priority
            className="absolute -bottom-10 -right-3 hidden w-[150px] rotate-[3deg] sm:block lg:-right-16 lg:w-[190px]"
            sizes="190px"
          />
          <PhoneFrame
            shot={power.mobile!}
            className="absolute -bottom-14 -left-16 hidden w-[170px] -rotate-[4deg] lg:block"
            sizes="170px"
          />

          {/* Fact cards anchored to the composition */}
          <div className="absolute -left-10 top-16 hidden w-60 rounded-xl border border-line bg-white/95 p-4 text-left shadow-float backdrop-blur lg:block">
            <p className="flex items-center gap-2 text-[0.75rem] font-medium text-live">
              <span className="h-1.5 w-1.5 animate-pulse2 rounded-full bg-live" /> Live in production
            </p>
            <p className="mt-1.5 text-[0.9rem] font-semibold leading-snug text-ink">Allied School Management System</p>
            <p className="mt-1 font-mono text-[0.7rem] text-muted">dhoriacampus.com</p>
          </div>
          <div className="absolute -right-8 top-10 hidden w-56 rounded-xl border border-line bg-white/95 p-4 text-left shadow-float backdrop-blur lg:block">
            <p className="text-[0.75rem] font-medium text-brand">Built in</p>
            <ul className="mt-2 space-y-1.5 text-[0.82rem] text-ink">
              <li className="flex gap-2"><span className="text-brand">✓</span> 4 role-based portals</li>
              <li className="flex gap-2"><span className="text-brand">✓</span> Emulator-tested security rules</li>
              <li className="flex gap-2"><span className="text-brand">✓</span> Automated tests in CI</li>
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-16 max-w-5xl text-center text-xs text-muted sm:mt-20">
          Allied admin dashboard shown with sample data from a local demo · phones show the live Italian Shoes and
          Pakistan Electricity Calculator sites
        </p>
      </div>
    </section>
  );
}
