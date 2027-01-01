"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/** Shows a subtle back-to-docs pill only when the preview page is opened directly (not in an iframe). */
export function PreviewFloatingBar({ docsHref, title }: { docsHref: string; title: string }) {
  const [standalone, setStandalone] = useState(false);

  useEffect(() => {
    try {
      setStandalone(window.self === window.top);
    } catch {
      setStandalone(false);
    }
  }, []);

  if (!standalone) return null;

  return (
    <div data-preview-bar className="fixed bottom-4 right-4 z-[60] flex items-center gap-3 rounded-lg border border-line bg-surface/95 px-3.5 py-1.5 font-mono text-xs text-fg shadow-lg backdrop-blur">
      <span className="text-muted-foreground">{title}</span>
      <Link href={docsHref} className="font-medium hover:underline">
        Back to docs
      </Link>
    </div>
  );
}
