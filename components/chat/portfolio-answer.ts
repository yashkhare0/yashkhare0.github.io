import type { Translations } from "@/messages"
import { siteConfig } from "@/config/content"

function asksAboutPronouns(text: string) {
  const subject =
    /\b(litchu|are you|you are|your|bist du|du bist|dein(?:e|en)?|es-tu|tu es|tes|ton)\b/.test(text)
  const topic =
    /\b(pronouns?|gender|girl|boy|female|male|pronomen|geschlecht|hündin|mädchen|junge|pronoms?|fille|garçon|chienne|femelle|mâle)\b/.test(
      text
    )
  return subject && topic
}

function introduceLitchu(text: string, chat: Translations["chat"]) {
  if (asksAboutPronouns(text)) return chat.pronouns
  if (
    /who (are you|is litchu)|wer (bist du|ist litchu)|qui (es-tu|est litchu)|^(hi|hello|hey|bonjour|salut|hallo)?[ ,]*litchu[!?.]*$|^(hi|hello|bonjour|hallo)[!.]*$/.test(
      text
    )
  )
    return chat.identity
  return null
}

export function portfolioAnswer(question: string, t: Translations) {
  const { chat } = t
  const text = question.trim().toLowerCase()
  const introduction = introduceLitchu(text, chat)
  if (introduction) return introduction
  if (/contact|email|mail|reach|kontakt|hire|joindre/.test(text))
    return chat.contact + " " + siteConfig.email
  if (/employer|works? for|arbeitgeber|employeur|entreprise actuelle/.test(text))
    return chat.unknown

  if (question === chat.prompts[0]) return chat.now
  const project = t.projects.items.find((p) =>
    text.includes(p.title.toLowerCase().split(/[. -]/)[0])
  )
  if (project) return project.title + " — " + project.description
  if (question === chat.prompts[1]) return chat.pick
  if (question === chat.prompts[2] || /tech|stack|skill|compétence|outils|python/.test(text))
    return [chat.tech, ...t.about.highlights.slice(0, 2).map((h) => h.description)].join("\n")
  if (/project|projet|projekt|built|build/.test(text))
    return t.projects.items
      .slice(0, 2)
      .map((p) => p.title + " — " + p.description)
      .join("\n\n")
  if (/school|stud|education|univers|école|formation/.test(text))
    return t.about.education.map((e) => e.degree + " — " + e.institution).join("\n")
  return experienceAnswer(text, t)
}

function experienceAnswer(text: string, t: Translations) {
  const { chat } = t
  const job = t.experience.items.find((item) => {
    const company = item.company.trim().toLowerCase().split(" ")[0]
    return Boolean(company) && text.includes(company)
  })
  if (job) return [job.company, job.role, job.location, ...job.highlights].join("\n")
  if (
    /work|based|paris|job|where|travail|fait|arbeit|macht|experience|who is yash|wer ist yash|qui est yash/.test(
      text
    )
  )
    return chat.now
  return chat.unknown
}
