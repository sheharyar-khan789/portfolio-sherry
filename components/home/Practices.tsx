import Link from "next/link";
import { practices } from "@/lib/data";
import { Arrow, SectionHeader } from "../ui";

// The checks defined in the Allied repository's GitHub Actions workflow (.github/workflows/security.yml).
const CI_STEPS = [
  { cmd: "npm run typecheck", label: "TypeScript, strict mode" },
  { cmd: "npm run lint", label: "ESLint" },
  { cmd: "npm test", label: "Module test suites" },
  { cmd: "npm run test:security", label: "Security regression tests" },
  { cmd: "npm run test:teacher-scoping", label: "Role and data-scope tests" },
  { cmd: "firebase emulators:exec …", label: "Firestore & Storage rules tests" },
  { cmd: "npm audit --omit=dev", label: "Dependency audit (advisory)" },
];

export default function Practices() {
  return (
    <section aria-labelledby="practices-title" className="section relative overflow-hidden bg-night text-night-text">
      <div aria-hidden className="bg-grid-dark mask-fade absolute inset-0" />
      <div aria-hidden className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-brand/25 blur-[130px]" />
      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeader
              dark
              id="practices-title"
              eyebrow="Engineering standards"
              title="Built like it matters — because it holds your data."
              intro="Business systems hold people's records, money and access. These standards are applied on every project and are visible in the case studies."
            />
            <Link data-reveal href="/work/allied-school-management-system#engineering" className="group mt-8 inline-flex items-center gap-2 text-[0.95rem] font-medium text-white">
              Read the engineering notes for Allied <Arrow />
            </Link>
          </div>

          {/* What runs on every push — taken from the real CI workflow */}
          <div data-reveal className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1424] shadow-2xl">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="ml-2 font-mono text-[0.72rem] text-night-text">allied-sms · .github/workflows/security.yml</span>
            </div>
            <ul className="space-y-1 p-4 font-mono text-[0.8rem] sm:p-5">
              {CI_STEPS.map((s) => (
                <li key={s.cmd} className="flex items-center justify-between gap-4 rounded-lg px-3 py-2 hover:bg-white/[0.03]">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="text-emerald-400">✓</span>
                    <span className="truncate text-white">{s.cmd}</span>
                  </span>
                  <span className="hidden shrink-0 text-night-text sm:block">{s.label}</span>
                </li>
              ))}
            </ul>
            <p className="border-t border-white/10 px-5 py-3 font-mono text-[0.7rem] text-night-text">Runs on every push and pull request</p>
          </div>
        </div>

        <ol className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {practices.map((p, i) => (
            <li key={p.title} data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 70}ms` }} className="bg-night p-7">
              <p className="font-mono text-[0.75rem] text-[#8EA2FF]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-[1.1rem] font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-[0.93rem] leading-relaxed">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
