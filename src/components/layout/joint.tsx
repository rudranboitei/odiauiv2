import { cn } from "@/lib/utils";

/** A small "+" crosshair that sits where a divider meets the rail border. */
export function Joint({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 13 13"
      className={cn("pointer-events-none absolute z-10 hidden size-[13px] text-foreground/70 sm:block", className)}
    >
      <path d="M6.5 0v13M0 6.5h13" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  );
}
