"use client"

import * as React from "react"
import { BubbleGroup, type BubbleSide } from "@/components/ui/bubble"
import { cn } from "@/lib/utils"

const SideContext = React.createContext<BubbleSide>("start")

export type ChatMessageProps = React.ComponentProps<"div"> & { side?: BubbleSide }

export function ChatMessage({ side = "start", className, ...props }: ChatMessageProps) {
  return (
    <SideContext.Provider value={side}>
      <div
        data-slot="chat-message"
        data-side={side}
        className={cn("group/message flex w-full items-start gap-2.5", side === "end" && "flex-row-reverse", className)}
        {...props}
      />
    </SideContext.Provider>
  )
}

export type ChatMessageAvatarProps = Omit<React.ComponentProps<"span">, "children"> & {
  name: string
  src?: string
}

/** Shows initials, with the image laid over them once it loads. */
export function ChatMessageAvatar({ name, src, className, ...props }: ChatMessageAvatarProps) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join("").toUpperCase()

  return (
    <span
      role="img"
      aria-label={name}
      className={cn(
        "relative grid size-8 shrink-0 select-none place-items-center overflow-hidden rounded-full bg-muted text-[11px] font-semibold text-muted-foreground",
        className,
      )}
      {...props}
    >
      {initials}
      {src && <img src={src} alt="" className="absolute inset-0 size-full object-cover" />}
    </span>
  )
}

export function ChatMessageContent({ className, ...props }: React.ComponentProps<"div">) {
  const side = React.useContext(SideContext)
  return <BubbleGroup side={side} className={cn("flex-1 gap-1", className)} {...props} />
}

export type ChatMessageHeaderProps = React.ComponentProps<"div"> & {
  name?: string
  time?: string
}

export function ChatMessageHeader({ name, time, className, children, ...props }: ChatMessageHeaderProps) {
  return (
    <div className={cn("flex items-baseline gap-2 text-xs text-muted-foreground", className)} {...props}>
      {name && <span className="font-medium text-foreground">{name}</span>}
      {time && <span>{time}</span>}
      {children}
    </div>
  )
}

/** Hidden until hover or keyboard focus on devices that can hover, always visible on touch. */
export function ChatMessageActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex items-center gap-0.5 transition-opacity duration-150 motion-reduce:transition-none [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/message:opacity-100 [@media(hover:hover)]:group-focus-within/message:opacity-100",
        className,
      )}
      {...props}
    />
  )
}

export type ChatMessageActionProps = React.ComponentProps<"button"> & { label: string }

export function ChatMessageAction({ label, className, ...props }: ChatMessageActionProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "grid size-7 place-items-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-3.5",
        className,
      )}
      {...props}
    />
  )
}

export default ChatMessage;
