"use client"

import Image from "next/image"
import { ArrowUpRight, Code2, Plus } from "lucide-react"
import { projects } from "@/config/content"
import { useTranslation } from "@/lib/i18n"

export function Projects() {
  const t = useTranslation()
  const localized = projects.map((project, i) => ({
    ...project,
    ...t.projects.items[i],
  }))
  const featured = localized.filter((project) => project.image)
  const archive = localized.filter((project) => !project.image)

  return (
    <section id="projects" className="section-viewport" aria-label={t.projects.headline}>
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
        <span aria-hidden="true" className="section-number">
          01
        </span>
        <header className="work-heading">
          <h2 className="text-section-heading font-display">
            {t.projects.headline} <sup>{localized.length}</sup>
          </h2>
          <p>{t.projects.subheadline}</p>
        </header>
        {featured.map((project) => (
          <article key={project.id} className="spread">
            <div className="spread-copy">
              <p className="spread-label">
                {t.projects.featured} &nbsp; / &nbsp; {project.year}
              </p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="spread-tags">{project.tags.join(" · ")}</div>
              <div className="spread-links">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    {t.projects.live} <ArrowUpRight size={19} />
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    {t.projects.source} <Code2 size={17} />
                  </a>
                )}
              </div>
            </div>
            {project.image && (
              <div className="object-shot" aria-hidden="true">
                <svg viewBox="0 0 520 520" fill="none" stroke="currentColor">
                  <path pathLength="1" d="M75 366 C-90 502 70 516 314 353 S592 28 383 130" />
                  <path
                    pathLength="1"
                    d="M419 96 l9 -33 M436 108 l27 -21 M444 124 l34 -5"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
                <Image src={project.image} alt="" width={840} height={840} />
              </div>
            )}
          </article>
        ))}
        <ProjectIndex otherProjects={archive} />
      </div>
    </section>
  )
}

function ProjectIndex({ otherProjects }: { otherProjects: typeof projects }) {
  const t = useTranslation()
  return (
    <div className="project-index">
      <div className="project-dial" aria-hidden="true">
        <svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor">
          <g className="dial-rings">
            {Array.from({ length: 18 }, (_, i) => (
              <ellipse
                key={i}
                rx="174"
                ry="101"
                transform={`rotate(${String(i * 10)})`}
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
            <div>
              <details open={index === 0}>
                <summary>
                  <span className="chapter-label">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{project.title}</h3>
                  <Plus aria-hidden="true" />
                </summary>
                <div className="archive-info">
                  <p>{project.description}</p>
                  <div className="spread-tags">
                    {project.year} &nbsp; / &nbsp; {project.tags.join(" · ")}
                  </div>
                  <div className="spread-links">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        {t.projects.source}
                        <Code2 size={17} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        {t.projects.live}
                        <ArrowUpRight size={17} />
                      </a>
                    )}
                  </div>
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
