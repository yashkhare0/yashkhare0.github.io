"use client"

import { ArrowUpRight } from "lucide-react"
import { posts } from "#velite"
import { ChapterArt } from "./chapter-art"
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
    <section id="blog" className="section-viewport" aria-label={t.blog.headline}>
      <div className="chapter journal">
        <span aria-hidden="true" className="section-number">
          06
        </span>
        <header>
          <h2 className="text-section-heading font-display">{t.blog.headline}</h2>
          <p>{t.blog.subheadline}</p>
          <ChapterArt name="press" />
        </header>
        <div>
          {publishedPosts.map((post) => (
            <article key={post.slug}>
              <a href={`/${locale}/blog/${post.slug}/`}>
                <div className="chapter-label">
                  {formatDate(post.date)} &nbsp; / &nbsp; {post.readingTime}
                </div>
                <h3>
                  {post.title}
                  <ArrowUpRight aria-hidden="true" />
                </h3>
                <p>{post.excerpt}</p>
                <div className="spread-tags">{post.tags.join(" · ")}</div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
