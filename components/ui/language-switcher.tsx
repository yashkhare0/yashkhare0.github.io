"use client"

import { usePathname } from "next/navigation"
import { localeNames, locales, useLocale } from "@/lib/i18n"
import { ChevronDown } from "lucide-react"

export function LanguageSwitcher({
  className,
  section,
}: {
  className?: string
  section?: string
}) {
  const current = useLocale()
  const pathname = usePathname()
  return (
    <label className={"language-control " + (className ?? "")}>
      {current.toUpperCase()} <ChevronDown size={14} />
      <select
        aria-label="Language / Sprache / Langue"
        value={current}
        onChange={(event) => {
          const path = pathname.replace(/^\/[a-z]{2}/, "/" + event.target.value)
          window.location.assign(
            path + (section && section !== "hero" ? "#" + section : "")
          )
        }}
      >
        {locales.map((lang) => (
          <option key={lang} value={lang}>
            {localeNames[lang]}
          </option>
        ))}
      </select>
    </label>
  )
}
