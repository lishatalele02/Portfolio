import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { navLinks } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <span className="font-display text-lg font-bold text-gradient">
          Lisha
        </span>

        <ul className="flex flex-wrap gap-6 font-body text-sm text-white/60">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 text-white/60">
          <a href={profile.social.github} aria-label="GitHub" className="hover:text-white transition-colors">
            <Github size={18} />
          </a>
          <a href={profile.social.linkedin} aria-label="LinkedIn" className="hover:text-white transition-colors">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-white transition-colors">
            <Mail size={18} />
          </a>
        </div>
      </div>

      <p className="text-center font-mono text-xs text-white/50 pb-2 italic px-6">
        &ldquo;Curious enough to ask why. Stubborn enough to build it.&rdquo;
      </p>
      <p className="text-center font-mono text-[11px] text-white/30 pb-6">
        Designed &amp; Developed by Lisha · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
