"use client";

import * as React from "react";
import { AIChatInput, type ChatSubmit } from "@/registry/odiaui/components/ai-chat-input";

export function AiChatInputDemo() {
  const [last, setLast] = React.useState<ChatSubmit | null>(null);

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-3 [[data-catalog-card]_&]:scale-[0.88]">
      <AIChatInput onSubmit={(data) => setLast(data)} />
      <p className="text-center text-xs text-muted-foreground">
        {last
          ? `Sent "${last.text}" with ${last.model} · ${last.effort}${last.webSearch ? " · Web search" : ""}${last.files.length ? ` · ${last.files.length} file${last.files.length > 1 ? "s" : ""}` : ""}`
          : "Enter sends, Shift+Enter adds a new line. Drop or paste files to attach."}
      </p>
    </div>
  );
}
