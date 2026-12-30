import { gsap } from "gsap"

export function enterStudio() {
  if (window.scrollY > 0 || window.location.hash) return
  gsap
    .timeline({ defaults: { ease: "power3.out", duration: 0.92 } })
    .from(".hero-copy h1 > *", { clipPath: "inset(-20% 105% -30% -20%)", stagger: 0.11 }, 0)
    .from(
      ".closeup img",
      { yPercent: 8, rotation: 3, transformOrigin: "25% bottom", duration: 1.25 },
      0
    )
    .from(
      ".hero-role,.hero-intro,.hero-actions,.hero-stats > div",
      { y: 18, opacity: 0, stagger: 0.055 },
      0.12
    )
    .from(
      ".rays path",
      {
        scale: 0,
        stagger: 0.08,
        transformOrigin: "right bottom",
        ease: "back.out(2)",
        duration: 0.48,
      },
      0.62
    )
}

export function scrollStudio() {
  // A single transparent cel moves from the rule to the floor. Measure the
  // untransformed layout so reverse scrubs and refreshes share the same endpoints.
  const portrait = document.querySelector<HTMLElement>(".closeup")
  const stage = document.querySelector<HTMLElement>(".stage")
  if (!portrait || !stage) return
  const mobile = () => stage.clientWidth <= 760
  const destinationWidth = () =>
    mobile()
      ? stage.clientWidth * 1.86
      : Math.min(stage.clientWidth * 1.12, stage.clientHeight * 1.64)
  const bottom = () => stage.clientHeight - portrait.offsetTop - portrait.offsetHeight
  const film = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: "#hero",
      start: () => "top top-=" + String(Math.max(0, stage.offsetHeight - window.innerHeight)),
      onRefreshInit: () =>
        stage.style.setProperty("--stage-height", String(stage.offsetHeight) + "px"),
      end: "bottom bottom",
      scrub: 0.32,
      invalidateOnRefresh: true,
    },
  })
  film
    .to(".hero-copy h1 span", { xPercent: -125, rotation: -8, duration: 0.32 }, 0)
    .to(".hero-copy h1 em", { xPercent: 48, rotation: -6, duration: 0.35 }, 0)
    .to(".hero-copy", { yPercent: -35, autoAlpha: 0, duration: 0.3 }, 0)
    .to(".hero-stats", { yPercent: 55, autoAlpha: 0, duration: 0.22 }, 0)
    .to(
      ".closeup",
      {
        x: () => -0.045 * stage.clientWidth,
        y: () => 0.045 * stage.clientHeight,
        scale: 1.08,
        duration: 0.26,
        ease: "power1.inOut",
      },
      0
    )
    .to(
      ".closeup",
      {
        x: () => stage.clientWidth * (mobile() ? 0.02 : 0.136) - portrait.offsetLeft,
        y: () => bottom() - stage.clientHeight * (mobile() ? 0.16 : 0.075),
        scale: () => destinationWidth() / portrait.offsetWidth,
        duration: 0.74,
        ease: "power2.inOut",
      },
      0.26
    )
    .to(
      ".closeup img",
      { filter: "drop-shadow(0px 9px 5px rgba(77,36,11,0.3))", duration: 0.32 },
      0.22
    )
    .to(".rays", { scale: 1.65, autoAlpha: 0, duration: 0.16 }, 0)
  revealRoom(film)
  return () => {
    stage.style.removeProperty("--stage-height")
  }
}

function revealRoom(film: gsap.core.Timeline) {
  film
    .to(
      ".panorama",
      { clipPath: "polygon(0 61%,100% 11%,100% 100%,0 100%)", duration: 0.29, ease: "power1.in" },
      0.06
    )
    .to(
      ".panorama",
      { clipPath: "polygon(0 0%,100% 0%,100% 100%,0 100%)", duration: 0.24, ease: "power1.out" },
      0.35
    )
    .fromTo(
      ".room",
      { scale: 1.35, xPercent: 5 },
      { scale: 1, xPercent: 0, duration: 0.85, ease: "power1.out" },
      0.15
    )
    .fromTo(
      ".vine.near",
      { autoAlpha: 0, rotation: 36, xPercent: -60 },
      { autoAlpha: 1, rotation: -5, xPercent: 0, duration: 0.55, ease: "power2.out" },
      0.45
    )
    .fromTo(
      ".vine.far",
      { autoAlpha: 0, rotation: -50, xPercent: 70 },
      { autoAlpha: 1, rotation: 12, xPercent: 0, duration: 0.58, ease: "power1.out" },
      0.42
    )
    .fromTo(".hero-scroll", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18 }, 0.68)

  // Keep the background moving after the sticky stage releases into the work.
  gsap.fromTo(
    ".hero-scroll",
    { autoAlpha: 1 },
    {
      immediateRender: false,
      autoAlpha: 0,
      scrollTrigger: { trigger: "#hero", start: "bottom bottom", end: "bottom 85%", scrub: true },
    }
  )
  gsap.to(".room", {
    yPercent: 26,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "bottom bottom",
      end: "bottom top",
      scrub: true,
    },
  })
}
