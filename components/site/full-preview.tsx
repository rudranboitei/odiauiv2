"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CloseIcon, DesktopDuotoneIcon, ExpandIcon, ExternalIcon, MobileDuotoneIcon } from "./icons";

function MobileStatusBar() {
  return (
    <div className="flex h-11 shrink-0 items-center justify-between border-b border-line bg-bg px-6 text-xs font-semibold text-fg select-none">
      <span>9:41</span>
      <span className="h-4 w-20 rounded-full bg-fg/10" aria-hidden />
      <span className="flex items-center gap-1.5" aria-hidden>
        <svg viewBox="0 0 18 12" className="h-2.5 w-4 fill-current">
          <rect y="8" width="3" height="4" rx="0.8" />
          <rect x="5" y="5" width="3" height="7" rx="0.8" />
          <rect x="10" y="2.5" width="3" height="9.5" rx="0.8" />
          <rect x="15" width="3" height="12" rx="0.8" />
        </svg>
        <svg viewBox="0 0 17 12" className="h-2.5 w-4 fill-none stroke-current" strokeWidth={2} strokeLinecap="round">
          <path d="M1.5 4.5a10 10 0 0114 0M4 7.2a6.5 6.5 0 019 0" />
          <circle cx="8.5" cy="10" r="1" className="fill-current" />
        </svg>
        <svg viewBox="0 0 26 13" className="h-3 w-6">
          <rect x=".5" y=".5" width="22" height="12" rx="3.5" fill="none" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2" y="2" width="19" height="9" rx="2" fill="currentColor" />
          <rect x="24" y="4.5" width="2" height="4" rx="1" fill="currentColor" fillOpacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

/** Provides full-screen modal preview (desktop/mobile) and open-in-new-tab actions for block items. */
export function FullPreviewActions({
  slug,
  title,
  compact = false,
}: {
  slug: string;
  title: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const href = `/preview/${slug}`;

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      previousFocusRef.current?.focus?.();
    };
  }, [open]);

  return (
    <>
      <span className="inline-flex items-center gap-0.5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          title={`Expand ${title} preview`}
          aria-label={`Full screen preview of ${title}`}
          className={
            compact
              ? "grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-panel hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              : "inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-panel hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          }
        >
          <ExpandIcon className="size-3.5" />
          {!compact && <span>Expand</span>}
        </button>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title} preview in new tab`}
          title="Open in new tab"
          className="grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-panel hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          <ExternalIcon className="size-3.5" />
        </a>
      </span>

      {open &&
        createPortal(
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} full preview`}
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-0 z-[100] flex flex-col bg-bg text-fg"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-line bg-surface px-3 py-2.5 text-xs sm:gap-3 sm:px-5">
              <span className="max-w-[140px] truncate font-medium sm:max-w-none">{title}</span>

              <div className="flex items-center gap-1 rounded-full border border-line bg-panel p-1">
                <button
                  type="button"
                  aria-pressed={viewport === "desktop"}
                  onClick={() => setViewport("desktop")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    viewport === "desktop" ? "bg-surface text-fg shadow-xs" : "text-muted-foreground hover:text-fg"
                  }`}
                >
                  <DesktopDuotoneIcon className="size-3.5" />
                  <span className="hidden sm:inline">Desktop</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewport === "mobile"}
                  onClick={() => setViewport("mobile")}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    viewport === "mobile" ? "bg-surface text-fg shadow-xs" : "text-muted-foreground hover:text-fg"
                  }`}
                >
                  <MobileDuotoneIcon className="size-3.5" />
                  <span className="hidden sm:inline">Mobile</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary h-7 px-3 text-xs"
                >
                  <span>New tab</span>
                  <ExternalIcon className="size-3" />
                </a>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close preview"
                  className="btn-secondary size-7 p-0"
                >
                  <CloseIcon className="size-3.5" />
                </button>
              </div>
            </div>

            <div className={`flex-1 overflow-hidden ${viewport === "mobile" ? "flex items-center justify-center bg-panel p-4 sm:p-6" : ""}`}>
              {viewport === "desktop" ? (
                <iframe src={href} title={`${title} desktop preview`} className="size-full border-0 bg-bg" />
              ) : (
                <div className="flex h-full max-h-[820px] w-[390px] max-w-full flex-col overflow-hidden rounded-[28px] border border-line bg-bg shadow-2xl">
                  <MobileStatusBar />
                  <iframe src={href} title={`${title} mobile preview`} className="w-full flex-1 border-0 bg-bg" />
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
