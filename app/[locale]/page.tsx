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

export default function Home() {
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const page = main.current
    if (!page) return
    const media = gsap.matchMedia()
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const hero = page.querySelector("#hero")
        gsap.from(".hero-copy > *", {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "all",
        })
        const depth = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
          defaults: { ease: "none", duration: 1 },
        })
        depth
          .to(".hero-art", { yPercent: 34, rotation: 42, scale: 1.22 }, 0)
          .to(".hero-copy", { yPercent: 24, opacity: 0 }, 0)
          .to(".hero-sky", { yPercent: 68 }, 0)

        for (const element of page.querySelectorAll(
          ".section-number, .portrait img, .text-section-heading, .project-layers"
        )) {
          const portrait = element.matches("img")
          const travel = portrait
            ? 9
            : element.matches(".section-number")
            ? 38
            : 14
          gsap.fromTo(
            element,
            { yPercent: portrait ? -travel : travel },
            {
              yPercent: portrait ? travel : -travel,
              ease: "none",
              scrollTrigger: {
                trigger: element.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          )
        }
      },
      page
    )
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
        <About />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <BlogPreview />
        <Testimonials />
        <Contact />
      </main>
    </>
  )
}
