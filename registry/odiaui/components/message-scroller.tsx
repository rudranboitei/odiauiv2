"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

/** Space left above an anchored item, in px. */
const PEEK = 16

export type MessageScrollerProps = React.ComponentProps<"div"> & { contentClassName?: string }

/**
 * A chat scroller. A new anchor item settles near the top, the reply is followed
 * until the reader scrolls up, and prepended history does not move the view.
 */
export function MessageScroller({ className, contentClassName, children, ...props }: MessageScrollerProps) {
  const viewport = React.useRef<HTMLDivElement>(null)
  const content = React.useRef<HTMLDivElement>(null)
  const spacer = React.useRef<HTMLDivElement>(null)
  const following = React.useRef(true)
  const lastTop = React.useRef(0)
  const [away, setAway] = React.useState(false)
  const reduce = useReducedMotion()

  const toBottom = () => {
    const view = viewport.current
    if (!view) return
    following.current = true
    view.scrollTop = view.scrollHeight
    setAway(false)
  }

  React.useLayoutEffect(() => {
    const view = viewport.current
    const list = content.current
    const pad = spacer.current
    if (!view || !list || !pad) return

    const anchors = () => list.querySelectorAll<HTMLElement>(":scope > [data-scroll-anchor]")
    let anchor: HTMLElement | undefined = Array.from(anchors()).pop()
    let first = list.firstElementChild as HTMLElement | null
    let firstTop = first?.offsetTop ?? 0

    const update = () => {
      // History was prepended: keep what the reader sees in place.
      if (first && first !== list.firstElementChild && list.contains(first)) {
        view.scrollTop += first.offsetTop - firstTop
        lastTop.current = view.scrollTop
      }
      first = list.firstElementChild as HTMLElement | null
      firstTop = first?.offsetTop ?? 0

      const latest = Array.from(anchors()).pop()
      // Room below the latest anchor so it can reach the top.
      pad.style.height = latest
        ? `${Math.max(0, view.clientHeight - (list.offsetHeight - latest.offsetTop) - PEEK)}px`
        : "0px"

      if (latest && latest !== anchor) {
        following.current = true
        view.scrollTop = latest.offsetTop - PEEK
      } else if (following.current) {
        view.scrollTop = view.scrollHeight
      }
      anchor = latest
      setAway(view.scrollHeight - view.scrollTop - view.clientHeight > 32)
    }

    update()
    view.scrollTop = view.scrollHeight

    const resize = new ResizeObserver(update)
    resize.observe(list)
    resize.observe(view)
    const mutation = new MutationObserver(update)
    mutation.observe(list, { childList: true })
    return () => {
      resize.disconnect()
      mutation.disconnect()
    }
  }, [])

  return (
    <div className={cn("relative flex min-h-0 w-full flex-col", className)} {...props}>
      <div
        ref={viewport}
        role="log"
        aria-label="Messages"
        tabIndex={0}
        onScroll={(event) => {
          const view = event.currentTarget
          const distance = view.scrollHeight - view.scrollTop - view.clientHeight
          if (distance <= 32) following.current = true
          else if (view.scrollTop < lastTop.current) following.current = false
          lastTop.current = view.scrollTop
          setAway(distance > 32)
        }}
        className="min-h-0 flex-1 overflow-y-auto outline-none [overflow-anchor:none] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <div ref={content} className={cn("relative flex flex-col gap-5 p-4", contentClassName)}>
          {children}
        </div>
        <div ref={spacer} aria-hidden />
      </div>
      <AnimatePresence>
        {away && (
          <motion.button
            type="button"
            aria-label="Scroll to latest message"
            onClick={toBottom}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-3 left-1/2 -ml-4 grid size-8 place-items-center rounded-full border border-border bg-card text-card-foreground shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

export type MessageScrollerItemProps = React.ComponentProps<"div"> & {
  /** Set on the reader's own messages so each new one settles near the top. */
  anchor?: boolean
}

export function MessageScrollerItem({ anchor = false, className, ...props }: MessageScrollerItemProps) {
  return <div data-scroll-anchor={anchor || undefined} className={cn("w-full min-w-0 shrink-0", className)} {...props} />
}

export default MessageScroller;
