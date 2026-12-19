"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/**
 * Keeps a scroll container pinned to the bottom while content grows, until the user scrolls up.
 * `dep` is anything that changes when content changes (the messages array works).
 */
export function useStickToBottom(ref: RefObject<HTMLElement | null>, dep: unknown, threshold = 90) {
  const stick = useRef(true);
  const [atBottom, setAtBottom] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const near = el.scrollHeight - el.scrollTop - el.clientHeight < threshold;
      stick.current = near;
      setAtBottom(near);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [ref, threshold]);

  useLayoutEffect(() => {
    const el = ref.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, [ref, dep]);

  /** Call when the user sends a message: they expect to see the reply. */
  const pin = useCallback(() => {
    stick.current = true;
    setAtBottom(true);
  }, []);

  const scrollToBottom = useCallback(
    (smooth = true) => {
      const el = ref.current;
      if (!el) return;
      stick.current = true;
      el.scrollTo({ top: el.scrollHeight, behavior: smooth ? "smooth" : "auto" });
    },
    [ref],
  );

  return { atBottom, pin, scrollToBottom };
}
