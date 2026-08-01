"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiSend, FiCheck } from "react-icons/fi";
import SectionHeading from "./ui/SectionHeading";
import { profile } from "@/lib/data";

type Status = "idle" | "sent";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState({ name: "", email: "", message: "" });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // ------------------------------------------------------------------
    // WIRE-UP POINT: replace this block with EmailJS or Resend.
    //
    // EmailJS (client-side, no backend needed):
    //   import emailjs from "@emailjs/browser";
    //   await emailjs.send(SERVICE_ID, TEMPLATE_ID, values, PUBLIC_KEY);
    //
    // Resend (needs a small API route, e.g. app/api/contact/route.ts,
    // since Resend's key must stay server-side):
    //   await fetch("/api/contact", { method: "POST", body: JSON.stringify(values) });
    //
    // Until one of those is connected, this falls back to opening the
    // visitor's mail client with the message pre-filled — so the form
    // is fully functional today with zero configuration.
    // ------------------------------------------------------------------
    const subject = encodeURIComponent(`Portfolio contact from ${values.name || "a visitor"}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setStatus("sent");
    setTimeout(() => setStatus("idle"), 4000);
  }

  return (
    <section id="contact" className="section-pad relative bg-void">
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 30%, rgba(79,227,255,0.08), transparent 45%)",
        }}
      />
      <div className="container-px relative grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="05 · Contact"
            title="Let's build something real."
            description="Open to internships, junior developer roles, and collaborations — mobile, web, or early-stage AI/ML work."
          />

          <div className="mt-10 space-y-4">
            <ContactRow
              icon={<FiMail size={17} />}
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
            />
            <ContactRow
              icon={<FiGithub size={17} />}
              label="GitHub"
              value="SHEHARYAR-KHAN"
              href={profile.github}
            />
            <ContactRow
              icon={<FiLinkedin size={17} />}
              label="LinkedIn"
              value="sheharyar-khan"
              href={profile.linkedin}
            />
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field
              label="Name"
              name="name"
              value={values.name}
              onChange={handleChange}
              required
            />
            <Field
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mt-5">
            <label
              htmlFor="message"
              className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={values.message}
              onChange={handleChange}
              className="focus-ring w-full resize-none rounded-xl border border-line bg-panel/60 px-4 py-3 text-ink placeholder:text-ink-faint"
              placeholder="What are you looking to build or discuss?"
            />
          </div>

          <button
            type="submit"
            className="focus-ring mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-cyan py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-void transition-transform hover:scale-[1.01] sm:w-auto sm:px-8"
          >
            {status === "sent" ? (
              <>
                <FiCheck size={16} /> Opening mail client…
              </>
            ) : (
              <>
                <FiSend size={16} /> Send Message
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="focus-ring glass group flex items-center gap-4 rounded-xl px-5 py-4 transition-colors hover:border-cyan/30"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-cyan">
        {icon}
      </span>
      <span>
        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
          {label}
        </span>
        <span className="block text-ink transition-colors group-hover:text-cyan">
          {value}
        </span>
      </span>
    </a>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="focus-ring w-full rounded-xl border border-line bg-panel/60 px-4 py-3 text-ink placeholder:text-ink-faint"
      />
    </div>
  );
}
