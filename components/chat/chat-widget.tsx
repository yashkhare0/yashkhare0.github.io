"use client"

import { useEffect, useRef, useState } from "react"
import { siteConfig } from "@/config/content"
import type { Translations } from "@/messages"
import * as Dialog from "@radix-ui/react-dialog"
import { ArrowUp, ArrowUpRight, Mail, X } from "lucide-react"

type Message = {
  role: "user" | "assistant"
  content: string
  fallback?: boolean
}

function portfolioAnswer(question: string, t: Translations) {
  const text = question.toLowerCase()
  const project = t.projects.items.find((p) =>
    text.includes(p.title.toLowerCase().split(/[. -]/)[0])
  )
  if (project) return project.title + " — " + project.description
  if (/contact|email|mail|reach|kontakt|hire|joindre/.test(text))
    return siteConfig.email
  if (/tech|stack|skill|compétence|python/.test(text))
    return t.about.highlights
      .slice(0, 2)
      .map((h) => h.description)
      .join("\n")
  if (/project|projet|projekt|built|build/.test(text))
    return t.projects.items
      .slice(0, 2)
      .map((p) => p.title + " — " + p.description)
      .join("\n\n")
  if (/school|stud|education|univers|école|formation/.test(text))
    return t.about.education
      .map((e) => e.degree + " — " + e.institution)
      .join("\n")
  const job =
    t.experience.items.find((item) =>
      text.includes(item.company.toLowerCase().split(" ")[0])
    ) ??
    (/work|based|paris|job|where|travail|fait|arbeit|macht|experience/.test(
      text
    )
      ? t.experience.items[0]
      : null)
  return job
    ? [job.company, job.role, job.location, ...job.highlights].join("\n")
    : t.chat.unknown
}

export function ChatWidget({ t }: { t: Translations }) {
  const [history, setHistory] = useState<Message[]>([])
  const [draft, setDraft] = useState("")
  const [busy, setBusy] = useState(false)
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const chat = t.chat

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [history, busy])

  async function send(question: string) {
    if (!question.trim() || busy) return
    const next: Message[] = [
      ...history,
      { role: "user", content: question.trim() },
    ]
    setHistory(next)
    setDraft("")
    setBusy(true)
    input.current?.focus()
    try {
      const response = await fetch("/api/chat/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-7) }),
        signal: AbortSignal.timeout(22000),
      })
      if (!response.ok) throw new Error("Chat unavailable")
      const { content }: { content: unknown } = await response.json()
      if (typeof content !== "string" || !content.trim())
        throw new Error("Empty answer")
      setHistory([...next, { role: "assistant", content }])
    } catch {
      setHistory([
        ...next,
        {
          role: "assistant",
          content: portfolioAnswer(question, t),
          fallback: true,
        },
      ])
    } finally {
      setBusy(false)
    }
  }

  return (
    <Dialog.Portal>
      <Dialog.Overlay className="chat-overlay" />
      <Dialog.Content
        className="chat-panel"
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          input.current?.focus()
          if (log.current) log.current.scrollTop = log.current.scrollHeight
        }}
      >
        <div className="chat-heading">
          <Dialog.Title>{chat.title}</Dialog.Title>
          <Dialog.Close aria-label={chat.close}>
            <X size={20} />
          </Dialog.Close>
        </div>
        <Dialog.Description>{chat.disclosure}</Dialog.Description>
        <div role="log" ref={log} className="chat-log" aria-live="polite">
          {history.length === 0 && (
            <>
              <h3>{chat.intro}</h3>
              {chat.prompts.map((q) => (
                <button key={q} type="button" onClick={() => void send(q)}>
                  {q}
                  <ArrowUpRight size={16} />
                </button>
              ))}
            </>
          )}
          {history.map((m, i) => (
            <p key={i} className={m.role}>
              {m.fallback && <small>{chat.offline}</small>}
              {m.content}
            </p>
          ))}
          {busy && <p role="status">{chat.thinking}</p>}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            void send(draft)
          }}
        >
          <input
            ref={input}
            value={draft}
            maxLength={500}
            placeholder={chat.placeholder}
            aria-label={chat.placeholder}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button
            type="submit"
            disabled={!draft.trim() || busy}
            aria-label={chat.send}
          >
            <ArrowUp size={19} />
          </button>
        </form>
        <a href={"mailto:" + siteConfig.email}>
          <Mail size={14} />
          {chat.email}
        </a>
      </Dialog.Content>
    </Dialog.Portal>
  )
}
