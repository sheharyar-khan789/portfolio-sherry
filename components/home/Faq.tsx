import Link from "next/link";
import { faqs } from "@/lib/data";
import { Arrow, SectionHeader } from "../ui";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader id="faq-title" eyebrow="FAQ" title="Questions companies ask first." intro="Anything else — ask directly. You'll get a straight answer, including when the answer is no." />
          <Link data-reveal href="/#contact" className="btn-secondary group mt-8">
            Ask a question <Arrow />
          </Link>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} data-reveal style={{ ["--reveal-delay" as string]: `${i * 50}ms` }} className="card group open:shadow-lift">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left text-[1.02rem] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-transform duration-300 group-open:rotate-45 group-open:border-brand group-open:text-brand"
                >
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M8 3v10M3 8h10" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="px-6 pb-6 text-[0.98rem] leading-relaxed text-body">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
