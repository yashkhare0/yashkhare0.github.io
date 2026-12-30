"use client"

import { useEffect, useRef, useState } from "react"
import { portfolioAnswer } from "./portfolio-answer"
import { projects, siteConfig } from "@/config/content"
import type { Translations } from "@/messages"
import * as Dialog from "@radix-ui/react-dialog"
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Layers,
  Code2,
  Mail,
  PawPrint,
  RotateCcw,
  Send,
  X,
} from "lucide-react"

type Message = {
  role: "user" | "assistant"
  content: string
  fallback?: boolean
}

const promptIcons = [BriefcaseBusiness, Layers, Code2]
const featured = projects.filter((project) => project.image && project.liveUrl)

function ChatTurn({ message, chat }: { message: Message; chat: Translations["chat"] }) {
  if (message.role === "user") return <p className="user">{message.content}</p>
  const answer = message.content.toLowerCase()
  return (
    <div className="assistant">
      <PawPrint size={17} className="reply-paw" aria-hidden="true" />
      <div>
        {message.fallback && <small>{chat.offline}</small>}
        <p>{message.content}</p>
        {featured
          .filter((p) => answer.includes(p.title.toLowerCase()))
          .map((p) => (
            <a key={p.id} href={p.liveUrl} target="_blank" rel="noopener noreferrer">
              {p.title} <ArrowUpRight size={15} />
            </a>
          ))}
      </div>
    </div>
  )
}

function readAnswer(data: unknown) {
  if (
    !data ||
    typeof data !== "object" ||
    !("content" in data) ||
    typeof data.content !== "string" ||
    !data.content.trim()
  )
    throw new Error("Empty answer")
  return data.content.trim()
}

export function ChatWidget({ t }: { t: Translations }) {
  const [history, setHistory] = useState<Message[]>([])
  const [draft, setDraft] = useState("")
  const [busy, setBusy] = useState(false)
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const chat = t.chat
  const started = history.length > 0

  useEffect(() => {
    if (log.current) log.current.scrollTop = started ? log.current.scrollHeight : 0
  }, [history, busy, started])

  async function send(question: string) {
    if (!question.trim() || busy) return
    const next: Message[] = [...history, { role: "user", content: question.trim() }]
    setHistory(next)
    setDraft("")
    setBusy(true)
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus()
    try {
      const response = await fetch("/api/chat/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-7) }),
        signal: AbortSignal.timeout(22000),
      })
      if (!response.ok) throw new Error("Chat unavailable")
      const content = readAnswer(await response.json())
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
        data-started={started}
        data-busy={busy}
        onOpenAutoFocus={(event) => {
          if (window.matchMedia("(pointer: fine)").matches) {
            event.preventDefault()
            input.current?.focus()
          }
          if (log.current && started) log.current.scrollTop = log.current.scrollHeight
        }}
      >
        <div className="chat-heading">
          <div className="chat-panorama" aria-hidden="true" />
          <span className="litchu-face" aria-hidden="true" />
          <Dialog.Title>
            {started ? (
              chat.title
            ) : (
              <>
                {chat.hello} <em>Litchu</em>
              </>
            )}
          </Dialog.Title>
          {started && (
            <button
              className="chat-reset"
              type="button"
              disabled={busy}
              onClick={() => {
                setHistory([])
                setDraft("")
                input.current?.focus()
              }}
              aria-label={chat.reset}
              title={chat.reset}
            >
              <RotateCcw size={17} />
            </button>
          )}
          <Dialog.Close className="chat-close" aria-label={chat.close}>
            <X size={20} />
          </Dialog.Close>
        </div>
        <div className="chat-scroll" ref={log} data-lenis-prevent="">
          {!started && (
            <div className="chat-welcome">
              <p>{chat.intro}</p>
              {chat.prompts.map((question, index) => {
                const Icon = promptIcons.at(index) ?? PawPrint
                return (
                  <button key={question} type="button" onClick={() => void send(question)}>
                    <Icon size={18} aria-hidden="true" />
                    {question}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          )}
          <div role="log" className="chat-log" aria-live="polite">
            {history.map((m, i) => (
              <ChatTurn key={i} message={m} chat={chat} />
            ))}
            {busy && (
              <p role="status">
                {chat.thinking}
                <span aria-hidden="true">
                  {[0, 1, 2].map((n) => (
                    <PawPrint key={n} size={14} />
                  ))}
                </span>
              </p>
            )}
          </div>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            void send(draft)
          }}
        >
          <input
            ref={input}
            value={draft}
            maxLength={500}
            placeholder={chat.placeholder}
            aria-label={chat.placeholder}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="submit" disabled={!draft.trim() || busy} aria-label={chat.send}>
            <Send size={19} />
          </button>
        </form>
        <div className="chat-foot">
          <Dialog.Description>{chat.disclosure}</Dialog.Description>
          <a href={"mailto:" + siteConfig.email}>
            <Mail size={15} />
            {chat.email}
          </a>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  )
}
