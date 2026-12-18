"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

// Sweep a twisting, flattened tube around a three-lobed curve. Drawing once
// per resize leaves only composited transforms on the scroll / pointer path.
function draw(canvas: HTMLCanvasElement, light: boolean) {
  const size = Math.min(
    2000,
    Math.round(canvas.clientWidth * Math.max(2, window.devicePixelRatio))
  )
  const ctx = canvas.getContext("2d")
  if (!ctx || !size) return
  canvas.width = canvas.height = size
  ctx.scale(size / 1000, size / 1000)
  ctx.translate(500, 500)
  ctx.rotate(-0.45)
  ctx.globalCompositeOperation = light ? "source-over" : "lighter"
  let seed = 41
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const tau = 2 * Math.PI
  const gold = light ? "#895009" : "#f9ad47"
  const pearl = light ? "#814608" : "#ffdf9a"
  ctx.fillStyle = gold
  for (let i = 0; i < 3000; i++) {
    const t = random() * tau,
      radius = 150 + random() * 350
    const width = random() ** 3 * 1.8 + 0.4
    ctx.globalAlpha = random() * (1 - radius / 550)
    ctx.fillRect(Math.cos(t) * radius, Math.sin(t) * radius, width, width)
  }

  for (let strand = 0; strand < 300; strand++) {
    const a = (tau * strand) / 300
    const scatter = strand % 6 === 0
    const width = (scatter ? 1 + random() * 0.45 : 1) * 112
    const u = Math.cos(a) * width,
      v = Math.sin(a) * width * 0.52
    ctx.beginPath()
    ctx.fillStyle = ctx.strokeStyle = strand % 5 === 0 ? pearl : gold
    for (let i = 0; i <= 560; i++) {
      const t = (tau * i) / 560
      const twist = t * 2 + 0.48 * Math.sin(t * 3) + 0.4
      const radius =
        259 + 47 * Math.cos(3 * t) + u * Math.cos(twist) - v * Math.sin(twist)
      const z =
        135 * Math.sin(3 * t) + u * Math.sin(twist) + v * Math.cos(twist)
      const perspective = 1100 / (1100 - z)
      const x = radius * Math.cos(t) * perspective
      const y = (radius * Math.sin(t) * 0.77 + z * 0.64) * perspective
      ctx.lineTo(x, y)
      if (random() < (scatter ? 0.28 : 0.095)) {
        const d = scatter ? random() ** 3 * 95 : 3
        const dot = 0.5 + random() ** 3 * (scatter ? 2 : 1.4)
        ctx.globalAlpha = (0.25 + random() * 0.7) * (light ? 0.75 : 1)
        ctx.fillRect(
          x + d * (random() - 0.5),
          y + d * (random() - 0.5),
          dot,
          dot
        )
      }
    }
    ctx.lineWidth = strand % 17 === 0 ? 1.1 : 0.55
    ctx.globalAlpha = scatter ? 0.085 : 0.1 + random() * 0.36
    ctx.stroke()
  }
}

export function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const surface = canvas.current
    if (!surface) return
    const paint = () =>
      draw(surface, document.documentElement.classList.contains("light"))
    const resize = new ResizeObserver(paint)
    resize.observe(surface)
    const theme = new MutationObserver(paint)
    theme.observe(document.documentElement, { attributeFilter: ["class"] })
    const media = gsap.matchMedia()
    media.add(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const move = (event: PointerEvent) => {
          if (window.scrollY > window.innerHeight) return
          const x = event.clientX / window.innerWidth - 0.5
          const y = event.clientY / window.innerHeight - 0.5
          gsap.to(surface, {
            x: x * 42,
            y: y * 42,
            rotationY: x * 26,
            rotationX: -y * 26,
            transformPerspective: 1000,
            ease: "power3.out",
            duration: 1,
            overwrite: true,
          })
        }
        window.addEventListener("pointermove", move)
        return () => {
          window.removeEventListener("pointermove", move)
          gsap.killTweensOf(surface)
          surface.style.transform = ""
        }
      }
    )
    return () => {
      resize.disconnect()
      theme.disconnect()
      media.revert()
    }
  }, [])

  return (
    <div className="hero-art" aria-hidden="true">
      <div className="orbit" />
      <div className="orbit tilted" />
      <canvas ref={canvas} />
    </div>
  )
}
