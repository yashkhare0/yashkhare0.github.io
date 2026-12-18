"use client"

import { useTranslation } from "@/lib/i18n"

export function Education() {
  const t = useTranslation()

  return (
    <section id="education" className="section-viewport" aria-label={t.about.educationHeading}>
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
        <span aria-hidden="true" className="section-number">03</span>

        <div className="mb-14">
          <h2 className="text-section-heading font-display">
            {t.about.educationHeading}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.about.education.map((edu, i) => (
            <div
              key={i}
              className="p-5 rounded-lg border"
              style={{
                background: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <p className="font-display text-sm font-semibold mb-1">{edu.degree}</p>
              {edu.specialization && (
                <p className="font-body text-xs mb-2" style={{ color: "var(--accent-gold)" }}>
                  {edu.specialization}
                </p>
              )}
              <p className="font-body text-sm" style={{ color: "var(--text-secondary)" }}>
                {edu.institution}
              </p>
              <p className="font-body text-xs mt-1" style={{ color: "var(--text-tertiary)" }}>
                {edu.location}
              </p>
              <p className="font-mono text-xs mt-2" style={{ color: "var(--text-tertiary)" }}>
                {edu.period}
              </p>
              {edu.details && edu.details.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {edu.details.map((detail, di) => (
                    <li
                      key={di}
                      className="font-body text-xs leading-relaxed flex gap-2"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span style={{ color: "var(--accent-gold)" }}>▪</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
