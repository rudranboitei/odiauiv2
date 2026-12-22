"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Attachment, type AttachmentStatus } from "@/components/ui/attachment"
import { cn } from "@/lib/utils"

export type PromptAttachment = {
  id: string
  name: string
  size?: number
  src?: string
  status?: AttachmentStatus
  progress?: number
}

export type PromptInputProps = Omit<React.ComponentProps<"form">, "onSubmit" | "children" | "defaultValue"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onSend?: (text: string) => void
  /** Turns the send button into a stop button. */
  streaming?: boolean
  onStop?: () => void
  attachments?: PromptAttachment[]
  onRemoveAttachment?: (id: string) => void
  /** Pass this to show the attach button. */
  onAddFiles?: (files: File[]) => void
  accept?: string
  placeholder?: string
  disabled?: boolean
}

export function PromptInput({
  value,
  defaultValue = "",
  onValueChange,
  onSend,
  streaming = false,
  onStop,
  attachments = [],
  onRemoveAttachment,
  onAddFiles,
  accept,
  placeholder = "Ask anything…",
  disabled = false,
  className,
  ...props
}: PromptInputProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const text = value ?? inner
  const area = React.useRef<HTMLTextAreaElement>(null)
  const picker = React.useRef<HTMLInputElement>(null)
  const reduce = useReducedMotion()

  const setText = (next: string) => {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  React.useEffect(() => {
    const el = area.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`
  }, [text])

  const ready = attachments.every((file) => (file.status ?? "done") === "done")
  const canSend = !disabled && ready && (text.trim().length > 0 || attachments.length > 0)

  const send = () => {
    if (streaming || !canSend) return
    onSend?.(text.trim())
    setText("")
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
      className={cn(
        "w-full min-w-0 rounded-2xl border border-border bg-card p-2 text-card-foreground transition-colors focus-within:border-ring",
        className,
      )}
      {...props}
    >
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pb-2">
          <AnimatePresence initial={false}>
            {attachments.map(({ id, ...file }) => (
              <Attachment key={id} {...file} onRemove={onRemoveAttachment && (() => onRemoveAttachment(id))} />
            ))}
          </AnimatePresence>
        </div>
      )}

      <textarea
        ref={area}
        rows={1}
        value={text}
        disabled={disabled}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          // Enter also confirms an IME composition (needed for Odia and CJK typing). Safari reports keyCode 229.
          if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing || event.keyCode === 229) return
          event.preventDefault()
          send()
        }}
        onPaste={(event) => {
          if (!onAddFiles || event.clipboardData.files.length === 0) return
          event.preventDefault()
          onAddFiles(Array.from(event.clipboardData.files))
        }}
        className="block max-h-[200px] w-full resize-none bg-transparent px-2 py-1.5 text-base outline-none placeholder:text-muted-foreground disabled:opacity-50 sm:text-[15px]"
      />

      <div className="flex items-center pt-1">
        {onAddFiles && (
          <>
            <input
              ref={picker}
              type="file"
              multiple
              hidden
              accept={accept}
              onChange={(event) => {
                onAddFiles(Array.from(event.target.files ?? []))
                event.target.value = ""
              }}
            />
            <button
              type="button"
              aria-label="Attach files"
              disabled={disabled}
              onClick={() => picker.current?.click()}
              className="grid size-8 place-items-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden>
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </>
        )}

        <button
          type="button"
          aria-label={streaming ? "Stop generating" : "Send message"}
          disabled={streaming ? !onStop : !canSend}
          onClick={streaming ? onStop : send}
          className="ml-auto grid size-8 place-items-center rounded-full bg-foreground text-background outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-30"
        >
          <motion.span
            key={streaming ? "stop" : "send"}
            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.15 }}
          >
            {streaming ? (
              <span className="block size-2.5 rounded-[2px] bg-current" />
            ) : (
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            )}
          </motion.span>
        </button>
      </div>
    </form>
  )
}

export default PromptInput;
