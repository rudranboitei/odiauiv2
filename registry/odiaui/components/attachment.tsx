"use client"

import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react"
import { cn } from "@/lib/utils"

export type AttachmentStatus = "uploading" | "done" | "error"

export type AttachmentProps = Omit<HTMLMotionProps<"div">, "children"> & {
  name: string
  /** Size in bytes. */
  size?: number
  /** Thumbnail URL. A file icon is shown without it. */
  src?: string
  status?: AttachmentStatus
  /** 0 to 100, shown while uploading. */
  progress?: number
  error?: string
  onRemove?: () => void
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 ** 2) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`
}

export function Attachment({
  name,
  size,
  src,
  status = "done",
  progress,
  error = "Upload failed",
  onRemove,
  className,
  ...props
}: AttachmentProps) {
  const reduce = useReducedMotion()
  const percent = progress === undefined ? undefined : Math.min(100, Math.max(0, progress))
  const detail =
    status === "error"
      ? error
      : status === "uploading"
        ? percent === undefined ? "Uploading…" : `Uploading ${Math.round(percent)}%`
        : size === undefined ? "" : formatSize(size)

  return (
    <motion.div
      data-status={status}
      initial={reduce ? false : { opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.18 }}
      className={cn(
        "relative flex w-56 max-w-full items-center gap-2.5 overflow-hidden rounded-xl border bg-card p-2 text-left text-card-foreground",
        status === "error" ? "border-destructive" : "border-border",
        className,
      )}
      {...props}
    >
      <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted text-muted-foreground">
        {src ? (
          <img src={src} alt="" className="size-full object-cover" />
        ) : (
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
            <path d="M14 3v5h5" />
          </svg>
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-medium" title={name}>{name}</span>
        <span className={cn("block truncate text-[11px]", status === "error" ? "text-destructive" : "text-muted-foreground")}>
          {detail}
        </span>
      </span>
      {onRemove && (
        <button
          type="button"
          aria-label={`Remove ${name}`}
          onClick={onRemove}
          className="grid size-6 shrink-0 place-items-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      )}
      {status === "uploading" && (
        <span
          role="progressbar"
          aria-label={`Uploading ${name}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="absolute inset-x-0 bottom-0 h-0.5 bg-muted"
        >
          <motion.span
            className="block h-full origin-left bg-foreground"
            initial={false}
            animate={
              percent !== undefined
                ? { scaleX: percent / 100, opacity: 1 }
                : reduce ? { scaleX: 1, opacity: 0.4 } : { scaleX: 1, opacity: [0.2, 1, 0.2] }
            }
            transition={percent === undefined && !reduce ? { duration: 1.2, repeat: Infinity } : { duration: 0.2 }}
          />
        </span>
      )}
    </motion.div>
  )
}

export default Attachment;
