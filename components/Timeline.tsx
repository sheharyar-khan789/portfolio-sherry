"use client";

import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import { process } from "@/lib/data";

export default function Timeline() {
  return (
    <section id="process" className="section-pad relative bg-surface">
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
          eyebrow="Process"
          title="How a project moves from idea to launch."
          description="A clear, repeatable process — so you always know what happens next."
        />

        <div className="relative mt-16">
          <div className="absolute left-[15px] top-0 hidden h-full w-px bg-line sm:block" />
          <ol className="space-y-10 sm:space-y-14">
            {process.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative grid grid-cols-[auto_1fr] items-start gap-5 sm:grid-cols-[32px_140px_1fr] sm:gap-8"
              >
                <span className="relative z-10 mt-1.5 hidden h-[15px] w-[15px] shrink-0 rounded-full border-2 border-line bg-void sm:block" />
                <p className="font-mono text-sm uppercase tracking-[0.1em] text-cyan sm:pt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-ink-muted">{step.detail}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
