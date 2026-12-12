"use client";
import * as React from "react";
import { ChatHeader, ChatShareButton } from "@/components/ui/chat-header";

export default function ChatHeaderDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative h-64 w-full max-w-xl overflow-hidden rounded-2xl border bg-background">
      <ChatHeader sidebarOpen={open} onOpenSidebar={() => setOpen(true)} title="Fix spacing on cards" actions={<ChatShareButton url="https://example.com/chat/1" />} />
      <div className="space-y-3 p-4 pt-16 text-sm text-muted-foreground">
        <p>No bar, no border. Controls float on the page and messages fade under them.</p>
        {open && <button className="underline" onClick={() => setOpen(false)}>Sidebar open, click to close</button>}
      </div>
    </div>
  );
}
