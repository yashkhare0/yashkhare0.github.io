"use client"

import { useTranslation } from "@/lib/i18n"

export function Testimonials() {
  const t = useTranslation()

  return (
    <section id="testimonials" className="section-viewport items-center justify-center"
      aria-label={t.testimonials.headline}
    >
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8">
        {/* Section number */}
        <span aria-hidden="true" className="section-number">07</span>

        {/* Heading — centered, large serif quote mark */}
        <div className="mb-14">
          <span
            className="font-serif text-6xl sm:text-8xl block mb-2 leading-none"
            style={{ color: "var(--accent-gold)" }}
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <h2 className="text-section-heading font-display">
            {t.testimonials.headline}
          </h2>
        </div>

        {/* Testimonials — large editorial quotes */}
        <div className="space-y-8">
          {t.testimonials.items.map((testimonial, i) => (
              <div
                key={`${testimonial.name}-${i}`}
                className="card-editorial p-8 sm:p-10"
              >
                <div className="relative z-10">
                  {/* Large quote text */}
                  <blockquote
                    className="font-serif text-xl sm:text-2xl leading-relaxed mb-6 italic"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {testimonial.quote}
                  </blockquote>

                  {/* Author — inline */}
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center font-display text-xs font-bold"
                      style={{
                        background: "var(--accent-gold-muted)",
                        color: "var(--accent-gold)",
                      }}
                    >
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-body text-sm font-medium">{testimonial.name}</p>
                      <p className="font-body text-xs" style={{ color: "var(--text-tertiary)" }}>
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
          ))}
        </div>
      </div>
    </section>
  )
}
