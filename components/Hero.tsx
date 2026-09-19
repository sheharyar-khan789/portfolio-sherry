"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-void"
    >
      {/* Reference-image backdrop, dimmed and blended into the token system */}
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center opacity-[0.22]"
        style={{ backgroundImage: "url(/images/hero-bg.webp)" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-void/40 via-void/70 to-void"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(79,227,255,0.05) 0px, rgba(79,227,255,0.05) 1px, transparent 1px, transparent 56px), repeating-linear-gradient(90deg, rgba(79,227,255,0.05) 0px, rgba(79,227,255,0.05) 1px, transparent 1px, transparent 56px)",
          maskImage: "radial-gradient(circle at 50% 30%, black, transparent 75%)",
        }}
      />

      {/* 3D scene, right-anchored on desktop */}
      <div className="absolute inset-y-0 right-0 hidden w-[55%] lg:block">
        <HeroScene />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-1/2 opacity-70 lg:hidden">
        <HeroScene />
      </div>

      <div className="container-px relative z-10 w-full pt-24">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-6"
        >
          {profile.brand} — {profile.role}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl font-display text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-tight text-ink"
        >
          Modern websites for businesses.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 flex max-w-xl flex-wrap gap-x-3 gap-y-2 font-mono text-sm text-cyan sm:text-base"
        >
          {profile.roles.map((role, i) => (
            <span key={role} className="flex items-center gap-3">
              {role}
              {i < profile.roles.length - 1 && (
                <span className="text-ink-faint">/</span>
              )}
            </span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 max-w-lg text-balance text-base leading-relaxed text-ink-muted sm:text-lg"
        >
          {profile.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#contact"
            className="focus-ring group relative overflow-hidden rounded-full bg-cyan px-7 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-void transition-transform hover:scale-[1.02]"
          >
            Start a Project
          </a>
          <a
            href="#projects"
            className="focus-ring rounded-full border border-line px-7 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:border-cyan/50 hover:text-cyan"
          >
            View My Work
          </a>

          <div className="ml-1 flex items-center gap-4 pl-2 text-ink-muted">
            <a
              href={`https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(profile.whatsappMessage)}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Message on WhatsApp"
              className="focus-ring transition-colors hover:text-cyan"
            >
              <FaWhatsapp size={19} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="focus-ring transition-colors hover:text-cyan"
            >
              <FiGithub size={19} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="focus-ring transition-colors hover:text-cyan"
            >
              <FiLinkedin size={19} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send an email"
              className="focus-ring transition-colors hover:text-cyan"
            >
              <FiMail size={19} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="focus-ring absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-ink-faint"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <FiArrowDown size={16} />
      </motion.a>
    </section>
  );
}
