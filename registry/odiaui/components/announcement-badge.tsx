import * as React from "react"
import { cn } from "@/lib/utils"

const Arrow = ({ kind }: { kind: "chevron" | "arrow" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"
    strokeLinejoin="round" aria-hidden className="size-3.5 text-muted-foreground">
    {kind === "chevron" ? <path d="m9 6 6 6-6 6" /> : <path d="M7 17 17 7M8 7h9v9" />}
  </svg>
)

export type AnnouncementBadgeProps = React.ComponentProps<"a"> & {
  /** Content before the text: AnnouncementIcon, AnnouncementTag, a dot, stars… */
  leading?: React.ReactNode
  /** Chevron, arrow, a short label ("Changelog"), or nothing */
  trailing?: "chevron" | "arrow" | "none" | React.ReactNode
  muted?: boolean
}

export function AnnouncementBadge({
  leading, trailing = "chevron", muted, className, children, href, ...props
}: AnnouncementBadgeProps) {
  const Comp = href ? "a" : "span"
  return (
    <Comp
      href={href}
      className={cn(
        "inline-flex h-9 items-center gap-2.5 rounded-full border border-border bg-background py-1 pr-3 pl-1.5 text-sm",
        muted ? "text-muted-foreground" : "text-foreground",
        href && "transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50 outline-none",
        className
      )}
      {...(props as object)}
    >
      {leading}
      <span className="whitespace-nowrap">{children}</span>
      {trailing === "chevron" || trailing === "arrow" ? <Arrow kind={trailing === "arrow" ? "arrow" : "chevron"} />
        : trailing === "none" ? null
        : <span className="text-muted-foreground">{trailing}</span>}
    </Comp>
  )
}

/** Round coloured icon holder, e.g. the red gift or green shield */
export function AnnouncementIcon({ className, style, ...p }: React.ComponentProps<"span">) {
  return <span className={cn("grid size-6 place-items-center rounded-full text-white [&_svg]:size-3.5", className)} style={style} {...p} />
}

/** Small inner chip: "v3.0", "-40%", "LIVE", "We're hiring" */
export function AnnouncementTag({ className, ...p }: React.ComponentProps<"span">) {
  return <span className={cn("rounded-full bg-foreground px-2 py-0.5 text-xs font-semibold text-background", className)} {...p} />
}

export function AnnouncementDot({ className, ...p }: React.ComponentProps<"span">) {
  return <span className={cn("ml-1.5 size-2 rounded-full bg-emerald-500", className)} {...p} />
}
