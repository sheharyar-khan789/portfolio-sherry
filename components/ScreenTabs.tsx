"use client";

import { useId, useState } from "react";
import type { Shot } from "@/lib/data";
import { BrowserFrame } from "./ui";

export type TabShot = Shot & { label: string };

/** Accessible tab switcher between real screenshots. */
export default function ScreenTabs({ shots, dark = false, sizes, priority = false }: { shots: TabShot[]; dark?: boolean; sizes?: string; priority?: boolean }) {
  const [active, setActive] = useState(0);
  const id = useId();

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : shots.length - 1)) % shots.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Screens"
        onKeyDown={onKey}
        className={`mb-4 flex gap-1 overflow-x-auto rounded-full p-1 [scrollbar-width:none] ${dark ? "bg-white/5 ring-1 ring-white/10" : "bg-canvas ring-1 ring-line"}`}
      >
        {shots.map((s, i) => (
          <button
            key={s.src}
            id={`${id}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`${id}-panel`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[0.82rem] font-medium transition-colors ${
              active === i
                ? dark
                  ? "bg-white text-ink"
                  : "bg-white text-ink shadow-card"
                : dark
                ? "text-night-text hover:text-white"
                : "text-muted hover:text-ink"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`}>
        {/* The active screen sets the height; the others are stacked on top, invisible, for a cross-fade. */}
        <div className="relative">
          {shots.map((s, i) => (
            <div
              key={s.src}
              aria-hidden={active !== i}
              className={`transition-opacity duration-500 ${active === i ? "relative opacity-100" : "pointer-events-none absolute inset-x-0 top-0 opacity-0"}`}
            >
              <BrowserFrame shot={s} sizes={sizes} priority={priority && i === 0} />
            </div>
          ))}
        </div>
        <p className={`mt-3 text-[0.8rem] ${dark ? "text-night-text" : "text-muted"}`}>{shots[active].caption}</p>
      </div>
    </div>
  );
}
