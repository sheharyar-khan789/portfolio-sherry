"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export const SECTION_IDS = [
  "hero",
  "about",
  "timeline",
  "skills",
  "projects",
  "contact",
] as const;

const LABELS: Record<(typeof SECTION_IDS)[number], string> = {
  hero: "Origin",
  about: "Profile",
  timeline: "Path",
  skills: "Stack",
  projects: "Builds",
  contact: "Connect",
};

/**
 * The signature visual thread of the site: a single glowing neural pathway
 * that runs the full height of the page, echoing the network-graph motif
 * from the reference imagery. Each node lights up as its section enters
 * view, turning the scrollbar's job into a visible synapse firing down
 * the page.
 */
export default function NetworkThread() {
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.3,
  });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(i);
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const n = SECTION_IDS.length;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-6 top-0 z-40 hidden h-screen w-10 lg:block xl:left-10"
    >
      <svg
        width="40"
        height="100%"
        viewBox={`0 0 40 100`}
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <line
          x1="20"
          y1="0"
          x2="20"
          y2="100"
          stroke="rgba(79,227,255,0.12)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <motion.line
          x1="20"
          y1="0"
          x2="20"
          y2="100"
          stroke="url(#threadGradient)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength, scaleY: 1 }}
          pathLength={1}
        />
        <defs>
          <linearGradient id="threadGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4FE3FF" />
            <stop offset="100%" stopColor="#8B6BFF" />
          </linearGradient>
        </defs>
        {SECTION_IDS.map((id, i) => {
          const y = (i / (n - 1)) * 96 + 2;
          const isActive = i === active;
          const isPast = i < active;
          return (
            <g key={id} transform={`translate(20, ${y})`}>
              <circle
                r={isActive ? 4.2 : 2.6}
                fill={isActive || isPast ? "#4FE3FF" : "#1B2740"}
                stroke={isActive ? "#8FF0FF" : "transparent"}
                strokeWidth="4"
                strokeOpacity="0.18"
                style={{ transition: "all 0.4s ease" }}
              />
            </g>
          );
        })}
      </svg>
      <div className="absolute inset-0">
        {SECTION_IDS.map((id, i) => {
          const y = (i / (n - 1)) * 96 + 2;
          const isActive = i === active;
          return (
            <a
              key={id}
              href={`#${id}`}
              className={`pointer-events-auto absolute left-8 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                isActive
                  ? "text-cyan opacity-100 translate-x-0"
                  : "text-ink-faint opacity-0 -translate-x-1"
              }`}
              style={{ top: `${y}%` }}
            >
              {LABELS[id]}
            </a>
          );
        })}
      </div>
    </div>
  );
}
