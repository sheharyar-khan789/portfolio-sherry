import { profile } from "@/lib/data";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-void">
      <div className="container-px flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <p className="font-mono text-xs text-ink-faint">
          © {new Date().getFullYear()} {profile.name}. Built from scratch.
        </p>
        <div className="flex items-center gap-5 text-ink-muted">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="focus-ring transition-colors hover:text-cyan"
          >
            <FiGithub size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="focus-ring transition-colors hover:text-cyan"
          >
            <FiLinkedin size={17} />
          </a>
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
