"use client";

import { motion } from "framer-motion";
import SectionHeading from "./ui/SectionHeading";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="section-pad relative bg-void">
      <div className="container-px">
        <SectionHeading
          eyebrow="Services"
          title="What I build for businesses."
          description="From a first business website to a custom system your team runs on daily."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
              className="glass rounded-2xl p-6 transition-colors hover:border-cyan/30"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
