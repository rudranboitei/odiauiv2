"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckDuotoneIcon,
  ChevronRightIcon,
  CodeDuotoneIcon,
  CopyDuotoneIcon,
  DocsIcon,
  ExternalIcon,
  TerminalDuotoneIcon,
} from "./icons";

/** Split "Copy page" action button with Markdown, CLI, AI prompt, and registry JSON options. */
export function CopyPageButton({
  title,
  description,
  cliCommand,
  markdown,
  aiPrompt,
  registryUrl,
}: {
  title: string;
  description: string;
  cliCommand: string;
  markdown: string;
  aiPrompt?: string;
  registryUrl: string;
}) {
  const [open, setOpen] = useState(false);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  async function copyText(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(null), 1600);
    } catch {
      setCopiedLabel(null);
    }
    setOpen(false);
  }

  return (
    <div ref={menuRef} className="relative inline-flex items-center">
      <div className="inline-flex overflow-hidden rounded-full border border-line bg-surface shadow-xs">
        <button
          type="button"
          onClick={() => copyText(markdown, "Copied page")}
          title={`Copy ${title} documentation as Markdown`}
          className="inline-flex h-8 items-center gap-1.5 px-3.5 text-xs font-medium text-fg transition-colors hover:bg-panel"
        >
          {copiedLabel ? (
            <CheckDuotoneIcon className="size-3.5 text-accent" />
          ) : (
            <CopyDuotoneIcon className="size-3.5 text-muted-foreground" />
          )}
          <span>{copiedLabel ?? "Copy page"}</span>
        </button>
        <button
          type="button"
          aria-label="More copy options"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-8 w-8 place-items-center border-l border-line text-muted-foreground transition-colors hover:bg-panel hover:text-fg"
        >
          <ChevronRightIcon className={`size-3.5 transition-transform ${open ? "-rotate-90" : "rotate-90"}`} />
        </button>
      </div>

      {open && (
        <div
          role="menu"
          className="floating-card absolute right-0 bottom-full z-30 mb-2 w-60 overflow-hidden p-1.5"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => copyText(markdown, "Copied Markdown")}
            className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs text-fg transition-colors hover:bg-panel"
          >
            <DocsIcon className="size-4 text-muted-foreground" />
            <div>
              <div className="font-medium">Copy as Markdown</div>
              <div className="text-[11px] text-muted-foreground">{title} docs &amp; usage</div>
            </div>
          </button>
          {aiPrompt && (
            <button
              type="button"
              role="menuitem"
              onClick={() => copyText(aiPrompt, "Copied prompt")}
              className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs text-fg transition-colors hover:bg-panel"
            >
              <CodeDuotoneIcon className="size-4 text-accent" />
              <div>
                <div className="font-medium">Copy for Cursor / Claude</div>
                <div className="text-[11px] text-muted-foreground">CLI, props &amp; usage prompt</div>
              </div>
            </button>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => copyText(cliCommand, "Copied CLI")}
            className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs text-fg transition-colors hover:bg-panel"
          >
            <TerminalDuotoneIcon className="size-4 text-muted-foreground" />
            <div>
              <div className="font-medium">Copy CLI command</div>
              <div className="text-[11px] text-muted-foreground">npx shadcn@latest add</div>
            </div>
          </button>
          <a
            href={registryUrl}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs text-fg transition-colors hover:bg-panel"
          >
            <span className="font-medium">View registry JSON</span>
            <ExternalIcon className="size-3.5 text-muted-foreground" />
          </a>
          <a
            href="/llms.txt"
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs text-fg transition-colors hover:bg-panel"
          >
            <span className="font-medium">Open llms.txt</span>
            <ExternalIcon className="size-3.5 text-muted-foreground" />
          </a>
        </div>
      )}
    </div>
  );
}
