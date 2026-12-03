import { engagementModels, processSteps } from "@/lib/data";
import { SectionHeader } from "../ui";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section">
      <div className="container-page">
        <SectionHeader
          id="process-title"
          eyebrow="How a project runs"
          center
          title="From first call to long-term support."
          intro="A simple, written process — so you always know what is happening, what it costs and what comes next."
        />

        <ol className="relative mt-16 grid gap-6 lg:grid-cols-5 lg:gap-4">
          <span aria-hidden className="absolute left-[10%] right-[10%] top-6 hidden h-px bg-gradient-to-r from-transparent via-line-strong to-transparent lg:block" />
          {processSteps.map((s, i) => (
            <li key={s.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }} className="relative flex gap-5 lg:block lg:text-center">
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-white text-[0.95rem] font-semibold text-ink shadow-card lg:mx-auto">
                {i + 1}
              </span>
              <div className="lg:mt-6">
                <h3 className="text-[1.08rem] font-semibold">{s.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {engagementModels.map((m, i) => (
            <div key={m.title} data-reveal style={{ ["--reveal-delay" as string]: `${i * 80}ms` }} className="rounded-2xl border border-line bg-canvas p-7">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-brand">Engagement {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-[1.2rem] font-semibold">{m.title}</h3>
              <p className="mt-2 text-[0.94rem] leading-relaxed text-body">{m.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
