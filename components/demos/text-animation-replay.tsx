"use client";

import { useEffect, useRef } from "react";

const EVERY_MS = 5000;

/** Replays every 5s while on screen. Shows a button instead when motion is reduced. */
export function ReplayButton({ onClick }: { onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const replay = useRef(onClick);
  replay.current = onClick;

  useEffect(() => {
    const button = ref.current;
    const host = button?.parentElement;
    if (!button || !host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    button.hidden = true;
    let visible = false;
    let timer: number | undefined;
    const sync = () => {
      window.clearInterval(timer);
      if (visible && !document.hidden) timer = window.setInterval(() => replay.current(), EVERY_MS);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(host);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <button ref={ref} type="button" onClick={onClick} className="rounded-full border border-line px-4 py-2 text-xs text-muted-foreground">
      Replay
    </button>
  );
}
