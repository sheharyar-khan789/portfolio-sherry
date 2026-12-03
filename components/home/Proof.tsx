import { stats } from "@/lib/data";
import CountUp from "../CountUp";

const CLIENTS = [
  { name: "Allied School", sub: "Dhoria Campus" },
  { name: "Italian Shoes", sub: "Footwear retail" },
  { name: "Master Photos", sub: "Photo & film studio" },
  { name: "Mr. Foodie", sub: "Restaurant" },
  { name: "AutoFixHub", sub: "Automotive knowledge" },
  { name: "PK Electricity", sub: "Public utility tool" },
  { name: "SpiceVilla", sub: "Food ordering app" },
];

export default function Proof() {
  return (
    <section aria-label="Clients and proof points" className="border-y border-line bg-canvas/60">
      <div className="container-page py-12">
        <p className="text-center text-[0.82rem] font-medium text-muted">
          Software delivered for schools, retailers, studios and restaurants
        </p>
        <div className="mask-x mt-7 overflow-hidden">
          <ul className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
            {[...CLIENTS, ...CLIENTS].map((c, i) => (
              <li
                key={i}
                aria-hidden={i >= CLIENTS.length || undefined}
                className="flex min-w-[13rem] items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 shadow-card"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-[0.72rem] font-semibold text-white">
                  {c.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-[0.95rem] font-semibold text-ink">{c.name}</span>
                  <span className="block text-[0.75rem] text-muted">{c.sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line bg-white">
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
