"use client"

import { ChapterArt } from "./chapter-art"
import { useTranslation } from "@/lib/i18n"

export function Education() {
  const t = useTranslation()

  return (
    <section id="education" className="section-viewport" aria-label={t.about.educationHeading}>
      <div className="chapter degree-layout">
        <span aria-hidden="true" className="section-number">
          04
        </span>
        <div>
          <h2 className="text-section-heading font-display">{t.about.educationHeading}</h2>
          <ol>
            {t.about.education.map((edu) => (
              <li className="degree" key={edu.degree}>
                <p className="chapter-label">
                  {edu.period} &nbsp; / &nbsp; {edu.location}
                </p>
                <h3>{edu.degree}</h3>
                {edu.specialization && (
                  <p className="text-[var(--gold-ink)]">{edu.specialization}</p>
                )}
                <p>{edu.institution}</p>
                {edu.details?.map((detail) => (
                  <p className="text-sm mt-2" key={detail}>
                    {detail}
                  </p>
                ))}
              </li>
            ))}
          </ol>
        </div>
        <ChapterArt name="books" />
      </div>
    </section>
  )
}
