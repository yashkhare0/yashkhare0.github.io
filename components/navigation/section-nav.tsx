"use client"

import { useEffect, useRef, useState } from "react"
import { LanguageSwitcher } from "@/components/ui/language-switcher"
import { useTranslation } from "@/lib/i18n"
import { Menu, X } from "lucide-react"

export function SectionNav() {
  const { nav } = useTranslation()
  const [active, setActive] = useState("hero")
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const links = {
    hero: nav.home,
    about: nav.about,
    experience: nav.work,
    education: nav.education,
    skills: nav.skills,
    projects: nav.projects,
    blog: nav.blog,
    testimonials: nav.praise,
    contact: nav.contact,
  }

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".portfolio > section")
    )
    const update = () => {
      const bottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      const section = sections
        .filter(
          (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.32
        )
        .pop()
      setActive(bottom ? "contact" : section?.id || "hero")
      const travel = document.documentElement.scrollHeight - window.innerHeight
      header.current?.style.setProperty(
        "--read",
        String(
          travel > 0 ? Math.min(1, Math.max(0, window.scrollY / travel)) : 0
        )
      )
      header.current?.classList.toggle("scrolled", window.scrollY > 24)
    }
    const shortcuts = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false)
        menu.current?.focus()
        return
      }
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        !(event.target instanceof HTMLElement) ||
        event.target.isContentEditable ||
        event.target.closest("input,textarea,select,[role=dialog]")
      )
        return
      const index = sections.findIndex((el) => el.id === active)
      const next =
        event.key === "ArrowRight"
          ? index + 1
          : event.key === "ArrowLeft"
          ? index - 1
          : /^[1-9]$/.test(event.key)
          ? Number(event.key) - 1
          : -1
      if (sections[next]) {
        event.preventDefault()
        window.location.hash = sections[next].id
        setOpen(false)
      }
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    window.addEventListener("keydown", shortcuts)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      window.removeEventListener("keydown", shortcuts)
    }
  }, [active, open])

  return (
    <header
      ref={header}
      className={open ? "site-nav expanded" : "site-nav"}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <a
        href="#hero"
        className="monogram"
        aria-label="Yash Khare"
        onClick={() => setOpen(false)}
      >
        YK<span>.</span>
      </a>
      <span aria-hidden="true" className="chapter-count">
        0{Object.keys(links).indexOf(active) + 1} <span>/ 09</span>
      </span>
      <button
        type="button"
        className="nav-toggle"
        ref={menu}
        aria-expanded={open}
        aria-controls="sections"
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav id="sections" aria-label={nav.explore}>
        {Object.entries(links).map(([id, name]) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {name}
          </a>
        ))}
      </nav>
      <LanguageSwitcher className="nav-language" section={active} />
    </header>
  )
}
