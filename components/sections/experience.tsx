"use client"

import { ChapterArt } from "./chapter-art"
import { MapPin, Calendar, ChevronRight } from "lucide-react"
import { experiences } from "@/config/content"
import { useTranslation } from "@/lib/i18n"

export function Experience() {
  const t = useTranslation()

  return (
    <section id="experience" className="section-viewport" aria-label={t.experience.headline}>
      <div className="career relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
        {/* Section number */}
        <span aria-hidden="true" className="section-number">
          03
        </span>

        {/* Heading */}
        <div className="career-heading mb-14">
          <h2 className="text-section-heading font-display">{t.experience.headline}</h2>
          <p className="font-body text-lg mt-2" style={{ color: "var(--text-secondary)" }}>
            {t.experience.subheadline}
          </p>
          <ChapterArt name="case" />
        </div>

        {/* Timeline */}
        <div className="career-track relative">
          {/* Self-drawing SVG line */}
          <svg
            className="absolute left-0 sm:left-8 top-0 bottom-0 w-px overflow-visible"
            style={{ height: "100%" }}
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="100%"
              stroke="var(--accent-gold)"
              strokeWidth="1"
              strokeOpacity="0.9"
            />
          </svg>

          <div className="space-y-10">
            {t.experience.items.map((item, i) => {
              const exp = experiences[i]
              return (
                <div key={exp.id} className="timeline-item relative pl-8 sm:pl-20">
                  {/* Timeline dot */}
                  <div className="absolute left-0 sm:left-8 top-2 -translate-x-1/2">
                    <div
                      className={`w-3 h-3 rounded-full border-2 ${
                        exp.current ? "animate-pulse-gold" : ""
                      }`}
                      style={{
                        background: exp.current ? "var(--accent-gold)" : "var(--bg-primary)",
                        borderColor: "var(--accent-gold)",
                        boxShadow: exp.current ? "0 0 16px var(--accent-gold-glow)" : "none",
                      }}
                    />
                  </div>

                  {/* Content card */}
                  <div className="career-entry">
                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-2">
                        <div>
                          <h3 className="font-display text-lg font-bold">
                            {item.company || item.role}
                          </h3>
                          {item.company && (
                            <p
                              className="font-body text-sm font-medium"
                              style={{ color: "var(--accent-gold)" }}
                            >
                              {item.role}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-col items-start sm:items-end gap-1 flex-shrink-0">
                          <div
                            className="flex items-center gap-1.5 text-xs"
                            style={{ color: "var(--text-tertiary)" }}
                          >
                            <Calendar size={11} />
                            <span className="font-mono">{item.period}</span>
                          </div>
                          <div
                            className="flex items-center gap-1.5 text-xs"
                            style={{ color: "var(--text-tertiary)" }}
                          >
                            <MapPin size={11} />
                            <span className="font-mono">{item.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Highlights */}
                      <ul className="space-y-2 mb-4">
                        {item.highlights.map((highlight, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 font-body text-sm leading-relaxed"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            <ChevronRight
                              size={13}
                              className="flex-shrink-0 mt-1"
                              style={{ color: "var(--accent-gold)" }}
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span key={tech} className="skill-tag text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
