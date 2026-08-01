"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "./ui/SectionHeading";
import { profile } from "@/lib/data";
import { FiTarget } from "react-icons/fi";

export default function About() {
  return (
    <section id="about" className="section-pad relative bg-void">
      <div className="container-px grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative order-2 aspect-square w-full max-w-md justify-self-center lg:order-1 lg:justify-self-start"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cyan/15 via-transparent to-violet/15 blur-2xl" />
          <div className="glass relative h-full w-full overflow-hidden rounded-[1.75rem]">
            <Image
              src="/images/about.webp"
              alt="Futuristic holographic AI workspace, visual reference for Sheharyar's design direction"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover opacity-90 animate-float"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
          </div>
          <div className="glass absolute -bottom-6 -right-4 rounded-2xl px-5 py-4 shadow-glow sm:-right-8">
            <p className="font-mono text-2xl font-semibold text-cyan">{profile.education.detail.split("·")[1]?.trim() ?? "3.5 / 4.0"}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">CGPA</p>
          </div>
        </motion.div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="01 · About"
            title="Building real software, one shipped project at a time."
          />
          <p className="mt-6 max-w-xl leading-relaxed text-ink-muted">
            {profile.summary}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="glass rounded-2xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
                Education
              </p>
              <p className="mt-2 font-display text-lg font-medium text-ink">
                {profile.education.degree}
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                {profile.education.institution}
              </p>
              <p className="mt-1 text-sm text-ink-faint">
                {profile.education.period}
              </p>
            </div>
            <div className="glass rounded-2xl p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-violet">
                Location
              </p>
              <p className="mt-2 font-display text-lg font-medium text-ink">
                {profile.location}
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Open to remote & on-site roles
              </p>
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              <FiTarget className="text-cyan" /> Where this is headed
            </p>
            <ul className="space-y-3">
              {profile.goals.map((goal) => (
                <li
                  key={goal}
                  className="flex items-start gap-3 text-sm text-ink sm:text-base"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan shadow-glow" />
                  {goal}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
