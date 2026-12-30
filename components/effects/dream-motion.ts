import { gsap } from "gsap"

type Film = gsap.core.Timeline

export function dream(film: Film) {
  fallAsleep(film)
  openSky(film)
  fly(film)
  flyBy(film)
}

function fallAsleep(film: Film) {
  const close = {
    ".lid-left": "M317 406 Q318 384 431 384 L425 406 C400 437 340 441 324 407 Z",
    ".lid-right": "M531 382 Q640 379 650 404 L641 403 C625 441 563 432 539 404 Z",
    ".lash-left": "M324 406 C341 438 391 438 421 410",
    ".lash-right": "M543 406 C568 433 623 437 639 403",
  }
  film.fromTo(".sleepy-eyes", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, 0.87)
  for (const [selector, d] of Object.entries(close)) {
    film.to(selector, { attr: { d }, ease: "power2.inOut", duration: 0.15 }, 0.87)
  }
  film.fromTo(
    ".thoughts i",
    { scale: 0, autoAlpha: 0, y: 14 },
    { scale: 1, autoAlpha: 1, y: 0, duration: 0.11, stagger: 0.068, ease: "back.out(1.7)" },
    0.98
  )
}

function openSky(film: Film) {
  const tall = () => innerHeight > innerWidth
  const iris = () => (tall() ? "39% 29%" : "29% 24%")
  film
    .fromTo(
      ".sky",
      { clipPath: () => "circle(0% at " + iris() + ")" },
      { clipPath: () => "circle(7% at " + iris() + ")", duration: 0.1, ease: "power2.out" },
      1.14
    )
    .to(
      ".sky",
      { clipPath: () => "circle(115% at " + iris() + ")", duration: 0.34, ease: "power2.inOut" },
      1.24
    )
    .fromTo(
      ".horizon",
      { rotation: -10, scale: 1.75, xPercent: 7 },
      { rotation: 0, scale: 1.01, xPercent: 0, duration: 0.98, ease: "power2.out" },
      1.21
    )
    .fromTo(
      ".cloud.high",
      { x: "40vw", rotation: 7 },
      { x: "-26vw", rotation: -4, duration: 1.17 },
      1.23
    )
    .fromTo(".cloud.low", { x: "96vw" }, { x: "-15vw", duration: 1.03 }, 1.37)
    .fromTo(
      ".cloud.foreground",
      { x: "100vw", scale: 0.87 },
      { x: "-86vmax", scale: 1.3, duration: 0.63 },
      1.37
    )
    .fromTo(
      ".cloud.wake",
      { x: "106vw", scale: 0.68 },
      { x: "-113vmax", scale: 1.6, duration: 0.38, ease: "power1.in" },
      2.02
    )
}

function fly(film: Film) {
  // Bank toward the viewer, level off, then climb past the camera into the work.
  const tall = () => innerHeight > innerWidth
  const depth = () => Math.max(innerWidth, innerHeight)
  film
    .fromTo(
      ".glider",
      {
        xPercent: -50,
        yPercent: -50,
        x: () => (tall() ? "-14vw" : "-23vw"),
        y: () => (tall() ? "-20vh" : "-25vh"),
        z: 0,
        scale: 0.2,
        rotationY: 0,
        rotation: -5,
      },
      {
        x: "-17vw",
        y: "7vh",
        scale: 1,
        z: () => -depth() * 0.52,
        rotationY: 8,
        rotation: 2,
        duration: 0.5,
        ease: "power1.inOut",
      },
      1.24
    )
    .to(
      ".glider",
      {
        x: "-5vw",
        y: "1vh",
        z: 0,
        rotationY: 0,
        rotation: -14,
        duration: 0.36,
        ease: "power2.out",
      },
      1.74
    )
    .to(
      ".glider",
      { x: "-2vw", y: "-2vh", rotation: -10, duration: 0.3, ease: "power1.inOut" },
      2.1
    )
    .fromTo(
      ".glider .pilot",
      { yPercent: -2 },
      { yPercent: 2, yoyo: true, repeat: 3, duration: 0.2, ease: "sine.inOut" },
      1.6
    )
    .fromTo(
      ".glint",
      { scale: 0, rotation: 0 },
      { scale: 1, rotation: 85, repeat: 1, yoyo: true, duration: 0.11, ease: "sine.inOut" },
      1.92
    )
  // The sticky scene is now travelling up the page. A separate parent keeps the
  // exit motion independent of the scrubbed entrance, including on reversal.
  gsap.to(".air", {
    xPercent: 110,
    yPercent: 10,
    rotation: 14,
    scale: 2.7,
    ease: "power2.in",
    scrollTrigger: { trigger: "#hero", start: "bottom bottom", end: "bottom 36%", scrub: 0.16 },
  })
}

// Wings fold around a shared spine. Crossing the focal plane separates the
// passing gliders from the smaller ones behind Litchu.
function flyBy(film: Film) {
  const depth = () => Math.max(innerWidth, innerHeight)
  const formation = [
    { time: 1.41, altitude: -12, roll: 42, near: false },
    { time: 1.52, altitude: 2, roll: -30, near: false },
    { time: 1.69, altitude: 24, roll: 28, near: true },
    { time: 2.02, altitude: -19, roll: 56, near: true },
  ]
  formation.forEach(({ time, altitude, roll, near }, i) => {
    const plane = ".paper:nth-of-type(" + String(i + 1) + ")"
    film.fromTo(
      plane,
      {
        x: "-120vw",
        y: String(altitude + 18) + "vh",
        z: () => -0.8 * depth(),
        rotation: -23,
        rotationX: roll,
        rotationY: -20,
      },
      {
        x: "86vw",
        y: String(altitude - 6) + "vh",
        z: () => depth() * (near ? 0.57 : -0.36),
        rotation: 6,
        rotationX: -roll * 1.4,
        rotationY: -32,
        duration: near ? 0.36 : 0.51,
        ease: "none",
      },
      time
    )
  })
}
