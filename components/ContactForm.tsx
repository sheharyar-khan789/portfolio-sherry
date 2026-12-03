"use client";

import { useRef, useState, type FormEvent } from "react";
import { budgetRanges, profile, projectTypes, whatsappLink } from "@/lib/data";
import { LIMITS, normalize, summarize, validate, type ContactErrors, type ContactInput } from "@/lib/contact";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; name: string; email: string }
  | { kind: "fallback"; reason: "not_configured" | "send_failed" | "network" | "rate_limited"; summary: string; subject: string };

const EMPTY: ContactInput = { name: "", email: "", company: "", projectType: "", budget: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (field: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = normalize(values);
    const found = validate(input);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value || "";
    setState({ kind: "sending" });
    const fallback = (reason: Extract<State, { kind: "fallback" }>["reason"]) =>
      setState({
        kind: "fallback",
        reason,
        summary: summarize(input),
        subject: `Project inquiry: ${input.projectType} — ${input.name}`,
      });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website: honeypot }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setState({ kind: "sent", name: input.name, email: input.email });
        setValues(EMPTY);
      } else if (res.status === 400 && data.fields) {
        setErrors(data.fields);
        setState({ kind: "idle" });
      } else if (res.status === 503) fallback("not_configured");
      else if (res.status === 429) fallback("rate_limited");
      else fallback("send_failed");
    } catch {
      fallback("network");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (state.kind === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-2xl border border-line bg-white p-8 shadow-lift outline-none sm:p-10">
        <p className="inline-flex items-center gap-2 rounded-full bg-live-soft px-3 py-1 text-[0.8rem] font-medium text-live">✓ Message sent</p>
        <h3 className="mt-4 text-[1.6rem] font-semibold">Thank you, {state.name.split(" ")[0]}.</h3>
        <p className="lead mt-3">
          Your message has been delivered. I&apos;ll reply personally to <strong className="font-medium text-ink">{state.email}</strong>.
          If it&apos;s urgent, you can also reach me on{" "}
          <a className="link-underline text-ink" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          .
        </p>
        <button type="button" className="btn-secondary mt-6" onClick={() => setState({ kind: "idle" })}>
          Send another message
        </button>
      </div>
    );
  }

  const sending = state.kind === "sending";

  return (
    <div>
      <form
        ref={formRef}
        onSubmit={onSubmit}
        noValidate
        aria-describedby="form-note"
        className="rounded-2xl border border-line bg-white p-6 shadow-lift sm:p-9"
      >
        <p className="text-[1.2rem] font-semibold text-ink">Project inquiry</p>
        <p className="mb-7 mt-1 text-[0.9rem] text-muted">Takes about two minutes. Fields marked * are required.</p>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" name="name" error={errors.name} required>
            <input id="name" name="name" autoComplete="name" maxLength={LIMITS.name} value={values.name} onChange={set("name")} className="field" {...aria("name", errors.name)} />
          </Field>
          <Field label="Business email" name="email" error={errors.email} required>
            <input id="email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={LIMITS.email} value={values.email} onChange={set("email")} className="field" {...aria("email", errors.email)} />
          </Field>
          <Field label="Company or organisation" name="company" error={errors.company} hint="Optional">
            <input id="company" name="company" autoComplete="organization" maxLength={LIMITS.company} value={values.company} onChange={set("company")} className="field" {...aria("company", errors.company, false)} />
          </Field>
          <Field label="Project type" name="projectType" error={errors.projectType} required>
            <select id="projectType" name="projectType" value={values.projectType} onChange={set("projectType")} className="field" {...aria("projectType", errors.projectType)}>
              <option value="" disabled>
                Choose one
              </option>
              {projectTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
          <Field label="Budget range (USD)" name="budget" error={errors.budget} required className="sm:col-span-2">
            <select id="budget" name="budget" value={values.budget} onChange={set("budget")} className="field" {...aria("budget", errors.budget)}>
              <option value="" disabled>
                Choose a range
              </option>
              {budgetRanges.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </Field>
          <Field label="Project description" name="message" error={errors.message} required className="sm:col-span-2">
            <textarea
              id="message"
              name="message"
              rows={6}
              maxLength={LIMITS.message}
              value={values.message}
              onChange={set("message")}
              placeholder="What do you need built or improved, who will use it, and is there a deadline?"
              className="field resize-y"
              {...aria("message", errors.message)}
            />
          </Field>
        </div>

        {/* Honeypot — hidden from people and assistive technology. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p id="form-note" className="text-sm text-muted">
            Your details are used only to reply to this inquiry.
          </p>
          <button type="submit" disabled={sending} className="btn-brand w-full sm:w-auto disabled:cursor-wait disabled:opacity-70">
            {sending ? "Sending…" : "Send inquiry"}
          </button>
        </div>
      </form>

      <div aria-live="polite">
        {state.kind === "fallback" && (
          <div ref={statusRef} tabIndex={-1} role="alert" className="mt-5 rounded-2xl border border-[#E8C77A] bg-[#FFF8E6] p-5 outline-none">
            <p className="font-medium text-ink">
              {state.reason === "rate_limited"
                ? "Too many messages were sent from this connection. Please use one of the options below."
                : "Your message could not be sent from the form just now — nothing was delivered."}
            </p>
            <p className="mt-1.5 text-sm text-body">Your text is ready to send directly instead:</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                className="btn-primary"
                href={`mailto:${profile.email}?subject=${encodeURIComponent(state.subject)}&body=${encodeURIComponent(state.summary)}`}
              >
                Send by email
              </a>
              <a className="btn-secondary" href={whatsappLink(state.summary)} target="_blank" rel="noopener noreferrer">
                Send on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function aria(name: string, error?: string, required = true) {
  return {
    "aria-required": required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${name}-error` : undefined,
  } as const;
}

function Field({
  label,
  name,
  error,
  required,
  hint,
  className = "",
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-ink">
        <span>
          {label}
          {required && (
            <span aria-hidden className="text-muted">
              {" "}
              *
            </span>
          )}
        </span>
        {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-[#B42318]">
          {error}
        </p>
      )}
    </div>
  );
}
