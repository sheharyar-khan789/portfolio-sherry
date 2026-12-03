import Link from "next/link";
import { stats } from "@/lib/data";
import CountUp from "../CountUp";

// Organisations and products the work was delivered for — each links to its case study.
const CLIENTS = [
  { name: "Allied School", sub: "Dhoria Campus", slug: "allied-school-management-system" },
  { name: "Sadiq Pearl", sub: "Marquee", slug: "sadiq-pearl-marquee" },
  { name: "Italian Shoes", sub: "Footwear retail", slug: "italian-shoes" },
  { name: "Master Photos", sub: "Photo & film studio", slug: "master-photos" },
  { name: "Mr. Foodie", sub: "Restaurant", slug: "mr-foodie" },
  { name: "AutoFixHub", sub: "Automotive", slug: "autofixhub" },
];

export default function Proof() {
  return (
    <section aria-label="Clients and proof points" className="border-y border-line">
      <div className="container-page py-10">
        <p className="text-center text-[0.8rem] font-medium uppercase tracking-[0.14em] text-muted">Built for</p>
        <ul className="mt-6 grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {CLIENTS.map((c) => (
            <li key={c.name} className="text-center">
              <Link href={`/work/${c.slug}`} className="group inline-block">
                <span className="block text-[1.15rem] font-semibold tracking-[-0.02em] text-ink/80 transition-colors group-hover:text-ink">
                  {c.name}
                </span>
                <span className="block text-[0.78rem] text-muted">{c.sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line bg-canvas/50">
        <dl className="container-page grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              className={`px-2 py-9 sm:px-6 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l" : ""
              }`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <p className="text-[2.6rem] font-semibold leading-none tracking-[-0.04em] text-ink sm:text-[3.2rem]">
                  <CountUp value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-3 text-[0.95rem] font-medium text-ink">{s.label}</p>
                <p className="mt-1 text-[0.82rem] text-muted">{s.note}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
