"use client";
import * as React from "react";
import { Check, PanelLeft, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/components/ui/chat-markdown";

type ChatHeaderProps = {
  /** Shows the open-sidebar button when the sidebar is closed. */
  sidebarOpen?: boolean;
  onOpenSidebar?: () => void;
  /** Optional small title, centred. */
  title?: React.ReactNode;
  /** Right side: share, menus, anything. */
  actions?: React.ReactNode;
  className?: string;
};

/**
 * A floating header with no bar: no border, no fill. Controls sit on the page and a soft
 * fade lets messages slide under them. Place it inside a `relative` container.
 */
function ChatHeader({ sidebarOpen, onOpenSidebar, title, actions, className }: ChatHeaderProps) {
  const showToggle = !sidebarOpen && !!onOpenSidebar;
  if (!showToggle && !title && !actions) return null;
  return (
    <div className={cn("pointer-events-none absolute inset-x-0 top-0 z-20 flex h-14 items-center gap-2 px-3", className)}>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-background from-55% via-background/90 to-transparent" />
      <div className="pointer-events-auto relative flex w-10 justify-start">
        {showToggle && <Button variant="ghost" size="icon-sm" className="text-muted-foreground" aria-label="Open sidebar" onClick={onOpenSidebar}><PanelLeft /></Button>}
      </div>
      <div className="relative min-w-0 flex-1 truncate text-center text-sm font-medium text-muted-foreground">{title}</div>
      <div className="pointer-events-auto relative flex min-w-10 justify-end">{actions}</div>
    </div>
  );
}

/** Copies a link and confirms. Give it the URL to share. */
function ChatShareButton({ url, label = "Share" }: { url: string; label?: string }) {
  const { copied, copy } = useCopyToClipboard();
  return (
    <Button variant="outline" size="sm" shape="pill" onClick={() => copy(url)}>
      {copied ? <Check /> : <Share2 />}{copied ? "Link copied" : label}
    </Button>
  );
}

export { ChatHeader, ChatShareButton };
export type { ChatHeaderProps };
