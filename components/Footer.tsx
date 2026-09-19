import { profile } from "@/lib/data";
import { FiMail } from "react-icons/fi";
import { FaWhatsapp, FaInstagram, FaTiktok, FaFacebook } from "react-icons/fa";

const SOCIAL_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  Instagram: FaInstagram,
  TikTok: FaTiktok,
  Facebook: FaFacebook,
};

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-void">
      <div className="container-px flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-ink">{profile.brand}</p>
          <p className="mt-1 font-mono text-xs text-ink-faint">
            {profile.role} · © {new Date().getFullYear()}
          </p>
        </div>
        <div className="flex items-center gap-5 text-ink-muted">
          <a
            href={`https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(profile.whatsappMessage)}`}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="focus-ring transition-colors hover:text-cyan"
          >
            <FaWhatsapp size={17} />
          </a>
          {profile.socials.map((s) => {
            const Icon = SOCIAL_ICONS[s.label];
            return (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="focus-ring transition-colors hover:text-cyan"
              >
                {Icon && <Icon size={17} />}
              </a>
            );
          })}
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="focus-ring transition-colors hover:text-cyan"
          >
            <FiMail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
