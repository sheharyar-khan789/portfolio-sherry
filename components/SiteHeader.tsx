"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/data";

const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#about", label: "About" },
  { href: "/#faq", label: "FAQ" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto max-w-page rounded-2xl border transition-all duration-300 ${
          scrolled || open
            ? "border-line bg-white/85 shadow-float backdrop-blur-xl supports-[backdrop-filter]:bg-white/70"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-6 pl-3 pr-2 sm:pl-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label={`${profile.name}, home`}>
            <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-[0.78rem] font-semibold tracking-tight text-white">
              SK
            </span>
            <span className="leading-tight">
              <span className="block text-[0.95rem] font-semibold text-ink">{profile.name}</span>
              <span className="block text-[0.72rem] text-muted">{profile.brand}</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="rounded-full px-3.5 py-2 text-[0.9rem] text-body transition-colors hover:bg-canvas hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <Link href="/#contact" className="btn-primary min-h-[2.5rem] px-5 text-[0.88rem]">
              Start a project
            </Link>
          </div>

          <button
            ref={menuButton}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>

        <div id="mobile-menu" hidden={!open} className="border-t border-line md:hidden">
          <nav aria-label="Mobile" className="px-4 py-3">
            <ul>
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-3 text-[1.05rem] font-medium text-ink hover:bg-canvas">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid gap-2 pb-2">
              <Link href="/#contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                Start a project
              </Link>
              <a href={profile.resumeUrl} className="btn-secondary w-full">
                Download CV
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
