import type { IconType } from "react-icons";
import {
  SiAnthropic,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPlaywright,
  SiPostgresql,
  SiPowerbi,
  SiPrisma,
  SiPython,
  SiReact,
  SiResend,
  SiSqlite,
  SiStripe,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiVite,
  SiZod,
} from "react-icons/si";

// Brand colours from simple-icons; dark logos use ink.
const MAP: { match: RegExp; Icon: IconType; color: string }[] = [
  { match: /^next/i, Icon: SiNextdotjs, color: "#000000" },
  { match: /typescript/i, Icon: SiTypescript, color: "#3178C6" },
  { match: /javascript/i, Icon: SiJavascript, color: "#E5C500" },
  { match: /react/i, Icon: SiReact, color: "#149ECA" },
  { match: /firebase|firestore/i, Icon: SiFirebase, color: "#F5A100" },
  { match: /tailwind/i, Icon: SiTailwindcss, color: "#06B6D4" },
  { match: /python/i, Icon: SiPython, color: "#3776AB" },
  { match: /flask/i, Icon: SiFlask, color: "#0A0F1C" },
  { match: /sqlite/i, Icon: SiSqlite, color: "#0F80CC" },
  { match: /vercel/i, Icon: SiVercel, color: "#000000" },
  { match: /github actions/i, Icon: SiGithubactions, color: "#2088FF" },
  { match: /^github$|git and github/i, Icon: SiGithub, color: "#181717" },
  { match: /^git$/i, Icon: SiGit, color: "#F05032" },
  { match: /three/i, Icon: SiThreedotjs, color: "#000000" },
  { match: /vite/i, Icon: SiVite, color: "#646CFF" },
  { match: /node/i, Icon: SiNodedotjs, color: "#5FA04E" },
  { match: /postgres/i, Icon: SiPostgresql, color: "#4169E1" },
  { match: /mysql/i, Icon: SiMysql, color: "#4479A1" },
  { match: /prisma/i, Icon: SiPrisma, color: "#2D3748" },
  { match: /pandas/i, Icon: SiPandas, color: "#150458" },
  { match: /numpy/i, Icon: SiNumpy, color: "#4DABCF" },
  { match: /power bi/i, Icon: SiPowerbi, color: "#E8B400" },
  { match: /zod/i, Icon: SiZod, color: "#3E67B1" },
  { match: /stripe/i, Icon: SiStripe, color: "#635BFF" },
  { match: /claude/i, Icon: SiAnthropic, color: "#191919" },
  { match: /playwright/i, Icon: SiPlaywright, color: "#2EAD33" },
  { match: /resend/i, Icon: SiResend, color: "#000000" },
];

export function techIcon(name: string) {
  return MAP.find((m) => m.match.test(name));
}

/** Technology name with its logo when one is known. */
export default function TechLogo({ name, dark = false }: { name: string; dark?: boolean }) {
  const hit = techIcon(name);
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.82rem] font-medium ${
        dark ? "border-white/10 bg-white/5 text-white" : "border-line bg-white text-ink"
      }`}
    >
      {hit && <hit.Icon aria-hidden className="h-3.5 w-3.5" style={{ color: dark && hit.color.match(/^#(0|1)/) ? "#FFFFFF" : hit.color }} />}
      {name}
    </span>
  );
}
