import { nextSteps, profile, whatsappLink } from "@/lib/data";
import ContactForm from "../ContactForm";
import { ExternalArrow, Icon } from "../ui";

export default function Contact() {
  const channels = [
    { icon: "doc", label: "Email", value: profile.email, href: `mailto:${profile.email}`, external: false },
    { icon: "chat", label: "WhatsApp", value: profile.phone, href: whatsappLink(), external: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative overflow-hidden bg-canvas">
      <div aria-hidden className="bg-grid mask-fade absolute inset-0 opacity-70" />
      <div aria-hidden className="absolute right-0 top-0 h-[30rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(47,84,235,0.12),transparent)]" />
      <div className="container-page relative grid gap-12 lg:grid-cols-[0.95fr_1.25fr] lg:gap-16">
        <div data-reveal>
          <p className="eyebrow">Start a project</p>
          <h2 id="contact-title" className="h-section mt-5">
            Tell me what you&apos;re <span className="text-gradient">building.</span>
          </h2>
          <p className="lead mt-5">Share the problem and roughly when you need it. I&apos;ll reply personally with questions or a clear next step.</p>

          <ol className="mt-10 space-y-5">
            {nextSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-[0.85rem] font-semibold text-white">{i + 1}</span>
                <div>
                  <p className="font-semibold text-ink">{s.title}</p>
                  <p className="mt-0.5 text-[0.93rem] text-body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-3">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="card card-hover group flex min-w-0 items-center gap-3 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon name={c.icon} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.78rem] text-muted">{c.label}</span>
                  <span className="flex items-center gap-1 truncate text-[0.9rem] font-medium text-ink group-hover:text-brand">
                    <span className="truncate">{c.value}</span>
                    {c.external && <ExternalArrow className="shrink-0" />}
                  </span>
                </span>
              </a>
            ))}
          </div>
          <p className="mt-6 text-[0.88rem] text-muted">
            Prefer profiles?{" "}
            <a className="link-underline text-ink" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>{" "}
            ·{" "}
            <a className="link-underline text-ink" href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </div>

        <div data-reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
