"use client"

import { useEffect, useRef } from "react"
import { Mail, Github, Linkedin, ArrowUpRight, ArrowUp } from "lucide-react"
import { socialLinks, siteConfig } from "@/config/content"
import { useTranslation } from "@/lib/i18n"

const iconMap: Record<string, React.ReactNode> = {
  mail: <Mail size={18} />,
  github: <Github size={18} />,
  linkedin: <Linkedin size={18} />,
}

function Studio() {
  const surface = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = surface.current
    if (!canvas) return
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    let controller: AbortController | undefined
    const update = () => {
      controller?.abort()
      canvas.dataset.ready = "false"
      if (!motion.matches) return
      controller = new AbortController()
      const { signal } = controller
      import("@/components/effects/companion")
        .then(({ mountCompanion }) => {
          if (!signal.aborted) return mountCompanion(canvas, signal)
        })
        .catch(() => {
          // The local still remains visible if WebGL or the model is unavailable.
          if (!signal.aborted) canvas.dataset.ready = "false"
        })
    }
    motion.addEventListener("change", update)
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          view.disconnect()
          update()
        }
      },
      { rootMargin: "450px" }
    )
    view.observe(canvas)
    return () => {
      view.disconnect()
      motion.removeEventListener("change", update)
      controller?.abort()
    }
  }, [])

  return (
    <div className="companion" aria-hidden="true">
      <canvas ref={surface} />
    </div>
  )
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
        <Studio />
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
        <a href={`mailto:${siteConfig.email}`} className="btn-gold inline-flex mb-14">
          <Mail size={15} />
          <span>{t.contact.ctaLabel}</span>
        </a>

        {/* Social links — horizontal */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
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

      {/* Back to top — centered, matching Hero's Explore indicator */}
      <a
        href="#hero"
        className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer bg-transparent border-none"
        aria-label={t.common.backToTop}
      >
        <ArrowUp size={14} style={{ color: "var(--accent-gold)" }} />
        <span
          className="font-mono text-[10px] uppercase tracking-[0.2em]"
          style={{ color: "var(--text-tertiary)" }}
        >
          {t.common.backToTop}
        </span>
      </a>

      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center px-6 sm:px-8">
        <span className="font-mono text-xs" style={{ color: "var(--text-tertiary)" }}>
          &copy; {new Date().getFullYear()} {siteConfig.name}
        </span>
      </div>
    </section>
  )
}
