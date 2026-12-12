"use client";
import * as React from "react";
import { ChatInput } from "@/components/ui/chat-input";
import type { ChatAttachment } from "@/components/ui/chat-attachment";

const MODELS = [
  { id: "fast", name: "Fast", description: "Quick answers" },
  { id: "balanced", name: "Balanced", description: "Good for most work" },
  { id: "deep", name: "Deep", description: "Hard problems" },
];

export default function ChatInputDemo() {
  const [value, setValue] = React.useState("");
  const [atts, setAtts] = React.useState<ChatAttachment[]>([]);
  const [model, setModel] = React.useState("balanced");
  const [web, setWeb] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  return (
    <div className="w-full max-w-2xl">
      <ChatInput
        value={value} onValueChange={setValue} busy={busy} menuSide="bottom"
        onSend={() => { setBusy(true); setValue(""); setAtts([]); setTimeout(() => setBusy(false), 1800); }}
        onStop={() => setBusy(false)}
        attachments={atts} onAttachmentsChange={setAtts}
        models={MODELS} model={model} onModelChange={setModel}
        webSearch={web} onWebSearchChange={setWeb}
      />
      <p className="pt-2 text-center text-xs text-muted-foreground">Enter sends, Shift+Enter adds a line. Drop or paste files.</p>
    </div>
  );
}
