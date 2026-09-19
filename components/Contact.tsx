"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { FiMail, FiSend, FiCheck, FiDownload } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeading from "./ui/SectionHeading";
import { profile } from "@/lib/data";

type Status = "idle" | "sent";

const PROJECT_TYPES = [
  "Business Website",
  "E-commerce / Ordering Website",
  "Custom Web Application",
  "School / Management System",
  "Mobile App",
  "Website Redesign",
  "Other",
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: PROJECT_TYPES[0],
    budget: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  }

  function buildSummary() {
    return [
      `Name: ${values.name}`,
      values.company && `Business: ${values.company}`,
      `Email: ${values.email}`,
      values.phone && `Phone/WhatsApp: ${values.phone}`,
      `Project type: ${values.projectType}`,
      values.budget && `Budget: ${values.budget}`,
      `Message: ${values.message}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // ------------------------------------------------------------------
    // WIRE-UP POINT: replace this block with EmailJS or Resend for a true
    // server-delivered submission. Until then, the form routes the inquiry
    // to both WhatsApp and email so it's fully functional today with zero
    // configuration and nothing is falsely reported as "sent" to a server.
    // ------------------------------------------------------------------
    const summary = buildSummary();
    const subject = encodeURIComponent(`New project inquiry from ${values.name || "a visitor"}`);
    const body = encodeURIComponent(summary);
    window.open(
      `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(summary)}`,
      "_blank"
    );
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
            eyebrow="Contact"
            title="Start a project."
            description="Tell me what you're building — a business website, an ordering site, a management system, or a mobile app — and I'll follow up."
          />

          <div className="mt-10 space-y-4">
            <ContactRow
              icon={<FaWhatsapp size={17} />}
              label="WhatsApp"
              value={profile.phone}
              href={`https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(profile.whatsappMessage)}`}
            />
            <ContactRow
              icon={<FiMail size={17} />}
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="focus-ring font-mono text-xs uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-cyan"
              >
                {s.label}
              </a>
            ))}
          </div>

          <a
            href={profile.resumeUrl}
            download
            className="focus-ring mt-8 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:border-cyan/50 hover:text-cyan"
          >
            <FiDownload size={15} /> Download CV
          </a>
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
            <Field label="Name" name="name" value={values.name} onChange={handleChange} required />
            <Field label="Business / Company" name="company" value={values.company} onChange={handleChange} />
            <Field label="Email" name="email" type="email" value={values.email} onChange={handleChange} required />
            <Field label="Phone / WhatsApp" name="phone" value={values.phone} onChange={handleChange} />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="projectType"
                className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted"
              >
                Project Type
              </label>
              <select
                id="projectType"
                name="projectType"
                value={values.projectType}
                onChange={handleChange}
                className="focus-ring w-full rounded-xl border border-line bg-panel/60 px-4 py-3 text-ink"
              >
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <Field label="Budget (optional)" name="budget" value={values.budget} onChange={handleChange} />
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
              placeholder="What are you looking to build?"
            />
          </div>

          <button
            type="submit"
            className="focus-ring mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-cyan py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-void transition-transform hover:scale-[1.01] sm:w-auto sm:px-8"
          >
            {status === "sent" ? (
              <>
                <FiCheck size={16} /> Opening WhatsApp & mail…
              </>
            ) : (
              <>
                <FiSend size={16} /> Send Inquiry
              </>
            )}
          </button>
          <p className="mt-3 text-xs text-ink-faint">
            Sends your inquiry via WhatsApp and email — no data is stored on a server.
          </p>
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
