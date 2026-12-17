"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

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
export function FullPreviewActions({ slug, title }: { slug: string; title: string }) {
  const [open, setOpen] = useState(false);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const href = `/preview/${slug}`;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <span className="inline-flex items-center gap-3 text-xs text-muted">
        <button type="button" onClick={() => setOpen(true)} className="hover:text-fg">
          Full preview
        </button>
        <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
          New tab ↗
        </a>
      </span>

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} full preview`}
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-0 z-[100] flex flex-col bg-bg text-fg"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-bg px-4 py-2.5 text-xs">
              <span className="font-medium">{title}</span>
              <div className="flex items-center gap-1 rounded-md border border-line bg-panel p-0.5">
                {(["desktop", "mobile"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={viewport === mode}
                    onClick={() => setViewport(mode)}
                    className={`rounded px-2.5 py-1 capitalize transition-colors ${
                      viewport === mode ? "bg-bg font-medium text-fg shadow-xs" : "text-muted hover:text-fg"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-4 text-muted">
                <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                  Open in new tab ↗
                </a>
                <button type="button" onClick={() => setOpen(false)} className="hover:text-fg">
                  Close
                </button>
              </div>
            </div>

            <div className={`flex-1 overflow-hidden ${viewport === "mobile" ? "flex items-center justify-center bg-panel p-4 sm:p-6" : ""}`}>
              {viewport === "desktop" ? (
                <iframe src={href} title={`${title} desktop preview`} className="size-full border-0 bg-white" />
              ) : (
                <div className="flex h-full max-h-[820px] w-[390px] max-w-full flex-col overflow-hidden rounded-[36px] border border-line bg-bg shadow-2xl">
                  <MobileStatusBar />
                  <iframe src={href} title={`${title} mobile preview`} className="w-full flex-1 border-0 bg-white" />
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
