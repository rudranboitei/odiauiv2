"use client";
import * as React from "react";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "@/lib/utils";

/** Scroll container with an overlay scrollbar that only appears while hovering or scrolling. */
const ScrollArea = React.forwardRef<HTMLDivElement, { className?: string; viewportClassName?: string; children: React.ReactNode }>(
  function ScrollArea({ className, viewportClassName, children }, viewportRef) {
    return (
      <BaseScrollArea.Root className={cn("relative h-full overflow-hidden", className)}>
        <BaseScrollArea.Viewport ref={viewportRef} className={cn("size-full overscroll-contain rounded-[inherit] outline-none", viewportClassName)}>{children}</BaseScrollArea.Viewport>
        <BaseScrollArea.Scrollbar orientation="vertical" className="absolute top-1 right-0.5 bottom-1 flex w-1.5 touch-none p-px opacity-0 transition-opacity duration-150 data-[hovering]:opacity-100 data-[scrolling]:opacity-100">
          <BaseScrollArea.Thumb className="flex-1 rounded-full bg-foreground/25 hover:bg-foreground/40" />
        </BaseScrollArea.Scrollbar>
      </BaseScrollArea.Root>
    );
  },
);
export { ScrollArea };
