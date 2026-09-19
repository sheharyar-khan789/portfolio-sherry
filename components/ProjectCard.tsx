"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiDownload } from "react-icons/fi";
import type { Project } from "@/lib/data";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.07 }}
      className="glass group flex flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1.5 hover:border-cyan/30"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        <Image
          src={project.cover}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-void/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan backdrop-blur">
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-violet">
          {project.category}
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold text-ink">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-cyan">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5">
          {project.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-center gap-1.5 text-xs text-ink-muted">
              <span className="h-1 w-1 shrink-0 rounded-full bg-violet" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          {project.hasLiveDemo && (
            <ProjectLink href={project.liveUrl} available icon={<FiExternalLink size={15} />} label="Live Site" />
          )}
          {project.hasApk && (
            <ProjectLink href={project.apkUrl} available icon={<FiDownload size={15} />} label="Download APK" download />
          )}
          {project.hasRepo && (
            <ProjectLink href={project.githubUrl} available icon={<FiGithub size={15} />} label="Code" />
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectLink({
  href,
  available,
  icon,
  label,
  download,
}: {
  href: string;
  available: boolean;
  icon: React.ReactNode;
  label: string;
  download?: boolean;
}) {
  if (!available) {
    return (
      <span
        title="Link coming soon"
        className="focus-ring flex cursor-not-allowed items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint"
      >
        {icon} {label} · Soon
      </span>
    );
  }
  return (
    <a
      href={href}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noreferrer"}
      download={download}
      className="focus-ring flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-cyan/50 hover:text-cyan"
    >
      {icon} {label}
    </a>
  );
}
