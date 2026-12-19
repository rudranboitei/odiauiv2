"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Defers mounting heavy offscreen stage demos until they approach the viewport. */
export function LazyStage({
  eager = false,
  children,
}: {
  eager?: boolean;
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
      className="bg-dot-grid relative isolate grid min-h-[280px] w-full place-items-center overflow-hidden rounded-lg border border-line p-5 sm:min-h-[380px] sm:p-8"
    >
      <span className="rounded border border-line bg-surface/90 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
        loading preview...
      </span>
    </div>
  );
}
