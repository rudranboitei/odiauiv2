"use client";
import * as React from "react";
import { Check, ChevronRight, Copy, RefreshCw, ThumbsDown, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChatAttachmentChip, type ChatAttachment } from "@/components/ui/chat-attachment";
import { ChatMarkdown, useCopyToClipboard } from "@/components/ui/chat-markdown";

type ChatMessageData = {
  id: string;
  role: "user" | "assistant";
  content: string;
  attachments?: ChatAttachment[];
  /** The model's reasoning summary, shown in a collapsible row. */
  think?: string;
  thinkSecs?: number;
  status?: "thinking" | "streaming" | "done";
  feedback?: "up" | "down" | null;
};

function ChatUserMessage({ message, className }: { message: ChatMessageData; className?: string }) {
  return (
    <div className={cn("flex flex-col items-end gap-2", className)}>
      {message.attachments?.map((a) => <ChatAttachmentChip key={a.id} attachment={a} />)}
      <div className="max-w-[85%] whitespace-pre-wrap rounded-3xl rounded-br-lg bg-primary px-4 py-2.5 text-[15px] leading-relaxed text-primary-foreground shadow-sm">
        {message.content}
      </div>
    </div>
  );
}

type ChatAssistantMessageProps = {
  message: ChatMessageData;
  /** Only the last reply offers Regenerate. */
  isLast?: boolean;
  /** Shown beside the reply. Defaults to a small dot. */
  logo?: React.ReactNode;
  onRegenerate?: () => void;
  onFeedback?: (value: "up" | "down") => void;
  className?: string;
};

function ChatAssistantMessage({ message: m, isLast, logo, onRegenerate, onFeedback, className }: ChatAssistantMessageProps) {
  const [open, setOpen] = React.useState(false);
  const { copied, copy } = useCopyToClipboard();
  const done = m.status === "done" || !m.status;
  const thinking = m.status === "thinking";
  return (
    <div className={cn("flex gap-3", className)}>
      <span className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center", thinking && "animate-pulse")}>
        {logo ?? <span className="size-2.5 rounded-full bg-foreground" />}
      </span>
      <div className="min-w-0 flex-1 space-y-3">
        {thinking ? (
          <p className="animate-pulse text-sm text-muted-foreground" role="status">Thinking…</p>
        ) : m.think ? (
          <>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="flex items-center gap-1 rounded-md text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              Thought for {m.thinkSecs ?? 1} {m.thinkSecs === 1 ? "second" : "seconds"}
              <ChevronRight className={cn("size-3.5 transition-transform", open && "rotate-90")} />
            </button>
            {open && <p className="border-l-2 pl-3 text-sm leading-6 text-muted-foreground">{m.think}</p>}
          </>
        ) : null}
        {m.content && <ChatMarkdown source={m.content} />}
        {m.status === "streaming" && <span aria-hidden className="inline-block h-4 w-0.5 animate-pulse bg-foreground align-middle" />}
        {done && (
          <div className="-ml-2 flex items-center gap-0.5">
            <Button variant="ghost" size="icon-sm" className="text-muted-foreground" aria-label={copied ? "Copied" : "Copy"} onClick={() => copy(m.content)}>
              {copied ? <Check /> : <Copy />}
            </Button>
            {isLast && onRegenerate && (
              <Button variant="ghost" size="icon-sm" className="text-muted-foreground" aria-label="Regenerate" onClick={onRegenerate}><RefreshCw /></Button>
            )}
            {onFeedback && (
              <>
                <Button variant="ghost" size="icon-sm" className={cn("text-muted-foreground", m.feedback === "up" && "text-foreground")} aria-label="Good response" aria-pressed={m.feedback === "up"} onClick={() => onFeedback("up")}>
                  <ThumbsUp className={cn(m.feedback === "up" && "fill-current")} />
                </Button>
                <Button variant="ghost" size="icon-sm" className={cn("text-muted-foreground", m.feedback === "down" && "text-foreground")} aria-label="Bad response" aria-pressed={m.feedback === "down"} onClick={() => onFeedback("down")}>
                  <ThumbsDown className={cn(m.feedback === "down" && "fill-current")} />
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export { ChatUserMessage, ChatAssistantMessage };
export type { ChatMessageData, ChatAssistantMessageProps };
