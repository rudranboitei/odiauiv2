"use client"

import * as React from "react"
import { Avatar } from "@base-ui/react/avatar"
import { cn } from "@/lib/utils"

type Side = "start" | "end"
type Position = "single" | "first" | "middle" | "last"
const Ctx = React.createContext<{ side: Side; position: Position }>({ side: "start", position: "single" })

/** Scroll container: gap between groups. */
export function ChatThread({ className, ...p }: React.ComponentProps<"div">) {
  return <div role="log" aria-live="polite" className={cn("flex w-full flex-col gap-5", className)} {...p} />
}

/** Base UI Avatar with initials fallback. */
export function MessageAvatar({ src, name, className }: { src?: string; name: string; className?: string }) {
  const initials = name.split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase()
  return (
    <Avatar.Root className={cn("inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-muted text-[11px] font-semibold text-muted-foreground select-none", className)}>
      <Avatar.Image src={src} alt={name} className="size-full object-cover" />
      <Avatar.Fallback>{initials}</Avatar.Fallback>
    </Avatar.Root>
  )
}

export type MessageStatusValue = "sending" | "sent" | "delivered" | "read" | "failed"

export function MessageStatus({ status, onRetry, className }: { status: MessageStatusValue; onRetry?: () => void; className?: string }) {
  const label = { sending: "Sending…", sent: "Sent", delivered: "Delivered", read: "Read", failed: "Failed to send" }[status]
  return (
    <div className={cn("mt-1 flex items-center gap-1.5 text-[11px]", status === "failed" ? "text-destructive" : "text-muted-foreground", className)}>
      {(status === "sent" || status === "delivered" || status === "read") && (
        <svg viewBox="0 0 24 24" className={cn("size-3", status === "read" && "text-sky-500")} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m4 12.5 4.5 4.5L17 7.5" />{status !== "sent" && <path d="m13 15.5 1.5 1.5L22 7.5" />}
        </svg>
      )}
      {label}
      {status === "failed" && onRetry && (
        <button type="button" onClick={onRetry} className="font-medium underline underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-ring/50">Retry</button>
      )}
    </div>
  )
}

export type MessageGroupProps = {
  side?: Side
  /** A <MessageAvatar/>. Leave out for no avatar column. */
  avatar?: React.ReactNode
  avatarAt?: "first" | "last"
  name?: string
  time?: string
  status?: MessageStatusValue
  onRetry?: () => void
  className?: string
  children: React.ReactNode
}

/** Consecutive messages from one sender. Handles avatar placement and bubble corners. */
export function MessageGroup({ side = "start", avatar, avatarAt = "last", name, time, status, onRetry, className, children }: MessageGroupProps) {
  const items = React.Children.toArray(children).filter(React.isValidElement)
  const inset = avatar ? (side === "start" ? "ml-[42px]" : "mr-[42px]") : ""
  return (
    <div className={cn("flex flex-col gap-0.5", side === "end" ? "items-end" : "items-start", className)}>
      {(name || time) && (
        <div className={cn("mb-1 flex items-baseline gap-2 text-xs text-muted-foreground", inset)}>
          {name && <span className="font-medium text-foreground">{name}</span>}
          {time && <span>{time}</span>}
        </div>
      )}
      {items.map((child, i) => {
        const position: Position = items.length === 1 ? "single" : i === 0 ? "first" : i === items.length - 1 ? "last" : "middle"
        const showAvatar = avatarAt === "last" ? i === items.length - 1 : i === 0
        return (
          <div key={i} className={cn("group/row flex w-full items-end gap-2.5", side === "end" && "flex-row-reverse")}>
            {avatar && <div className="size-8 shrink-0">{showAvatar && avatar}</div>}
            <Ctx.Provider value={{ side, position }}>{child}</Ctx.Provider>
          </div>
        )
      })}
      {status && <MessageStatus status={status} onRetry={onRetry} className={inset} />}
    </div>
  )
}

export type Reaction = { emoji: string; count?: number; active?: boolean }

export type MessageProps = {
  /** default bubble | media (image/file, no padding) | emoji (big, no bubble) | deleted */
  variant?: "default" | "media" | "emoji" | "deleted"
  reply?: { name: string; text: string }
  reactions?: Reaction[]
  onReact?: (emoji: string) => void
  edited?: boolean
  /** Shown on row hover */
  time?: string
  className?: string
  children?: React.ReactNode
}

const corners: Record<Side, Record<Position, string>> = {
  start: { single: "", first: "rounded-bl-[5px]", middle: "rounded-l-[5px]", last: "rounded-tl-[5px]" },
  end: { single: "", first: "rounded-br-[5px]", middle: "rounded-r-[5px]", last: "rounded-tr-[5px]" },
}

export function Message({ variant = "default", reply, reactions, onReact, edited, time, className, children }: MessageProps) {
  const { side, position } = React.useContext(Ctx)
  const end = side === "end"
  const bubble = {
    default: cn("px-3.5 py-2.5 text-sm leading-snug", end ? "bg-foreground text-background" : "bg-muted text-foreground"),
    media: "overflow-hidden p-0",
    emoji: "px-0 py-0 text-4xl leading-none rounded-none",
    deleted: "border border-dashed border-border px-3.5 py-2.5 text-sm italic text-muted-foreground",
  }[variant]
  const hasReactions = !!reactions?.length

  return (
    <>
      <div className={cn("relative flex max-w-[min(78%,420px)] flex-col", hasReactions && "mb-3.5", className)}>
        <div className={cn("w-fit rounded-2xl break-words", end && "self-end", bubble, variant !== "emoji" && corners[side][position])}>
          {reply && (
            <div className="mb-1.5 border-l-2 border-current/40 pl-2 text-xs opacity-70">
              <div className="font-medium">{reply.name}</div>
              <div className="line-clamp-1">{reply.text}</div>
            </div>
          )}
          {variant === "deleted" ? "This message was deleted" : children}
          {edited && <span className="ml-1.5 text-[11px] opacity-60">edited</span>}
        </div>
        {hasReactions && (
          <div className={cn("absolute -bottom-3.5 flex gap-1", end ? "left-2" : "right-2")}>
            {reactions!.map((r) => (
              <button key={r.emoji} type="button" aria-pressed={r.active} onClick={() => onReact?.(r.emoji)}
                className={cn("flex h-6 items-center gap-1 rounded-full border-[3px] border-background px-1.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                  r.active ? "bg-sky-500/25 text-foreground" : "bg-muted text-foreground")}>
                <span>{r.emoji}</span>{r.count ? <span className="text-[11px] tabular-nums">{r.count}</span> : null}
              </button>
            ))}
          </div>
        )}
      </div>
      {time && <span className="mb-2 text-[11px] whitespace-nowrap text-muted-foreground opacity-0 transition-opacity group-hover/row:opacity-100">{time}</span>}
    </>
  )
}

export function MessageImage({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return <img src={src} alt={alt} className={cn("block max-h-72 w-full max-w-72 object-cover", className)} />
}

export function MessageFile({ name, size, className }: { name: string; size?: string; className?: string }) {
  return (
    <div className={cn("flex min-w-56 items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <span className="grid size-9 place-items-center rounded-lg bg-muted text-muted-foreground">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5" /></svg>
      </span>
      <span className="min-w-0 text-sm"><span className="block truncate font-medium">{name}</span>{size && <span className="text-xs text-muted-foreground">{size}</span>}</span>
    </div>
  )
}

/** Three-dot bubble. Put it inside a MessageGroup. */
export function TypingBubble() {
  const { side, position } = React.useContext(Ctx)
  return (
    <div role="status" aria-label="Typing" className={cn("flex items-center gap-1 rounded-2xl bg-muted px-4 py-3.5", corners[side][position])}>
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-1.5 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none" style={{ animationDelay: `${i * 150}ms` }} />
      ))}
    </div>
  )
}

/** "Oliver is typing…" line. */
export function TypingIndicator({ name, className }: { name: string; className?: string }) {
  return <p role="status" className={cn("text-sm text-muted-foreground", className)}><span className="font-medium">{name}</span> is typing…</p>
}

/** Date or system line, e.g. "Today" or "Oliver joined". */
export function MessageDivider({ className, children }: React.ComponentProps<"div">) {
  return (
    <div role="separator" className={cn("flex items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border", className)}>
      {children}
    </div>
  )
}

export default Message;
