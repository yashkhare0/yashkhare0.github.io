"use client"

import { useState } from "react"
import { useTranslation } from "@/lib/i18n"

export function Testimonials() {
  const { testimonials } = useTranslation()
  const [active, setActive] = useState(0)
  const letter = testimonials.items.at(active)
  if (!letter) return null
  return (
    <section id="testimonials" className="section-viewport" aria-label={testimonials.headline}>
      <div className="mx-auto max-w-6xl px-6 sm:px-8 relative">
        <span aria-hidden="true" className="section-number">
          07
        </span>
        <header className="work-heading">
          <h2 className="text-section-heading font-display">{testimonials.headline}</h2>
          <div className="letter-tabs" role="group" aria-label={testimonials.headline}>
            {testimonials.items.map((item, i) => (
              <button
                key={item.name}
                type="button"
                aria-label={item.name}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                {String(i + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </header>
        <div className="letters" aria-live="polite">
          <figure key={letter.name}>
            <div className="postage" aria-hidden="true" />
            <blockquote>&ldquo;{letter.quote}&rdquo;</blockquote>
            <figcaption>
              <strong>{letter.name}</strong>
              <p>
                {letter.role}, {letter.company}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
