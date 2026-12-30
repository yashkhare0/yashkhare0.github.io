"use client"

import { useEffect, useRef } from "react"
import { SectionNav } from "@/components/navigation/section-nav"
import { About } from "@/components/sections/about"
import { BlogPreview } from "@/components/sections/blog-preview"
import { Contact } from "@/components/sections/contact"
import { Education } from "@/components/sections/education"
import { Experience } from "@/components/sections/experience"
import { Hero } from "@/components/sections/hero"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { Testimonials } from "@/components/sections/testimonials"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { animatePortfolio } from "@/components/effects/portfolio-motion"
import "@/styles/studio.css"
import "@/styles/chapters.css"

export default function Home() {
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const page = main.current
    if (!page) return
    const media = animatePortfolio(page)
    // Keep trigger positions accurate after fonts, activity and skill filters settle.
    const resize = new ResizeObserver(() => ScrollTrigger.refresh())
    resize.observe(page)
    const target = document.getElementById(window.location.hash.slice(1))
    if (target && page.contains(target)) {
      void document.fonts.ready.then(() => {
        if (page.isConnected && window.location.hash === "#" + target.id) {
          target.scrollIntoView({ behavior: "instant" })
        }
      })
    }
    return () => {
      resize.disconnect()
      media.revert()
    }
  }, [])

  return (
    <>
      <SectionNav />
      <main ref={main} className="portfolio">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Education />
        <Skills />
        <BlogPreview />
        <Testimonials />
        <Contact />
      </main>
    </>
  )
}
