"use client"

import { useEffect, useState } from "react"
import { Cpu, Code, Users, Github, Flame, Calendar, TrendingUp } from "lucide-react"
import Image from "next/image"
import { useTranslation } from "@/lib/i18n"
import { MagneticCard } from "@/components/effects/magnetic-card"

const iconMap: Record<string, React.ReactNode> = {
  brain: <Cpu size={22} />,
  code: <Code size={22} />,
  users: <Users size={22} />,
}

// GitHub contribution intensity to gold palette mapping
const LEVEL_COLORS_DARK = [
  "rgba(255,255,255,0.04)",   // level 0 — empty
  "rgba(212,168,67,0.15)",    // level 1
  "rgba(212,168,67,0.35)",    // level 2
  "rgba(212,168,67,0.6)",     // level 3
  "rgba(212,168,67,1)",       // level 4 — full gold
]

const LEVEL_COLORS_LIGHT = [
  "rgba(0,0,0,0.04)",         // level 0
  "rgba(184,146,46,0.15)",    // level 1
  "rgba(184,146,46,0.3)",     // level 2
  "rgba(184,146,46,0.55)",    // level 3
  "rgba(184,146,46,0.85)",    // level 4
]

interface ContributionDay {
  date: string
  count: number
  level: number
}

interface StreakData {
  totalContributions: number
  currentStreak: { length: number }
  longestStreak: { length: number }
}

export function About() {
  const t = useTranslation()

  const [contributions, setContributions] = useState<ContributionDay[]>([])
  const [streakData, setStreakData] = useState<StreakData | null>(null)
  const [ghLoading, setGhLoading] = useState(true)
  const [ghError, setGhError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch("/api/activity/", { signal: controller.signal })
        if (!response.ok) throw new Error("Activity unavailable")
        const { contributions, streak }: { contributions: ContributionDay[]; streak: StreakData | null } = await response.json()
        setContributions(contributions)
        setStreakData(streak)
        setGhError(!contributions.length && !streak)
      } catch {
        if (!controller.signal.aborted) setGhError(true)
      } finally {
        if (!controller.signal.aborted) setGhLoading(false)
      }
    }
    void load()
    return () => controller.abort()
  }, [])

  const getHeatmapGrid = () => {
    const data = contributions
    if (!data.length) return []

    const weeks: ContributionDay[][] = []
    let currentWeek: ContributionDay[] = []

    // Pad the first week so it starts on Monday (day 0 = Monday in our grid)
    if (data.length > 0) {
      const firstDay = new Date(data[0].date).getDay()
      // Convert Sunday=0 to our Monday=0 format
      const mondayOffset = firstDay === 0 ? 6 : firstDay - 1
      for (let i = 0; i < mondayOffset; i++) {
        currentWeek.push({ date: "", count: 0, level: -1 }) // placeholder
      }
    }

    for (const day of data) {
      currentWeek.push(day)
      if (currentWeek.length === 7) {
        weeks.push(currentWeek)
        currentWeek = []
      }
    }
    if (currentWeek.length > 0) {
      weeks.push(currentWeek)
    }

    return weeks
  }

  const heatmapWeeks = getHeatmapGrid()
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const checkTheme = () => setIsDark(document.documentElement.classList.contains("dark"))
    checkTheme()
    const observer = new MutationObserver(checkTheme)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  const levelColors = isDark ? LEVEL_COLORS_DARK : LEVEL_COLORS_LIGHT

  return (
    <section id="about" className="section-viewport"
      aria-label={t.about.headline}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
        {/* Section number watermark */}
        <span aria-hidden="true" className="section-number">01</span>

        {/* Heading — editorial style, no gold divider */}
        <div className="mb-14 relative">
          <h2 className="text-section-heading font-display">
            {t.about.headline}
          </h2>
          <p className="font-body text-lg mt-2" style={{ color: "var(--text-secondary)" }}>
            {t.about.subheadline}
          </p>
        </div>

        {/* Asymmetric content grid */}
        <div className="grid lg:grid-cols-[1.2fr_minmax(0,1fr)] gap-12 lg:gap-20 mb-16">
          {/* Text column */}
          <div >
            <div className="portrait"><Image alt={t.hero.name} src="/yash.jpg" fill sizes="(max-width: 860px) 90vw, 510px" /></div>
            {t.about.paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className="font-body text-base leading-[1.8] mb-5"
                style={{ color: "var(--text-secondary)" }}
              >
                {paragraph}
              </p>
            ))}

            <dl className="profile-stats">{t.hero.stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>
            {/* Languages */}
            <div className="mt-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] mb-4" style={{ color: "var(--text-tertiary)" }}>
                {t.about.languagesHeading}
              </h3>
              <div className="flex flex-wrap gap-3">
                {t.about.languages.map((lang, i) => (
                  <div key={i} className="skill-tag">
                    <span className="font-medium" style={{ color: "var(--text-primary)" }}>{lang.language}</span>
                    <span style={{ color: "var(--text-tertiary)" }}>/ {lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: GitHub activity + highlight cards */}
          <div className="flex min-w-0 flex-col">
            {/* Highlight Cards — magnetic tilt */}
            <div className="space-y-4 order-2 mt-8">
              {t.about.highlights.map((highlight, i) => (
                <MagneticCard key={i}>
                  <div className="card-editorial p-6">
                    <div className="relative z-20 flex items-start gap-4">
                      <div
                        className="shrink-0 w-11 h-11 rounded-lg flex items-center justify-center"
                        style={{
                          background: "var(--accent-gold-muted)",
                          color: "var(--accent-gold)",
                        }}
                      >
                        {iconMap[highlight.icon]}
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold mb-1">
                          {highlight.title}
                        </h3>
                        <p className="font-body text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {highlight.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </MagneticCard>
              ))}
            </div>

            {/* GitHub Activity */}
            <div className="order-1 min-h-[365px]">
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] mb-6" style={{ color: "var(--text-tertiary)" }}>
                {t.about.githubHeading}
              </h3>

              {ghLoading ? (
                /* Loading skeleton */
                <div className="space-y-4">
                  <div className="flex gap-6">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="h-16 w-32 rounded-lg animate-pulse"
                        style={{ background: "var(--bg-surface)" }}
                      />
                    ))}
                  </div>
                  <div
                    className="h-24 w-full rounded-lg animate-pulse"
                    style={{ background: "var(--bg-surface)" }}
                  />
                </div>
              ) : ghError ? (
                /* Error state */
                <div
                  className="p-6 rounded-lg border text-center"
                  style={{ background: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
                >
                  <p className="font-body text-sm mb-3" style={{ color: "var(--text-tertiary)" }}>
                    {t.about.githubUnavailable}
                  </p>
                  <a
                    href="https://github.com/yashkhare0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body text-sm cursor-pointer"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    <Github size={14} />
                    <span>{t.about.viewOnGithub}</span>
                  </a>
                </div>
              ) : (
                <>
                  {/* Streak Stats */}
                  {streakData && (
                    <div className="grid grid-cols-3 gap-3 mb-8">
                      <div>
                        <div
                          className="font-serif text-2xl sm:text-3xl mb-0.5"
                          style={{ color: "var(--accent-gold)" }}
                        >
                          {streakData.totalContributions.toLocaleString()}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar size={11} style={{ color: "var(--text-tertiary)" }} />
                          <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--text-tertiary)" }}>
                            {t.about.totalContributions}
                          </span>
                        </div>
                      </div>

                      <div>
                        <div
                          className="font-serif text-2xl sm:text-3xl mb-0.5"
                          style={{ color: "var(--accent-gold)" }}
                        >
                          {streakData.currentStreak.length}
                          <span className="text-base ml-1" style={{ color: "var(--text-tertiary)" }}>{t.about.days}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Flame size={11} style={{ color: "var(--text-tertiary)" }} />
                          <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--text-tertiary)" }}>
                            {t.about.currentStreak}
                          </span>
                        </div>
                      </div>

                      <div>
                        <div
                          className="font-serif text-2xl sm:text-3xl mb-0.5"
                          style={{ color: "var(--accent-gold)" }}
                        >
                          {streakData.longestStreak.length}
                          <span className="text-base ml-1" style={{ color: "var(--text-tertiary)" }}>{t.about.days}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <TrendingUp size={11} style={{ color: "var(--text-tertiary)" }} />
                          <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--text-tertiary)" }}>
                            {t.about.longestStreak}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Contribution Heatmap */}
                  {heatmapWeeks.length > 0 && (
                    <div className="mb-6">
                      <div
                        className="p-4 rounded-lg border overflow-x-auto"
                        style={{ background: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
                      >
                        <div className="flex gap-[3px]" style={{ minWidth: "fit-content" }}>
                          {heatmapWeeks.map((week, wi) => (
                            <div key={wi} className="flex flex-col gap-[3px]">
                              {week.map((day, di) => (
                                <div
                                  key={`${wi}-${di}`}
                                  className="rounded-[2px] transition-colors duration-200"
                                  style={{
                                    width: "10px",
                                    height: "10px",
                                    background:
                                      day.level === -1
                                        ? "transparent"
                                        : levelColors[day.level] || levelColors[0],
                                  }}
                                  title={
                                    day.date
                                      ? `${day.count} contribution${day.count !== 1 ? "s" : ""} on ${day.date}`
                                      : undefined
                                  }
                                />
                              ))}
                            </div>
                          ))}
                        </div>

                        {/* Legend */}
                        <div className="flex items-center justify-end gap-2 mt-3">
                          <span className="font-mono text-[10px]" style={{ color: "var(--text-tertiary)" }}>{t.about.less}</span>
                          {levelColors.map((color, i) => (
                            <div
                              key={i}
                              className="rounded-[2px]"
                              style={{ width: "10px", height: "10px", background: color }}
                            />
                          ))}
                          <span className="font-mono text-[10px]" style={{ color: "var(--text-tertiary)" }}>{t.about.more}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* GitHub profile link */}
                  <a
                    href="https://github.com/yashkhare0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body text-sm cursor-pointer transition-colors"
                    style={{ color: "var(--accent-gold)" }}
                  >
                    <Github size={14} />
                    <span>{t.about.viewOnGithub}</span>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
