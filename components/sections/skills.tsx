"use client"

import { useState } from "react"
import { skills } from "@/config/content"
import { MagneticCard } from "@/components/effects/magnetic-card"
import { useTranslation } from "@/lib/i18n"

export function Skills() {
  const t = useTranslation()
  const [activeCategory, setActiveCategory] = useState<string>("all")

  const categoryLabelMap: Record<string, string> = Object.fromEntries(
    t.skills.categories.map((c) => [c.key, c.label])
  )

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory)

  return (
    <section id="skills" className="section-viewport"
      aria-label={t.skills.headline}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
        {/* Section number */}
        <span aria-hidden="true" className="section-number">04</span>

        {/* Heading with inline count */}
        <div className="mb-10">
          <div className="flex items-baseline gap-4">
            <h2 className="text-section-heading font-display">
              {t.skills.headline}
            </h2>
            <span
              className="font-mono text-sm px-3 py-1 rounded-full"
              style={{
                background: "var(--accent-gold-muted)",
                color: "var(--accent-gold)",
              }}
            >
              {skills.length}
            </span>
          </div>
          <p className="font-body text-lg mt-2" style={{ color: "var(--text-secondary)" }}>
            {t.skills.subheadline}
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label={t.skills.headline}>
          {t.skills.categories.map((cat) => (
            <button
              type="button"
              key={cat.key}
              aria-pressed={activeCategory === cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className="px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-300 cursor-pointer border"
              style={{
                background: activeCategory === cat.key ? "var(--accent-gold)" : "transparent",
                color: activeCategory === cat.key ? "var(--text-inverse)" : "var(--text-secondary)",
                borderColor: activeCategory === cat.key ? "var(--accent-gold)" : "var(--border-default)",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills grid — magnetic cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
        >
          {filteredSkills.map((skill) => (
            <MagneticCard key={skill.name} intensity={5}>
              <div
                className="card-editorial p-4 text-center cursor-default"
              >
                <span className="font-body text-sm font-medium block relative z-20" style={{ color: "var(--text-primary)" }}>
                  {skill.name}
                </span>
                <span
                  className="font-mono text-[10px] uppercase tracking-wider mt-1 block relative z-20"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {categoryLabelMap[skill.category] || skill.category}
                </span>
              </div>
            </MagneticCard>
          ))}
        </div>

        {/* Filtered count */}
        <div className="mt-8" aria-live="polite" aria-atomic="true">
          <span className="font-mono text-sm" style={{ color: "var(--text-tertiary)" }}>
            {filteredSkills.length} {t.skills.technologiesCount}
            {activeCategory !== "all" && ` ${t.skills.inCategory} ${t.skills.categories.find((c) => c.key === activeCategory)?.label}`}
          </span>
        </div>
      </div>
    </section>
  )
}
