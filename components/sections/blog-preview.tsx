"use client"

import { ArrowUpRight, Clock, Calendar } from "lucide-react"
import { posts } from "#velite"
import { MagneticCard } from "@/components/effects/magnetic-card"
import { useTranslation } from "@/lib/i18n"
import { useLocale } from "@/lib/i18n"

export function BlogPreview() {
  const t = useTranslation()
  const locale = useLocale()

  const localeMap: Record<string, string> = { en: "en-US", de: "de-DE", fr: "fr-FR" }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString(localeMap[locale] || "en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const publishedPosts = posts
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <section id="blog" className="section-viewport"
      aria-label={t.blog.headline}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-28">
        {/* Section number */}
        <span aria-hidden="true" className="section-number">06</span>

        {/* Heading — no divider, serif accent */}
        <div className="mb-14">
          <h2 className="text-section-heading font-display">
            {t.blog.headline}
          </h2>
          <p className="font-body text-lg mt-2" style={{ color: "var(--text-secondary)" }}>
            {t.blog.subheadline}
          </p>
        </div>

        {/* Blog grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {publishedPosts.map((post) => (
            <MagneticCard key={post.slug} intensity={5}>
              <a
                href={`/${locale}/blog/${post.slug}/`}
                className="block h-full"
              >
                <article className="card-editorial p-6 h-full group cursor-pointer">
                  <div className="relative z-20">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded"
                          style={{
                            background: "var(--accent-gold-muted)",
                            color: "var(--accent-gold)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-lg font-bold mb-3 transition-colors duration-300 group-hover:text-[var(--accent-gold)]">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p
                      className="font-body text-sm leading-relaxed mb-4 line-clamp-3"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {post.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5" style={{ color: "var(--text-tertiary)" }}>
                          <Calendar size={12} />
                          <span className="font-mono text-xs">{formatDate(post.date)}</span>
                        </div>
                        <div className="flex items-center gap-1.5" style={{ color: "var(--text-tertiary)" }}>
                          <Clock size={12} />
                          <span className="font-mono text-xs">{post.readingTime}</span>
                        </div>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ color: "var(--accent-gold)" }}
                      />
                    </div>
                  </div>
                </article>
              </a>
            </MagneticCard>
          ))}
        </div>
      </div>
    </section>
  )
}
