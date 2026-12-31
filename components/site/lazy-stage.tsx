"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Defers mounting heavy offscreen stage demos until they approach the viewport. */
export function LazyStage({
  eager = false,
  flush = false,
  compact = false,
  children,
}: {
  eager?: boolean;
  flush?: boolean;
  compact?: boolean;
  children: ReactNode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (visible) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  if (visible) return <>{children}</>;

  return (
    <div
      ref={hostRef}
      aria-busy="true"
      className={`relative isolate grid w-full place-items-center overflow-hidden rounded-xl border border-black/[0.05] bg-stage dark:border-white/[0.06] ${
        compact ? "h-full min-h-0 p-4" : "min-h-[300px] p-5 sm:min-h-[400px] sm:p-10"
      } ${flush ? "" : "border-line"}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs text-muted-foreground">
        <span className="size-1.5 animate-pulse rounded-full bg-brand-gradient shadow-[0_0_8px_rgba(37,99,235,0.45)]" />
        Loading preview...
      </span>
    </div>
  );
}
