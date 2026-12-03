import type { Project } from "@/lib/data";

/**
 * Covers for projects without a public screenshot (private data, or a mobile app
 * with no hosted screens). These are explicit diagrams of how the system works —
 * never mock screenshots.
 */
export default function CoverArt({ project, compact = false, className = "" }: { project: Project; compact?: boolean; className?: string }) {
  const steps = FLOWS[project.slug] ?? [project.title];
  return (
    <figure
      aria-label={`${project.title}: diagram of how the system works`}
      className={`relative flex w-full min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-night text-white ${
        compact ? "h-full p-3" : "min-h-[17rem] gap-6 p-6 sm:aspect-[16/11] sm:min-h-0 sm:p-8"
      } ${className}`}
    >
      <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
      <div aria-hidden className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand/40 blur-[90px]" />
      <div className="relative flex items-center justify-between">
        <span className={`font-mono uppercase tracking-[0.14em] text-[#8EA2FF] ${compact ? "text-[0.55rem]" : "text-[0.68rem]"}`}>How it works</span>
        {!compact && <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-[0.62rem] text-night-text">diagram</span>}
      </div>
      <ol className={`relative mt-auto grid ${compact ? "grid-cols-2 gap-1.5" : "grid-cols-2 gap-2.5 sm:grid-cols-3"}`}>
        {steps.map((s, i) => (
          <li
            key={s}
            className={`flex items-center gap-2 rounded-lg border ${
              i === steps.length - 1 ? "border-brand bg-brand text-white" : "border-white/10 bg-white/[0.06] text-white"
            } ${compact ? "px-2 py-1.5 text-[0.62rem]" : "px-3 py-2.5 text-[0.8rem]"} font-medium leading-tight`}
          >
            <span className={`font-mono ${i === steps.length - 1 ? "text-white/80" : "text-[#8EA2FF]"}`}>{String(i + 1).padStart(2, "0")}</span>
            {s}
          </li>
        ))}
      </ol>
    </figure>
  );
}

const FLOWS: Record<string, string[]> = {
  "sk-web-studio-lead-engine": ["Sourced lead", "Duplicate check", "Fact-based score", "Website audit", "Personal draft", "Owner approval"],
  spicevilla: ["Customer orders", "Admin accepts", "Rider delivers", "Shared order state", "Stripe payment", "Firebase back end"],
};
