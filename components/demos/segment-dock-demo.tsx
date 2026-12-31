"use client";

import * as React from "react";
import { SegmentDock } from "@/registry/odiaui/components/segment-dock";

const sections = [
  { id: "dock-why", title: "Why motion matters" },
  { id: "dock-feedback", title: "Feedback loops" },
  { id: "dock-rhythm", title: "Rhythm and timing" },
  { id: "dock-consistency", title: "Consistency" },
  { id: "dock-restraint", title: "Restraint" },
];

export function SegmentDockDemo() {
  const scroller = React.useRef<HTMLDivElement>(null);
  return (
    <div className="relative isolate h-[340px] w-full max-w-[440px] overflow-hidden rounded-lg border border-line bg-surface sm:h-[380px] [[data-catalog-card]_&]:h-full [[data-catalog-card]_&]:max-w-full">
      <div ref={scroller} className="h-full overflow-y-auto px-5 pt-4 pb-24">
        <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Scroll to read</p>
        <h1 className="mt-1 text-base font-bold">The quiet craft of interface motion</h1>
        {sections.map((s) => (
          <section key={s.id}>
            <h2 id={s.id} className="mt-6 mb-1.5 text-[13px] font-semibold">{s.title}</h2>
            {[1, 2, 3].map((n) => (
              <p key={n} className="mb-2 text-xs leading-relaxed text-muted-foreground">
                Good motion explains what changed. It points at the thing that moved and leaves
                the reader knowing where they are.
              </p>
            ))}
          </section>
        ))}
      </div>
      <SegmentDock
        sections={sections}
        containerRef={scroller}
        showAfter={0}
        className="absolute bottom-3 z-10 w-[calc(100%-1.5rem)] max-w-[20rem]"
      />
    </div>
  );
}
