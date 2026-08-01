"use client";

import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import { timeline } from "@/lib/data";

export default function Timeline() {
  return (
    <section id="timeline" className="section-pad relative bg-surface">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(139,107,255,0.08), transparent 45%)",
        }}
      />
      <div className="container-px relative">
        <SectionHeading
          eyebrow="02 · Path"
          title="From first semester to first shipped app."
          description="A typed sequence — each year built on the last, closing in on a specific goal."
        />

        <div className="relative mt-16">
          <div className="absolute left-[15px] top-0 hidden h-full w-px bg-line sm:block" />
          <ol className="space-y-10 sm:space-y-14">
            {timeline.map((entry, i) => (
              <motion.li
                key={entry.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative grid grid-cols-[auto_1fr] items-start gap-5 sm:grid-cols-[32px_140px_1fr] sm:gap-8"
              >
                <span
                  className={`relative z-10 mt-1.5 hidden h-[15px] w-[15px] shrink-0 rounded-full border-2 sm:block ${
                    entry.status === "current"
                      ? "border-cyan bg-cyan shadow-glow"
                      : entry.status === "future"
                        ? "border-violet bg-void"
                        : "border-line bg-void"
                  }`}
                />
                <p
                  className={`font-mono text-sm uppercase tracking-[0.1em] sm:pt-0.5 ${
                    entry.status === "current" ? "text-cyan" : "text-ink-faint"
                  }`}
                >
                  {entry.year}
                  {entry.status === "current" && (
                    <span className="ml-2 rounded-full bg-cyan/10 px-2 py-0.5 text-[10px] text-cyan">
                      Now
                    </span>
                  )}
                </p>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-ink-muted">{entry.detail}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
