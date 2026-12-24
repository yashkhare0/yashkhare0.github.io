"use client"

import { ArrowUpRight, Github, Star } from "lucide-react"
import { projects } from "@/config/content"
import { useTranslation } from "@/lib/i18n"

export function Projects() {
  const t = useTranslation()

  const mergedProjects = projects.map((p, i) => ({
    ...p,
    title: t.projects.items[i]?.title ?? p.title,
    description: t.projects.items[i]?.description ?? p.description,
  }))

  const featuredProject = mergedProjects.find((p) => p.featured)
  const otherProjects = mergedProjects.filter((p) => !p.featured)

  return (
    <section
      id="projects"
      className="section-viewport"
      aria-label={t.projects.headline}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
        {/* Section number */}
        <span aria-hidden="true" className="section-number">
          05
        </span>

        {/* Heading with count badge */}
        <div className="mb-12">
          <div className="flex items-baseline gap-4">
            <h2 className="text-section-heading font-display">
              {t.projects.headline}
            </h2>
            <span
              className="font-mono text-sm px-3 py-1 rounded-full"
              style={{
                background: "var(--accent-gold-muted)",
                color: "var(--accent-gold)",
              }}
            >
              {mergedProjects.length}
            </span>
          </div>
          <p
            className="font-body text-lg mt-2"
            style={{ color: "var(--text-secondary)" }}
          >
            {t.projects.subheadline}
          </p>
        </div>

        {/* Featured project — editorial wide card */}
        {featuredProject && (
          <div className="card-editorial p-8 sm:p-10 mb-8">
            <div className="relative z-10 grid md:grid-cols-[1.4fr_1fr] gap-6 items-center">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <Star size={14} style={{ color: "var(--accent-gold)" }} />
                  <span
                    className="font-mono text-[11px] uppercase tracking-[0.15em]"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    {t.projects.featured}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">
                  {featuredProject.title}
                </h3>
                <p
                  className="font-body text-base leading-relaxed mb-6 max-w-xl"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {featuredProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {featuredProject.tags.map((tag) => (
                    <span key={tag} className="skill-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <span
                    className="font-mono text-sm"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {featuredProject.year}
                  </span>
                  {featuredProject.githubUrl && (
                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 font-body text-sm cursor-pointer transition-colors"
                      style={{ color: "var(--accent-gold)" }}
                    >
                      <Github size={14} /> <span>{t.projects.source}</span>
                    </a>
                  )}
                  {featuredProject.liveUrl && (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 font-body text-sm cursor-pointer transition-colors"
                      style={{ color: "var(--accent-gold)" }}
                    >
                      <ArrowUpRight size={14} /> <span>{t.projects.live}</span>
                    </a>
                  )}
                </div>
              </div>
              <svg
                className="project-layers"
                viewBox="0 -16 360 292"
                aria-hidden="true"
              >
                {[70, 0, -70].map((offset, index) => (
                  <g
                    key={offset}
                    transform={
                      "translate(180 " +
                      (130 + offset) +
                      ") scale(1 .5) rotate(-45)"
                    }
                  >
                    <rect
                      x="-94"
                      y="-94"
                      width="188"
                      height="188"
                      rx="14"
                      fill="var(--bg-elevated)"
                      stroke="currentColor"
                    />
                    {Array.from({ length: 9 }, (_, i) => (
                      <rect
                        key={i}
                        x={(i % 3) * 56 - 78}
                        y={Math.floor(i / 3) * 56 - 78}
                        width="44"
                        height="44"
                        rx="6"
                        fill="currentColor"
                        fillOpacity={i === index * 2 + 2 ? 0.9 : 0.08}
                        stroke="currentColor"
                        strokeOpacity=".4"
                      />
                    ))}
                  </g>
                ))}
              </svg>
            </div>
          </div>
        )}

        <div className="project-index">
          <div className="project-dial" aria-hidden="true">
            <svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor">
              <g className="dial-rings">
                {Array.from({ length: 18 }, (_, i) => (
                  <ellipse
                    key={i}
                    rx="174"
                    ry="101"
                    transform={`rotate(${i * 10})`}
                    strokeOpacity=".35"
                  />
                ))}
              </g>
              <circle r="189" strokeDasharray="1 5" />
              <g className="dial-hand">
                <path
                  d="M0 -167Q2 -184 14 -185Q2 -186 0 -200Q-2 -186 -14 -185Q-2 -184 0 -167"
                  fill="currentColor"
                />
              </g>
            </svg>
            <span className="dial-count">01</span>
          </div>
          <div className="index-list">
            {otherProjects.map((project, index) => (
              <article className="project-row" key={project.id}>
                <div className="relative z-20">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="font-mono text-xs"
                      style={{ color: "var(--text-tertiary)" }}
                    >
                      {String(index + 1).padStart(2, "0")} &nbsp; / &nbsp;{" "}
                      {project.year}
                    </span>
                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} — ${t.projects.source}`}
                          className="project-icon-link transition-colors cursor-pointer"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          <Github size={15} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} — ${t.projects.live}`}
                          className="project-icon-link transition-colors cursor-pointer"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-bold mb-2">
                    {project.title}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed mb-4"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 rounded"
                        style={{
                          background: "var(--bg-surface)",
                          color: "var(--text-tertiary)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
