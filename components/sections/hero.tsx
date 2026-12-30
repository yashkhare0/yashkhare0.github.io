"use client"

import { useEffect, useRef } from "react"
import { socialLinks } from "@/config/content"
import { useTranslation } from "@/lib/i18n"
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react"

const icons = { github: Github, linkedin: Linkedin, mail: Mail }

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
    update()
    return () => {
      motion.removeEventListener("change", update)
      controller?.abort()
    }
  }, [])

  return (
    <div className="studio" aria-hidden="true">
      <div className="silk" />
      <div className="plinth" />
      <div className="companion">
        <canvas ref={surface} />
      </div>
      <div className="foil" />
    </div>
  )
}

export function Hero() {
  const { hero, nav } = useTranslation()
  const [first, last] = hero.name.split(" ")
  return (
    <section id="hero" aria-label={nav.home}>
      <div className="stage">
        <Studio />
        <div className="hero-copy">
          <p className="hero-greeting">
            <span aria-hidden="true">✳</span> {hero.greeting}
          </p>
          <h1>
            <span>{first}</span> <em>{last}</em>
          </h1>
          <p className="hero-role">{hero.tagline}</p>
          <p className="hero-intro">{hero.description}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn-gold">
              {hero.ctaPrimary} <ArrowDownRight size={18} />
            </a>
            <a href="#contact">
              {hero.ctaSecondary} <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <dl className="hero-stats">
          {hero.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div className="hero-social">
          {Object.entries(icons).map(([key, Icon]) => {
            const link = socialLinks.find((item) => item.icon === key)
            if (!link) return null
            return (
              <a key={key} href={link.href} aria-label={link.name}>
                <Icon size={20} strokeWidth={1.6} />
              </a>
            )
          })}
        </div>
        <a className="hero-scroll" href="#about">
          <ArrowDown size={16} /> {nav.explore}
        </a>
      </div>
    </section>
  )
}
