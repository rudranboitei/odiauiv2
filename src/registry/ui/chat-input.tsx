"use client";
import * as React from "react";
import { ArrowUp, Check, ChevronDown, Globe, Paperclip, Plus, Square, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChatAttachmentChip, type ChatAttachment } from "@/components/ui/chat-attachment";
import { ChatMenuItem, ChatMenuLabel, ChatPopover } from "@/components/ui/chat-popover";

type ChatModel = { id: string; name: string; description?: string };

type ChatInputProps = {
  value: string;
  onValueChange: (value: string) => void;
  onSend: () => void;
  /** Shown instead of Send while `busy`. */
  onStop?: () => void;
  busy?: boolean;
  placeholder?: string;
  disabled?: boolean;

  attachments?: ChatAttachment[];
  onAttachmentsChange?: (attachments: ChatAttachment[]) => void;
  /** Largest file accepted, in MB. */
  maxFileMB?: number;
  maxFiles?: number;
  /** Receives the real `File`s so you can upload them. Chips are added for you. */
  onFiles?: (files: File[]) => void;

  /** Pass models to show the picker. Leave out to hide it. */
  models?: ChatModel[];
  model?: string;
  onModelChange?: (id: string) => void;

  /** Pass both to show the Web search toggle. */
  webSearch?: boolean;
  onWebSearchChange?: (on: boolean) => void;

  /** Small mark shown in the model button. */
  logo?: React.ReactNode;
  /** Which way menus open. Use `top` when the input sits at the bottom. */
  menuSide?: "top" | "bottom";
  inputRef?: React.RefObject<HTMLTextAreaElement | null>;
  maxLength?: number;
  className?: string;
};

const uid = () => Math.random().toString(36).slice(2, 9);
const sizeLabel = (n: number) => (n > 1e6 ? (n / 1e6).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1e3)) + " KB");

/**
 * The message box: auto-growing textarea, attachments (button, drag and drop, paste),
 * model picker, web search toggle and a Send / Stop button. Fully controlled.
 */
function ChatInput({
  value, onValueChange, onSend, onStop, busy = false, placeholder = "Ask anything...", disabled,
  attachments = [], onAttachmentsChange, maxFileMB = 25, maxFiles = 10, onFiles,
  models, model, onModelChange, webSearch, onWebSearchChange,
  logo, menuSide = "top", inputRef, maxLength, className,
}: ChatInputProps) {
  const ownRef = React.useRef<HTMLTextAreaElement>(null);
  const ref = inputRef ?? ownRef;
  const fileRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value, ref]);

  React.useEffect(() => {
    if (!error) return;
    const t = window.setTimeout(() => setError(null), 4000);
    return () => window.clearTimeout(t);
  }, [error]);

  const canSend = !disabled && (value.trim().length > 0 || attachments.length > 0);
  const current = models?.find((m) => m.id === model) ?? models?.[0];

  const addFiles = (list: FileList | File[] | null) => {
    const files = Array.from(list ?? []);
    if (!files.length || !onAttachmentsChange) return;
    const room = maxFiles - attachments.length;
    const tooBig = files.filter((f) => f.size > maxFileMB * 1e6);
    const ok = files.filter((f) => f.size <= maxFileMB * 1e6).slice(0, Math.max(0, room));
    if (tooBig.length) setError(`${tooBig[0].name} is over ${maxFileMB} MB.`);
    else if (files.length > room) setError(`You can attach up to ${maxFiles} files.`);
    if (!ok.length) return;
    onFiles?.(ok);
    onAttachmentsChange([...attachments, ...ok.map<ChatAttachment>((f) => ({ id: uid(), kind: "file", name: f.name, sub: sizeLabel(f.size) }))]);
  };

  const canAttach = !!onAttachmentsChange;
  const hasMenu = canAttach || !!onWebSearchChange;

  return (
    <div
      className={cn(
        "relative rounded-[1.75rem] border bg-card shadow-[0_2px_24px_-8px_rgb(0_0_0/0.12)] transition-[box-shadow,border-color] focus-within:border-foreground/20 focus-within:shadow-[0_6px_36px_-10px_rgb(0_0_0/0.22)]",
        dragging && "border-dashed border-foreground/40",
        className,
      )}
      onDragOver={(e) => { if (canAttach && e.dataTransfer.types.includes("Files")) { e.preventDefault(); setDragging(true); } }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false); }}
      onDrop={(e) => { if (!canAttach) return; e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
    >
      {dragging && (
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center rounded-[1.75rem] bg-card/90 text-sm font-medium">Drop files to attach</div>
      )}
      {attachments.length > 0 && (
        <div className="flex flex-wrap gap-2 px-3.5 pt-3.5">
          {attachments.map((a) => (
            <ChatAttachmentChip key={a.id} attachment={a} onRemove={() => onAttachmentsChange?.(attachments.filter((x) => x.id !== a.id))} />
          ))}
        </div>
      )}
      <textarea
        ref={ref}
        rows={1}
        value={value}
        disabled={disabled}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-label="Message"
        enterKeyHint="send"
        onChange={(e) => onValueChange(e.target.value)}
        onPaste={(e) => { if (canAttach && e.clipboardData.files.length) { e.preventDefault(); addFiles(e.clipboardData.files); } }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            if (!busy && canSend) onSend();
          }
        }}
        className="block max-h-52 w-full resize-none bg-transparent px-5 pb-2 pt-4 text-base leading-6 outline-none placeholder:text-muted-foreground disabled:opacity-60 md:text-[15px]"
      />
      <div className="flex items-center gap-2 px-3 pb-3">
        {hasMenu && (
          <ChatPopover side={menuSide} className="w-64" trigger={({ open, toggle }) => (
            <Button variant="secondary" size="icon" shape="pill" onClick={toggle} aria-label="Add context" aria-haspopup="menu" aria-expanded={open} disabled={disabled}>
              <Plus className={cn("transition-transform", open && "rotate-45")} />
            </Button>
          )}>
            {(close) => (
              <>
                {canAttach && <ChatMenuItem icon={Paperclip} onClick={() => { fileRef.current?.click(); close(); }}>Upload files</ChatMenuItem>}
                {onWebSearchChange && (
                  <ChatMenuItem icon={Globe} onClick={() => onWebSearchChange(!webSearch)} trailing={webSearch && <Check className="size-4" />}>Web search</ChatMenuItem>
                )}
              </>
            )}
          </ChatPopover>
        )}
        <input ref={fileRef} type="file" multiple hidden onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />

        {webSearch && onWebSearchChange && (
          <Button variant="soft" shape="pill" size="sm" className="h-9 shrink-0 gap-1.5 px-2.5 sm:px-3" onClick={() => onWebSearchChange(false)} aria-label="Turn off web search">
            <Globe className="size-3.5" /><span className="hidden sm:inline">Search</span><X className="size-3 text-muted-foreground" />
          </Button>
        )}

        <div className="flex-1" />

        {models && current && (
          <ChatPopover side={menuSide} align="right" className="w-72" trigger={({ open, toggle }) => (
            <Button variant="ghost" shape="pill" onClick={toggle} aria-haspopup="menu" aria-expanded={open} disabled={disabled} className="h-9 min-w-0 shrink gap-1.5 px-2 text-muted-foreground hover:text-foreground sm:px-3">
              {logo}<span className="truncate">{current.name}</span><ChevronDown className="size-3.5 shrink-0" />
            </Button>
          )}>
            {(close) => (
              <>
                <ChatMenuLabel>Model</ChatMenuLabel>
                {models.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={m.id === current.id}
                    onClick={() => { onModelChange?.(m.id); close(); }}
                    className="flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-left outline-none hover:bg-accent focus-visible:bg-accent"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{m.name}</span>
                      {m.description && <span className="block text-xs text-muted-foreground">{m.description}</span>}
                    </span>
                    {m.id === current.id && <Check className="mt-0.5 size-4" />}
                  </button>
                ))}
              </>
            )}
          </ChatPopover>
        )}

        {busy ? (
          <Button size="icon" shape="pill" onMouseDown={(e) => e.preventDefault()} onClick={onStop} aria-label="Stop generating"><Square className="size-3.5 fill-current" /></Button>
        ) : (
          <Button size="icon" shape="pill" onMouseDown={(e) => e.preventDefault()} onClick={onSend} disabled={!canSend} aria-label="Send message"><ArrowUp /></Button>
        )}
      </div>
      <p aria-live="polite" className={cn("px-5 pb-3 text-xs text-destructive", !error && "sr-only")}>{error}</p>
    </div>
  );
}

export { ChatInput };
export type { ChatInputProps, ChatModel };
