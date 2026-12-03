import Image from "next/image";
import type { ReactNode } from "react";
import type { Shot } from "@/lib/data";

export function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  center = false,
  dark = false,
  className = "",
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div data-reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`eyebrow ${center ? "justify-center" : ""} ${dark ? "text-[#8EA2FF] before:bg-[#8EA2FF]" : ""}`}>{eyebrow}</p>
      <h2 id={id} className={`h-section mt-5 ${dark ? "text-white" : ""}`}>
        {title}
      </h2>
      {intro && <p className={`lead mt-5 ${center ? "mx-auto" : ""} max-w-2xl ${dark ? "text-night-text" : ""}`}>{intro}</p>}
    </div>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ExternalArrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`h-3.5 w-3.5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M5 11l6-6M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={`h-5 w-5 shrink-0 ${className}`} fill="none">
      <circle cx="10" cy="10" r="10" className="fill-brand-soft" />
      <path d="M6 10.2l2.6 2.6L14 7.4" stroke="#2F54EB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StatusBadge({ status, dark = false }: { status: string; dark?: boolean }) {
  const live = status === "Live";
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.75rem] font-medium ${
        live ? (dark ? "bg-emerald-400/10 text-emerald-300" : "bg-live-soft text-live") : dark ? "bg-white/10 text-night-text" : "bg-canvas text-body"
      }`}
    >
      {live && (
        <span aria-hidden className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-pulse2 rounded-full bg-current" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      )}
      {status}
    </span>
  );
}

/** A screenshot in a browser frame. The address bar shows where the shot was really taken. */
export function BrowserFrame({
  shot,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
}: {
  shot: Shot;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-white shadow-lift ring-1 ring-black/[0.02] ${className}`}>
      <div className="flex items-center gap-3 border-b border-line bg-[#FAFBFC] px-3.5 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span className="mx-auto flex min-w-0 max-w-[70%] items-center gap-1.5 truncate rounded-md border border-line bg-white px-3 py-0.5 font-mono text-[0.68rem] text-muted">
          <svg aria-hidden viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0" fill="currentColor">
            <path d="M3.5 5V3.8a2.5 2.5 0 015 0V5h.5a1 1 0 011 1v4a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1h.5zm1 0h3V3.8a1.5 1.5 0 00-3 0V5z" />
          </svg>
          <span className="truncate">{shot.source}</span>
        </span>
        <span aria-hidden className="w-[42px]" />
      </div>
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </div>
  );
}

/** A phone-size screenshot in a minimal device frame. */
export function PhoneFrame({ shot, className = "", sizes = "220px", priority = false }: { shot: Shot; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <div className={`rounded-[2rem] border border-black/10 bg-ink p-[7px] shadow-lift ${className}`}>
      <div className="relative overflow-hidden rounded-[1.6rem] bg-white">
        <span aria-hidden className="absolute left-1/2 top-2 z-10 h-[14px] w-[64px] -translate-x-1/2 rounded-full bg-ink" />
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} priority={priority} className="block h-auto w-full" />
      </div>
    </div>
  );
}

const ICON_PATHS: Record<string, ReactNode> = {
  layout: <path d="M4 5h16v14H4zM4 9h16M9 9v10" />,
  bot: (
    <>
      <rect x="5" y="8" width="14" height="11" rx="3" />
      <path d="M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5" />
    </>
  ),
  flow: <path d="M6 4h4v4H6zM14 16h4v4h-4zM8 8v4a2 2 0 002 2h6v2" />,
  film: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M10 9.5v5l4.5-2.5z" />
    </>
  ),
  phone: <path d="M6.5 4h3l1.5 4-2 1.5a10 10 0 005 5l1.5-2 4 1.5v3a2 2 0 01-2 2A15 15 0 014.5 6a2 2 0 012-2z" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 12h.01" />
    </>
  ),
  chart: <path d="M4 20h16M7 16v-5M12 16V7M17 16v-8" />,
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0114 0" />
    </>
  ),
  doc: <path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5" />,
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l8-8M16 7l2 2M14 9l2 2" />
    </>
  ),
  shield: <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6zM9 12l2 2 4-4" />,
  life: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M9.5 9.5L6.5 6.5M14.5 9.5l3-3M14.5 14.5l3 3M9.5 14.5l-3 3" />
    </>
  ),
  chat: <path d="M5 5h14v10H9l-4 4z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4.5-4.5" />
    </>
  ),
  rocket: <path d="M5 19l3-1 8-8c2-2 3-5 3-7-2 0-5 1-7 3l-8 8-1 3zM9 15l-3-3M14 10a1.5 1.5 0 100-.01" />,
  code: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
};

export function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`h-5 w-5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {ICON_PATHS[name] ?? ICON_PATHS.code}
    </svg>
  );
}

export function IconTile({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span className={`flex h-11 w-11 items-center justify-center rounded-xl border border-brand/15 bg-brand-soft text-brand ${className}`}>
      <Icon name={name} />
    </span>
  );
}
