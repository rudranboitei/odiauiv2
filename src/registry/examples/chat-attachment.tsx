"use client";
import * as React from "react";
import { ChatAttachmentChip, type ChatAttachment } from "@/components/ui/chat-attachment";

const START: ChatAttachment[] = [
  { id: "1", kind: "file", name: "brief.pdf", sub: "240 KB" },
  { id: "2", kind: "app", name: "Linear", sub: "Project: Agents", color: "#5e6ad2" },
  { id: "3", kind: "file", name: "research-notes.md", sub: "12 KB" },
];

export default function ChatAttachmentDemo() {
  const [items, setItems] = React.useState(START);
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {items.map((a) => <ChatAttachmentChip key={a.id} attachment={a} onRemove={() => setItems((l) => l.filter((x) => x.id !== a.id))} />)}
      {items.length === 0 && <button className="text-sm underline" onClick={() => setItems(START)}>Reset</button>}
    </div>
  );
}
