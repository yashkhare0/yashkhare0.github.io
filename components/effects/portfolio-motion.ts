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
    ".timeline-item, #projects .card-editorial, .project-row, #blog .card-editorial, #testimonials blockquote"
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
  gsap.from(".original-portrait", {
    rotation: -12,
    scale: 0.74,
    xPercent: -18,
    clipPath: "inset(0 100% 0 0)",
    ease: "power2.out",
    scrollTrigger: { trigger: ".original-portrait", start: "top bottom", end: "center 55%", scrub: 0.4 },
  })
  gsap.from(".closing-silk", {
    rotation: -65,
    scale: 0.58,
    yPercent: 45,
    ease: "none",
    scrollTrigger: { trigger: "#contact", start: "top bottom", end: "bottom bottom", scrub: 0.6 },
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
      scrollStudio()
      revealChapters(page)
      revealWork(page)
    },
    page
  )
  media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
    return trackProjects(page)
  })

  return media
}

function enterStudio() {
  if (window.scrollY > 0 || window.location.hash) return
  gsap
    .timeline({ defaults: { ease: "power4.out", duration: 1.15 } })
    .from(".hero-copy h1", { clipPath: "inset(0 0 100% 0)" }, 0)
    .from(".plinth, .foil, .silk", { opacity: 0 }, 0)
    .from(
      ".hero-role, .hero-intro, .hero-actions, .hero-greeting",
      {
        y: 22,
        opacity: 0,
        stagger: 0.065,
        clearProps: "transform,opacity",
      },
      0.12
    )
}

function scrollStudio() {
  const film = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: 0.42,
      invalidateOnRefresh: true,
    },
  })
  // One playhead drives the articulated model, pigment and type, including in reverse.
  film
    .fromTo(".companion canvas", { "--travel": 0 }, { "--travel": 1, duration: 0.83 }, 0)
    .to(".hero-copy h1 span", { xPercent: -126, rotation: -14, duration: 0.24 }, 0)
    .to(".hero-copy h1 em", { xPercent: 123, rotation: 14, duration: 0.24 }, 0)
    .to(".hero-copy, .hero-scroll, .hero-social", { autoAlpha: 0, y: -35, duration: 0.2 }, 0)
    .to(".silk", { rotation: -114, scale: 1.94, duration: 0.26 }, 0)
    .to(".foil", { xPercent: -183, scale: 2.45, rotation: 110, duration: 0.32 }, 0)
    .to(".companion", { scale: 1.52, yPercent: 16, duration: 0.22 }, 0)
    .to(".plinth", { opacity: 0, duration: 0.15 }, 0)
    .to(
      ".companion",
      {
        scale: 1.06,
        x: () => (innerWidth > 760 ? -innerWidth * 0.2 : 0),
        yPercent: () => (innerWidth > 760 ? 10 : 25),
        duration: 0.22,
        ease: "power2.inOut",
      },
      0.22
    )
    .to(
      ".silk",
      { rotation: -221, x: () => (innerWidth > 760 ? -innerWidth * 0.22 : 0), scale: 1, duration: 0.18 },
      0.26
    )
    .fromTo(
      ".hero-stats > div",
      { yPercent: 50, opacity: 0 },
      { yPercent: 0, opacity: 1, stagger: 0.024, duration: 0.085 },
      0.36
    )
    .to(".hero-stats > div", { y: -65, opacity: 0, duration: 0.13 }, 0.61)
    .to(".companion", { yPercent: 50, scale: 0.58, duration: 0.28 }, 0.64)
    .to(".silk", { rotation: -370, yPercent: 80, duration: 0.32 }, 0.68)
}
