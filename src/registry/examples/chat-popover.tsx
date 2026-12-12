"use client";
import * as React from "react";
import { Copy, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatMenuItem, ChatMenuLabel, ChatPopover } from "@/components/ui/chat-popover";

export default function ChatPopoverDemo() {
  const [last, setLast] = React.useState("Nothing yet");
  return (
    <div className="grid justify-items-center gap-3">
      <ChatPopover className="w-48" trigger={({ open, toggle }) => (
        <Button variant="outline" onClick={toggle} aria-haspopup="menu" aria-expanded={open}><MoreHorizontal /> Options</Button>
      )}>
        {(close) => (
          <>
            <ChatMenuLabel>Chat</ChatMenuLabel>
            <ChatMenuItem icon={Pencil} onClick={() => { setLast("Rename"); close(); }}>Rename</ChatMenuItem>
            <ChatMenuItem icon={Copy} onClick={() => { setLast("Duplicate"); close(); }}>Duplicate</ChatMenuItem>
            <ChatMenuItem icon={Trash2} danger onClick={() => { setLast("Delete"); close(); }}>Delete</ChatMenuItem>
          </>
        )}
      </ChatPopover>
      <p className="text-xs text-muted-foreground" aria-live="polite">Last action: {last}. Try arrow keys and Escape.</p>
    </div>
  );
}
