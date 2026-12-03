import { commitments } from "@/lib/data";
import { IconTile, SectionHeader } from "../ui";

export default function Trust() {
  return (
    <section aria-labelledby="trust-title" className="section">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              id="trust-title"
              eyebrow="Why companies work with me"
              title="A partner you can hand the important work to."
              intro="Clear agreements, visible progress and software you fully own. This is how every engagement runs."
            />
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {commitments.map((c, i) => (
              <li key={c.title} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 2) * 80}ms` }} className="card card-hover p-6">
                <IconTile name={c.icon} />
                <h3 className="mt-5 text-[1.1rem] font-semibold tracking-[-0.015em]">{c.title}</h3>
                <p className="mt-2 text-[0.94rem] leading-relaxed text-body">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
