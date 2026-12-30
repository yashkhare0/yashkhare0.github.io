import { enterStudio, scrollStudio } from "./hero-motion"
import { MotionPathPlugin } from "gsap/MotionPathPlugin"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

function revealChapters(page: HTMLElement) {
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
}

function revealWork(page: HTMLElement) {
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
    ".timeline-item, .project-row, .journal article, .degree, .bio-note"
  )) {
    gsap.from(row.matches(".project-row") ? row.firstElementChild : row, {
      y: 74,
      rotation: row.matches(".timeline-item") ? 0 : -2,
      opacity: 0.24,
      ease: "power2.out",
      scrollTrigger: {
        trigger: row,
        start: "top bottom",
        end: "top 62%",
        scrub: 0.28,
      },
    })
  }
}

function illustrate(page: HTMLElement) {
  gsap.registerPlugin(MotionPathPlugin)
  for (const scene of page.querySelectorAll(".scene")) {
    const night = scene.classList.contains("night")
    const trigger = {
      trigger: scene,
      start: "top bottom",
      end: night ? "bottom bottom" : "center center",
      scrub: 0.35,
    }
    gsap.from(scene, {
      clipPath: night ? "inset(40% 42% 0% 42% round 44%)" : "inset(14% 30% 14% 30% round 45%)",
      ease: "power2.out",
      scrollTrigger: trigger,
    })
    gsap.from(scene.querySelector("img"), {
      scale: 1.28,
      yPercent: night ? 8 : -9,
      ease: "none",
      scrollTrigger: { ...trigger, end: night ? "bottom bottom" : "bottom top" },
    })
  }
  for (const art of page.querySelectorAll(".chapter-art")) {
    const section = art.closest("section") ?? art
    const direction = section.id === "education" ? 1 : -1
    const path = art.querySelector<SVGPathElement>(".air-route")
    if (!path) continue
    const image = art.querySelector("img")
    gsap.set(art.querySelector(".route-plane"), { visibility: "visible", svgOrigin: "0 0" })
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: () => (window.innerWidth < 1024 ? "top bottom" : "top 85%"),
          end: () =>
            window.innerWidth < 1024
              ? "+=" + (art.clientWidth + window.innerHeight + 180)
              : "bottom 20%",
          invalidateOnRefresh: true,
          scrub: 0.4,
        },
      })
      .to(art.querySelector(".route-plane"), { motionPath: { path, autoRotate: true }, duration: 1 }, 0)
      .fromTo(
        image,
        { rotation: direction * 26, yPercent: 22, scale: 0.7, rotationY: direction * 45 },
        {
          rotation: -6 * direction,
          yPercent: 3,
          rotationY: 0,
          scale: 1,
          duration: 0.32,
          ease: "power2.out",
        },
        0
      )
      .to(image, { yPercent: -9, rotation: 10 * direction, duration: 0.68 }, 0.32)
  }
  gsap.from(".letters", {
    rotation: -9,
    yPercent: 20,
    scale: 0.82,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#testimonials",
      start: "top 82%",
      end: "top 12%",
      scrub: 0.38,
    },
  })
}

function trackProjects(page: HTMLElement) {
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
        if (self.isActive && count) count.textContent = String(i + 1).padStart(2, "0")
      },
    })
  })
  return () => rows.forEach((row) => row.classList.remove("in-view"))
}

export function animatePortfolio(page: HTMLElement) {
  const media = gsap.matchMedia()
  media.add(
    "(prefers-reduced-motion: no-preference)",
    () => {
      enterStudio()
      showcase(page)
      revealChapters(page)
      revealWork(page)
      illustrate(page)
    },
    page
  )
  media.add(
    "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    () => {
      const controller = new AbortController()
      const { signal } = controller
      for (const shot of page.querySelectorAll<HTMLElement>(".object-shot")) {
        const turn = gsap.quickTo(shot, "rotationY", { duration: 0.65, ease: "power3.out" })
        const lift = gsap.quickTo(shot, "rotationX", { duration: 0.65, ease: "power3.out" })
        const arc = gsap.quickTo(shot.querySelector("svg"), "rotation", { duration: 0.9 })
        shot.addEventListener(
          "pointermove",
          (event) => {
            const rect = shot.getBoundingClientRect()
            const x = (event.clientX - rect.left) / rect.width - 0.5
            const y = (event.clientY - rect.top) / rect.height - 0.5
            turn(x * 26)
            lift(-y * 22)
            arc(-x * 28)
          },
          { signal }
        )
        shot.addEventListener(
          "pointerleave",
          () => {
            turn(0)
            lift(0)
            arc(0)
          },
          { signal }
        )
      }
      return () => controller.abort()
    },
    page
  )
  media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    return trackProjects(page)
  })

  media.add("(min-height: 640px) and (prefers-reduced-motion: no-preference)", scrollStudio, page)
  return media
}

function showcase(page: HTMLElement) {
  for (const spread of page.querySelectorAll(".spread")) {
    const photo = spread.querySelector(".object-shot img")
    const caption = spread.querySelector(".spread-copy")
    const paths = spread.querySelectorAll(".object-shot path")
    const direction = spread.matches(":nth-of-type(even)") ? -1 : 1
    gsap
      .timeline({
        scrollTrigger: {
          trigger: spread,
          start: "top 95%",
          end: "center 48%",
          scrub: 0.35,
        },
      })
      .from(
        photo,
        {
          yPercent: 32,
          rotation: direction * 19,
          rotationY: direction * 47,
          scale: 0.7,
          duration: 1,
          ease: "power2.out",
        },
        0
      )
      .from(
        caption,
        { y: 65, clipPath: "inset(0 0 100% 0)", duration: 0.85, ease: "power2.out" },
        0
      )
      .fromTo(
        paths,
        { strokeDasharray: 1, strokeDashoffset: 1 },
        { strokeDashoffset: 0, stagger: 0.32, duration: 0.66 },
        0.02
      )
    gsap.to(spread.querySelector(".object-shot"), {
      yPercent: -14,
      ease: "none",
      scrollTrigger: {
        trigger: spread,
        start: "center 48%",
        end: "bottom top",
        scrub: true,
      },
    })
  }
  gsap.fromTo(
    ".companion canvas",
    { "--travel": 0 },
    {
      "--travel": 1,
      ease: "none",
      scrollTrigger: {
        trigger: ".toolbox",
        start: "top bottom",
        end: "center center",
        scrub: 0.4,
      },
    }
  )
}
