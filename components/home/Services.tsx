import Link from "next/link";
import { services } from "@/lib/data";
import { Arrow, IconTile, SectionHeader } from "../ui";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section relative overflow-hidden bg-canvas">
      <div aria-hidden className="bg-grid mask-fade absolute inset-0 opacity-70" />
      <div className="container-page relative">
        <SectionHeader
          id="services-title"
          eyebrow="Services · SK Web Studio"
          center
          title={
            <>
              Everything a growing business needs, <span className="text-gradient">from one partner.</span>
            </>
          }
          intro="Build the platform, automate the busywork and bring in qualified leads — with one accountable developer from first call to long-term support."
        />

        <ul className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }}
              className={`card card-hover group relative flex flex-col p-7 ${s.wide ? "lg:col-span-2" : ""}`}
            >
              <IconTile name={s.icon} />
              <h3 className="mt-6 text-[1.3rem] font-semibold tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-2.5 text-[0.97rem] leading-relaxed text-body">{s.outcome}</p>
              <ul className={`mt-5 grid gap-x-6 gap-y-2 text-[0.9rem] text-ink ${s.wide ? "sm:grid-cols-2" : ""}`}>
                {s.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              {s.evidence && (
                <Link href={`/work/${s.evidence.slug}`} className="group/link mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.88rem] font-medium text-brand">
                  {s.evidence.label} <Arrow />
                </Link>
              )}
            </li>
          ))}
          <li data-reveal className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-night p-7 text-night-text">
            <div aria-hidden className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-brand/40 blur-[80px]" />
            <div className="relative">
              <h3 className="text-[1.3rem] font-semibold tracking-[-0.02em] text-white">Not sure what you need?</h3>
              <p className="mt-2.5 text-[0.97rem] leading-relaxed">
                Describe the problem. You&apos;ll get an honest recommendation — including when a simpler solution is
                the better one.
              </p>
            </div>
            <Link href="/#contact" className="btn-brand group relative mt-8 self-start">
              Get a recommendation <Arrow />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
