"use client"

import { Trigger } from "@radix-ui/react-dialog"
import { MessageCircle } from "lucide-react"

export function ChatButton({ label }: { label: string }) {
  return (
    <Trigger className="chat-launch" aria-label={label}>
      <span className="litchu-face" aria-hidden="true" />
      <MessageCircle size={17} strokeWidth={2} aria-hidden="true" />
      <span className="chat-hint" aria-hidden="true">
        {label}
      </span>
    </Trigger>
  )
}
