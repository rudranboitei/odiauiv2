"use client"

import * as React from "react"
import { Bubble } from "@/components/ui/bubble"
import { ChatMessage, ChatMessageContent } from "@/components/ui/chat-message"
import { Markdown } from "@/components/ui/markdown"
import { Marker } from "@/components/ui/marker"
import { MessageScroller, MessageScrollerItem } from "@/components/ui/message-scroller"
import { PromptInput } from "@/components/ui/prompt-input"
import { Reasoning } from "@/components/ui/reasoning"
import { Suggestions } from "@/components/ui/suggestion"
import { Tool, type ToolProps } from "@/components/ui/tool"
import { cn } from "@/lib/utils"

export type ChatTurn = {
  id: string
  role: "user" | "assistant"
  content: string
  reasoning?: string
  thinkingSeconds?: number
  tools?: (Pick<ToolProps, "name" | "status" | "input" | "output"> & { id: string })[]
}

export type ChatProps = Omit<React.ComponentProps<"div">, "children"> & {
  messages: ChatTurn[]
  onSend: (text: string) => void
  /** True while the last assistant turn is being written. */
  streaming?: boolean
  onStop?: () => void
  suggestions?: string[]
  emptyText?: string
}

export function Chat({
  messages,
  onSend,
  streaming = false,
  onStop,
  suggestions,
  emptyText = "Ask anything to start.",
  className,
  ...props
}: ChatProps) {
  return (
    <div className={cn("flex h-[520px] w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-background text-foreground", className)} {...props}>
      <MessageScroller className="flex-1">
        {messages.length === 0 && (
          <MessageScrollerItem>
            <Marker className="justify-center py-6">{emptyText}</Marker>
          </MessageScrollerItem>
        )}
        {messages.map((turn, index) => {
          const user = turn.role === "user"
          const live = streaming && index === messages.length - 1 && !user
          return (
            <MessageScrollerItem key={turn.id} anchor={user}>
              <ChatMessage side={user ? "end" : "start"}>
                <ChatMessageContent className="gap-2">
                  {turn.reasoning && (
                    <Reasoning streaming={live && !turn.content} duration={turn.thinkingSeconds}>
                      {turn.reasoning}
                    </Reasoning>
                  )}
                  {turn.tools?.map(({ id, ...tool }) => <Tool key={id} {...tool} />)}
                  {turn.content && (
                    <Bubble variant={user ? "solid" : "ghost"} className={user ? "whitespace-pre-wrap" : "w-full"}>
                      {user ? turn.content : <Markdown content={turn.content} />}
                    </Bubble>
                  )}
                  {live && !turn.content && !turn.reasoning && <Marker loading>Working…</Marker>}
                </ChatMessageContent>
              </ChatMessage>
            </MessageScrollerItem>
          )
        })}
      </MessageScroller>
      <div className="space-y-2 p-3 pt-0">
        {messages.length === 0 && suggestions && <Suggestions items={suggestions} onSelect={onSend} />}
        <PromptInput onSend={onSend} streaming={streaming} onStop={onStop} />
      </div>
    </div>
  )
}
