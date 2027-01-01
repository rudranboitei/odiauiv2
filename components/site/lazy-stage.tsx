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
    // Card previews unmount when far off screen, so their animations stop using the CPU.
    if (visible && !compact) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const near = entries.some((entry) => entry.isIntersecting);
        if (compact) setVisible(near);
        else if (near) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [compact]);

  if (compact) {
    return (
      <div ref={hostRef} className="grid h-full w-full grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center">
        {visible ? children : null}
      </div>
    );
  }

  if (visible) return <>{children}</>;

  return (
    <div
      ref={hostRef}
      aria-busy="true"
      className={`relative isolate grid w-full place-items-center overflow-hidden rounded-2xl bg-stage ${
        compact ? "h-full min-h-0 p-4" : "min-h-[300px] p-5 sm:min-h-[400px] sm:p-10"
      } ${flush ? "" : ""}`}
    >
      <span className="pill-tag px-3.5 py-1.5 text-xs text-muted-foreground">
        <span className="size-1.5 animate-pulse rounded-full bg-accent" />
        Loading preview...
      </span>
    </div>
  );
}
