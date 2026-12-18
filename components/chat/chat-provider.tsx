"use client"

import { usePathname } from "next/navigation"
import { messages } from "@/messages"
import * as Dialog from "@radix-ui/react-dialog"

import { ChatButton } from "./chat-button"
import { ChatWidget } from "./chat-widget"

export function ChatProvider() {
  const locale = usePathname().split("/")[1]
  const t = messages[locale] ?? messages.en
  return (
    <Dialog.Root key={locale}>
      <ChatButton label={t.chat.title} />
      <ChatWidget t={t} />
    </Dialog.Root>
  )
}
