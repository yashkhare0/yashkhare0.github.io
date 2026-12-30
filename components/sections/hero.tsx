"use client"

import { Dream, SleepyEyes } from "./dream"
import Image from "next/image"
import { useTranslation } from "@/lib/i18n"
import { ArrowDown, ArrowRight } from "lucide-react"

export function Hero() {
  const { hero, nav } = useTranslation()
  const [first, last] = hero.name.split(" ")
  return (
    <section id="hero" aria-label={nav.home}>
      <div className="stage">
        <div className="opening">
          <div className="hero-copy">
            <p className="hero-greeting">{hero.greeting}</p>
            <h1>
              <span>{first}</span> <em>{last}</em>
            </h1>
            <p className="hero-role">{hero.tagline}</p>
            <p className="hero-intro">{hero.description}</p>
            <div className="hero-actions">
              <a href="#projects" className="btn-gold">
                {hero.ctaPrimary} <ArrowRight size={18} />
              </a>
              <a href="#contact">
                {hero.ctaSecondary} <ArrowRight size={18} />
              </a>
            </div>
          </div>
          <div className="closeup">
            <div className="portrait-cel">
              <Image
                src="/studio/wide.webp"
                alt="Yash & Litchu"
                width={2172}
                height={724}
                priority
              />
              <SleepyEyes />
            </div>
            <svg className="rays" viewBox="0 0 80 82" aria-hidden="true">
              <path d="M7 72 Q24 69 40 72" />
              <path d="M29 30 L52 50" />
              <path d="M63 7 L72 32" />
            </svg>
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
        <div className="panorama" aria-hidden="true">
          <div className="room" />
        </div>
        <div className="vine near" aria-hidden="true" />
        <div className="vine far" aria-hidden="true" />
        <Dream />
        <a className="hero-scroll" href="#projects">
          {nav.explore} <ArrowDown size={16} />
        </a>
      </div>
    </section>
  )
}
