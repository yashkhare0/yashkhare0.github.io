"use client"

import { Scene } from "./chapter-art"
import { Mail, Github, Linkedin, ArrowUpRight, ArrowUp } from "lucide-react"
import { socialLinks, siteConfig } from "@/config/content"
import { useTranslation } from "@/lib/i18n"

const iconMap: Record<string, React.ReactNode> = {
  mail: <Mail size={18} />,
  github: <Github size={18} />,
  linkedin: <Linkedin size={18} />,
}

export function Contact() {
  const t = useTranslation()

  return (
    <section
      id="contact"
      className="section-viewport items-center justify-center relative"
      aria-label={t.contact.headline}
    >
      <span aria-hidden="true" className="section-number" style={{ right: "auto", left: 0 }}>
        08
      </span>

      <div className="relative z-10 max-w-2xl mx-auto px-6 sm:px-8 text-center">
        <h2
          className="font-serif text-4xl sm:text-5xl md:text-6xl mb-3"
          style={{ color: "var(--text-primary)" }}
        >
          {t.contact.headline}{" "}
          <span className="text-gradient-gold italic">{t.contact.highlight}</span>
        </h2>
        <p
          className="font-body text-base sm:text-lg leading-relaxed mb-10 max-w-lg mx-auto"
          style={{ color: "var(--text-secondary)" }}
        >
          {t.contact.subtitle}
        </p>

        {/* CTA */}
        <a href={`mailto:${siteConfig.email}`} className="btn-gold inline-flex mb-6">
          <Mail size={15} />
          <span>{t.contact.ctaLabel}</span>
        </a>

        {/* Social links — horizontal */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="contact-social-link group flex items-center gap-2.5 px-4 py-2.5 rounded-lg border transition-all duration-300 cursor-pointer"
              style={{
                background: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <span style={{ color: "var(--accent-gold)" }}>{iconMap[link.icon]}</span>
              <span className="font-body text-sm font-medium">{link.name}</span>
              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: "var(--text-tertiary)" }}
              />
            </a>
          ))}
        </div>
      </div>

      <Scene name="night" />
      <footer>
        <span>
          &copy; {new Date().getFullYear()} {siteConfig.name}
        </span>
        <a href="#hero">
          {t.common.backToTop}
          <ArrowUp size={18} />
        </a>
      </footer>
    </section>
  )
}
