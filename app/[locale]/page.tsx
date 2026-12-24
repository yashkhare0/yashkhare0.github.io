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
import "@/styles/nightfall.css"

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
        const entrance = gsap.timeline({
          paused: true,
          defaults: {
            ease: "power3.out",
            clearProps: "transform,opacity,clipPath",
          },
        })
        entrance
          .from(
            ".hero-portrait",
            { rotation: -12, scale: 0.8, opacity: 0, duration: 1.15 },
            0
          )
          .from(
            ".hero-copy h1 > *",
            {
              clipPath: "inset(0 0 100% 0)",
              yPercent: 32,
              rotation: 6,
              duration: 0.95,
              stagger: 0.13,
            },
            0
          )
          .from(
            ".hero-copy > p, .hero-actions",
            { y: 22, opacity: 0, duration: 0.7, stagger: 0.1 },
            0.1
          )

        // Deep links should land on their chapter without an entrance replay.
        if (window.scrollY > 0 || window.location.hash) entrance.progress(1)
        else entrance.play()

        // The stage sticks for the first part of the trip. Keep the sky
        // behind the advancing rooftops as the next chapter takes over.
        const scene = gsap.timeline({
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.35,
          },
          defaults: { ease: "none", duration: 1 },
        })
        scene
          .to(".hero-sky", { scale: 1.24, transformOrigin: "50% 30%" }, 0)
          .to(".stars", { yPercent: 24, xPercent: -12 }, 0)
          .to(
            ".moon-drift",
            { yPercent: 58, rotation: 18, scale: 0.54, duration: 0.62 },
            0
          )
          .to(
            ".tower",
            { scale: 1.85, xPercent: 40, transformOrigin: "bottom center" },
            0
          )
          .to(
            ".roofs",
            { scale: 2.8, xPercent: -20, transformOrigin: "50% 100%" },
            0
          )
          .to(".near-roof", { scaleY: 3, transformOrigin: "bottom" }, 0)
          .to(".hero-copy", { yPercent: -30, autoAlpha: 0, duration: 0.42 }, 0)
          .to(
            ".hero-copy h1 span",
            { xPercent: -55, rotation: -7, duration: 0.4 },
            0
          )
          .to(
            ".hero-copy h1 em",
            { xPercent: 45, rotation: 6, duration: 0.4 },
            0
          )
          .to(
            ".hero-scroll, .hero-social",
            { y: 135, autoAlpha: 0, duration: 0.19 },
            0
          )
        gsap.fromTo(
          "#about",
          {
            clipPath: "polygon(0 10%, 100% 0, 100% 100%, 0 100%)",
          },
          {
            clipPath: "polygon(0 0%, 100% 0, 100% 100%, 0 100%)",
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "top 45%",
              scrub: true,
            },
          }
        )

        for (const section of page.querySelectorAll(".section-viewport")) {
          const number = section.querySelector(".section-number")
          if (number)
            gsap.fromTo(
              number,
              { yPercent: 45 },
              {
                yPercent: -35,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            )
          const heading = section.querySelector("h2")
          if (heading)
            gsap.from(heading, {
              clipPath: "inset(0 100% 0 0)",
              y: 46,
              rotation: 3,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 94%",
                end: "top 50%",
                scrub: 0.3,
              },
            })
        }

        gsap.from(".career-track > svg", {
          scaleY: 0,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: ".career-track",
            start: "top 60%",
            end: "bottom 60%",
            scrub: true,
          },
        })
        for (const row of page.querySelectorAll(
          ".timeline-item, #projects .card-editorial, .project-row, .profile-stats > div, #blog .card-editorial, #testimonials blockquote"
        )) {
          gsap.from(row.matches(".project-row") ? row.firstElementChild : row, {
            y: 74,
            rotation: row.matches(".timeline-item") ? 0 : -2,
            opacity: 0.24,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row.parentElement?.matches(".profile-stats")
                ? row.parentElement
                : row,
              start: "top bottom",
              end: "top 62%",
              scrub: 0.28,
            },
          })
        }
        gsap.from(".closing-roofs", {
          yPercent: 70,
          scale: 1.5,
          ease: "none",
          scrollTrigger: {
            trigger: "#contact",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.5,
          },
        })
        gsap.from(".project-layers g", {
          y: (i) => 210 - i * 145,
          opacity: 0,
          stagger: 0.18,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".project-layers",
            start: "top bottom",
            end: "center center",
            scrub: 0.45,
          },
        })
      },
      page
    )
    media.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const count = page.querySelector(".dial-count")
        const rows = page.querySelectorAll(".project-row")
        const dial = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".index-list",
            start: "top center",
            end: "bottom center",
            scrub: 0.5,
          },
        })
        dial
          .to(".dial-rings", { rotation: -140, transformOrigin: "center" }, 0)
          .to(".dial-hand", { rotation: 360, svgOrigin: "0 0" }, 0)
        rows.forEach((row, i) => {
          ScrollTrigger.create({
            trigger: row,
            start: "top center",
            end: "bottom center",
            toggleClass: "in-view",
            onToggle: (self) => {
              if (self.isActive && count)
                count.textContent = String(i + 1).padStart(2, "0")
            },
          })
        })
        return () => rows.forEach((row) => row.classList.remove("in-view"))
      }
    )
    media.add(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const portrait = page.querySelector(".hero-portrait")
        const pup = page.querySelector(".pup")
        if (!portrait || !pup) return
        const follow = (event: PointerEvent) => {
          if (window.scrollY > window.innerHeight) return
          const dx = event.clientX / window.innerWidth - 0.5
          const dy = event.clientY / window.innerHeight - 0.5
          gsap.to(portrait, {
            x: dx * 40,
            y: dy * 30,
            rotation: dx * 7,
            duration: 0.8,
            overwrite: "auto",
          })
          gsap.to(pup, {
            x: dx * 11,
            y: dy * 7,
            duration: 0.5,
            overwrite: "auto",
          })
        }
        window.addEventListener("pointermove", follow)
        return () => {
          window.removeEventListener("pointermove", follow)
          gsap.killTweensOf([portrait, pup])
          gsap.set([portrait, pup], { clearProps: "transform" })
        }
      }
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
