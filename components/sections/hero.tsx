"use client"

import { Portrait } from "@/components/effects/portrait"
import { Paris } from "@/components/effects/paris"
import { socialLinks } from "@/config/content"
import { useTranslation } from "@/lib/i18n"
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react"

const icons = { github: Github, linkedin: Linkedin, mail: Mail }

export function Hero() {
  const { hero, nav } = useTranslation()
  const [first, last] = hero.name.split(" ")
  return (
    <section id="hero" aria-label={nav.home}>
      <div className="stage">
        <Paris />
        <Portrait />
        <div className="hero-copy">
          <p className="hero-greeting">{hero.greeting}</p>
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
