"use client"

import { Trigger } from "@radix-ui/react-dialog"
import { MessageCircle } from "lucide-react"

export function ChatButton({ label }: { label: string }) {
  return (
    <Trigger className="chat-launch" aria-label={label}>
      <MessageCircle size={19} strokeWidth={1.7} />
      <span>{label}</span>
    </Trigger>
  )
}
