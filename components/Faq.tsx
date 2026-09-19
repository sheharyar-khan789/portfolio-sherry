"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import SectionHeading from "./ui/SectionHeading";
import { faqs } from "@/lib/data";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad relative bg-surface">
      <div className="container-px">
        <SectionHeading eyebrow="FAQ" title="Questions clients ask before starting." />

        <div className="mt-12 mx-auto max-w-2xl divide-y divide-line">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.question} className="py-4">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="focus-ring flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-base font-medium text-ink sm:text-lg">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 text-cyan"
                  >
                    <FiPlus size={18} />
                  </motion.span>
                </button>
                {isOpen && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.25 }}
                    className="mt-3 overflow-hidden text-sm leading-relaxed text-ink-muted sm:text-base"
                  >
                    {item.answer}
                  </motion.p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
