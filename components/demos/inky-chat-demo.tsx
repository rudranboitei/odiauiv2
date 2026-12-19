"use client";

import { InkyChat, type InkySuggestion } from "@/registry/odiaui/components/inky";
import { demoOnSend } from "@/lib/inky/demo-stream";

const COMPACT_SUGGESTIONS: InkySuggestion[] = [
  { title: "Explain streaming in code", description: "How tokens reach the screen" },
  { title: "Draft a payment reminder", description: "Friendly, no-pressure tone" },
];

export function InkyChatDemo({ full = false }: { full?: boolean }) {
  return (
    <div
      className={
        full
          ? "mx-auto h-[min(800px,calc(100dvh-40px))] w-full max-w-[760px]"
          : "h-[420px] w-full max-w-[640px] sm:h-[460px]"
      }
    >
      <InkyChat
        onSend={demoOnSend}
        suggestions={full ? undefined : COMPACT_SUGGESTIONS}
        footer={
          full ? (
            <>
              Demo replies are scripted. Pass your own <code>onSend</code>.
            </>
          ) : undefined
        }
      />
    </div>
  );
}
