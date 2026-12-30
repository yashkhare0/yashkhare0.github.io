"use client"

import { useState, useRef, useEffect } from "react"
import { skills } from "@/config/content"
import { useTranslation } from "@/lib/i18n"

export function Skills() {
  const t = useTranslation()
  const [activeCategory, setActiveCategory] = useState<string>("all")

  const toolbox = useRef<HTMLDivElement>(null)
  const categories = t.skills.categories.filter((cat) => cat.key !== "all")
  const visible = categories.filter((cat) => activeCategory === "all" || cat.key === activeCategory)
  const count = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  ).length

  return (
    <section id="skills" className="section-viewport" aria-label={t.skills.headline}>
      <div className="chapter">
        <span aria-hidden="true" className="section-number">
          05
        </span>
        <header className="work-heading">
          <h2 className="text-section-heading font-display">{t.skills.headline}</h2>
          <p>{t.skills.subheadline}</p>
        </header>
        <div ref={toolbox} className="toolbox">
          <div className="tool-controls">
            <div role="group" aria-label={t.skills.headline}>
              {t.skills.categories.map((cat) => (
                <button
                  type="button"
                  key={cat.key}
                  aria-pressed={activeCategory === cat.key}
                  onClick={() => {
                    setActiveCategory(cat.key)
                    // The sticky filters can outlive the height of the filtered list.
                    const list = toolbox.current
                    if (list && list.getBoundingClientRect().top < 90)
                      list.scrollIntoView({ block: "start", behavior: "instant" })
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <p className="chapter-label" aria-live="polite">
              {count} {t.skills.technologiesCount}
              {activeCategory !== "all" && ` ${t.skills.inCategory} ${visible[0]?.label}`}
            </p>
            <Studio />
          </div>
          <div className="tools" key={activeCategory}>
            {visible.map((cat) => (
              <div key={cat.key}>
                <h3 className="chapter-label">{cat.label}</h3>
                <ul>
                  {skills
                    .filter((skill) => skill.category === cat.key)
                    .map((skill) => (
                      <li key={skill.name}>{skill.name}</li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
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
