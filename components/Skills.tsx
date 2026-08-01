"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiReact,
  SiExpo,
  SiFirebase,
  SiGit,
  SiGithub,
  SiScikitlearn,
  SiNumpy,
} from "react-icons/si";
import { TbBrain } from "react-icons/tb";
import SectionHeading from "./ui/SectionHeading";
import { skills } from "@/lib/data";

const ICON_MAP: Record<string, IconType> = {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiReact,
  SiExpo,
  SiFirebase,
  SiGit,
  SiGithub,
  SiScikitlearn,
  SiNumpy,
  TbBrain,
};

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative bg-void">
      <div className="container-px">
        <SectionHeading
          eyebrow="03 · Stack"
          title="Tools I reach for, and the ones I'm reaching toward."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className="glass group rounded-2xl p-6 transition-colors hover:border-cyan/30"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">
                {group.category}
              </p>
              <ul className="mt-5 space-y-4">
                {group.items.map((item) => {
                  const Icon = ICON_MAP[item.icon];
                  return (
                    <li key={item.name} className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-panel text-ink-muted transition-colors group-hover:border-cyan/20">
                        {Icon && <Icon size={17} />}
                      </span>
                      <span className="text-sm text-ink sm:text-base">
                        {item.name}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
