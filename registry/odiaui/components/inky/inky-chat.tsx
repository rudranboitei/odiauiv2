"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { InkVariant } from "./ink-character";
import type { Pt } from "./ink-physics";
import { InkRunner } from "./ink-runner";
import { InkyMarkdown } from "./inky-markdown";
import { useInkyChat, type InkyMessage, type InkyOnSend } from "./use-inky-chat";
import { useStickToBottom } from "./use-stick-to-bottom";

const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
const EASE = [0.2, 0.8, 0.2, 1] as const;

export interface InkySuggestion {
  title: string;
  description?: string;
}

export interface InkyChatProps {
  /**
   * Called when the user sends a message. Return a stream of text: a fetch `Response.body`,
   * an async generator, or any async iterable of strings. `ctx.signal` aborts when the user presses Stop.
   */
  onSend: InkyOnSend;
  initialMessages?: InkyMessage[];
  suggestions?: InkySuggestion[];
  title?: string;
  placeholder?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  /** "auto" alternates between the runner and the scooter on each reply. */
  character?: InkVariant | "auto";
  /** Character size in px. */
  characterSize?: number;
  /** Replace the built-in markdown renderer. Keep `data-ink-word` on the last element so the character can follow it. */
  renderMessage?: (content: string, message: InkyMessage) => ReactNode;
  /** Small text under the composer, for example a disclaimer. */
  footer?: ReactNode;
  disabled?: boolean;
  className?: string;
}

const DEFAULT_SUGGESTIONS: InkySuggestion[] = [
  { title: "Summarize this week’s invoices", description: "Quick read on what’s paid and pending" },
  { title: "Explain streaming in code", description: "How tokens reach the screen" },
  { title: "Draft a payment reminder", description: "Friendly, no-pressure tone" },
  { title: "Plan my day in three steps", description: "A short, doable list" },
];

const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inky-ink";

export function InkyChat({
  onSend,
  initialMessages,
  suggestions = DEFAULT_SUGGESTIONS,
  title = "Inky",
  placeholder = "Ask Inky anything…",
  emptyTitle = "How can I help today?",
  emptyDescription = "Ask anything. Inky will write it out for you.",
  character = "auto",
  characterSize = 40,
  renderMessage,
  footer,
  disabled = false,
  className,
}: InkyChatProps) {
  const reduce = useReducedMotion() ?? false;
  const { messages, status, error, send, stop, retry, reset } = useInkyChat({ onSend, initialMessages });
  const busy = status !== "idle";

  const scrollerRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const targetRef = useRef<Pt | null>(null);
  const { atBottom, pin, scrollToBottom } = useStickToBottom(scrollerRef, messages);

  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  /* ---------- the runner follows the last word of the reply ---------- */
  const [runner, setRunner] = useState<{ key: number; variant: InkVariant } | null>(null);
  const runs = useRef(0);
  const startRunner = useCallback(() => {
    const n = runs.current++;
    setRunner({ key: n, variant: character === "auto" ? (n % 2 ? "scoot" : "knife") : character });
  }, [character]);

  const last = messages[messages.length - 1];
  const replyId = last?.role === "assistant" ? last.id : null;
  const lastContent = last?.content ?? "";

  const computeTarget = useCallback(() => {
    const thread = threadRef.current;
    if (!thread || !replyId || status === "idle") return;
    const row = thread.querySelector<HTMLElement>(`[data-message-id="${replyId}"]`);
    if (!row) return;
    if (status === "thinking" || !lastContent) {
      targetRef.current = { x: 24, y: row.offsetTop + 13 };
      return;
    }
    const words = row.querySelectorAll<HTMLElement>("[data-ink-word]");
    const word = words[words.length - 1];
    if (!word) return;
    const r = word.getBoundingClientRect();
    const t = thread.getBoundingClientRect();
    // a long line inside a scrollable code block runs past the visible edge: stop at the edge instead
    const box = word.closest("pre")?.getBoundingClientRect();
    const rightEdge = Math.min(t.right, box ? box.right : t.right) - 18;
    targetRef.current = {
      x: Math.min(r.right + 24, rightEdge) - t.left,
      y: r.top - t.top + r.height / 2,
    };
  }, [replyId, status, lastContent]);

  const computeRef = useRef(computeTarget);
  useLayoutEffect(() => {
    computeRef.current = computeTarget;
    computeTarget();
  }, [computeTarget, messages]);

  useEffect(() => {
    const thread = threadRef.current;
    if (!thread || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => computeRef.current());
    ro.observe(thread);
    return () => ro.disconnect();
  }, []);

  /* ---------- actions ---------- */
  const handleSend = (text: string) => {
    if (busy || disabled || !text.trim()) return;
    startRunner();
    pin();
    send(text);
  };
  const handleRetry = () => {
    if (busy || disabled) return;
    startRunner();
    pin();
    retry();
  };
  const handleReset = () => {
    reset();
    setRunner(null);
    targetRef.current = null;
  };
  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    if (taRef.current) taRef.current.style.height = "";
    handleSend(text);
  };
  const copy = (m: InkyMessage) => {
    navigator.clipboard?.writeText(m.content).then(
      () => {
        setCopied(m.id);
        setTimeout(() => setCopied((c) => (c === m.id ? null : c)), 1500);
      },
      () => {},
    );
  };

  const runnerMode = status === "thinking" ? "thinking" : status === "streaming" ? "writing" : "leaving";
  const stateLabel = status === "thinking" ? "Thinking…" : status === "streaming" ? "Writing…" : "Ready";

  return (
    <section
      aria-label={title}
      className={cx(
        "relative flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[26px] bg-inky-surface text-inky-text ring-1 ring-inky-line",
        "shadow-[0_30px_70px_-30px_rgba(40,40,10,.3)]",
        className,
      )}
    >
      <header className="flex items-center justify-between border-b border-inky-line px-[18px] py-3.5">
        <div>
          <b className="block text-[15px] font-semibold tracking-[-0.01em]">{title}</b>
          <small role="status" className="flex items-center gap-1.5 text-xs text-inky-mute">
            <span aria-hidden className={cx("size-1.5 rounded-full", busy ? "bg-inky-ink" : "bg-[#3fb36b]")} />
            {stateLabel}
          </small>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className={cx(
            "rounded-[10px] border border-inky-line px-3 py-[7px] text-[13px] font-medium text-inky-text/70 transition-colors hover:bg-inky-soft",
            ring,
          )}
        >
          New chat
        </button>
      </header>

      <div ref={scrollerRef} className="min-h-0 flex-1 overflow-y-auto [overflow-anchor:none] [scrollbar-width:thin]">
        <div
          ref={threadRef}
          role="log"
          aria-busy={busy}
          aria-label="Conversation"
          className="relative mx-auto flex min-h-full max-w-[640px] flex-col gap-6 overflow-hidden px-5 pb-[30px] pt-[26px]"
        >
          {messages.length === 0 ? (
            <div className="m-auto py-2.5 text-center">
              <h2 className="mb-1.5 text-[28px] font-semibold tracking-[-0.03em]">{emptyTitle}</h2>
              <p className="mb-[26px] text-[15px] text-inky-mute">{emptyDescription}</p>
              <div className="grid gap-2.5 text-left sm:grid-cols-2">
                {suggestions.map((s) => (
                  <motion.button
                    key={s.title}
                    type="button"
                    disabled={disabled}
                    onClick={() => handleSend(s.title)}
                    whileHover={reduce ? undefined : { y: -2 }}
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                    className={cx(
                      "rounded-2xl border border-inky-line bg-inky-surface p-4 text-left text-sm leading-snug text-inky-text/80 transition-shadow hover:shadow-[0_8px_20px_-10px_rgba(30,30,10,.25)]",
                      ring,
                    )}
                  >
                    <b className="mb-0.5 block font-semibold text-inky-text">{s.title}</b>
                    {s.description}
                  </motion.button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m, i) =>
              m.role === "user" ? (
                <motion.div
                  key={m.id}
                  data-message-id={m.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="flex justify-end"
                >
                  <div className="max-w-[82%] whitespace-pre-wrap break-words rounded-[18px_18px_6px_18px] bg-inky-soft px-[15px] py-2.5 text-[15px] leading-normal">
                    {m.content}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={m.id}
                  data-message-id={m.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <div className="text-[15.5px] leading-[1.65]">
                    {m.content ? (
                      renderMessage ? renderMessage(m.content, m) : <InkyMarkdown content={m.content} />
                    ) : m.status === "streaming" ? (
                      <div className="flex h-[26px] items-center pl-[46px]">
                        <span className="inky-shim text-sm font-medium">Thinking</span>
                      </div>
                    ) : null}
                    {m.status === "stopped" && <div className="mb-1 text-[12.5px] text-inky-mute">Stopped</div>}
                    {m.status === "error" && (
                      <div role="alert" className="mb-1 text-[13px] text-[#c2410c]">
                        {error ?? "Something went wrong."}
                      </div>
                    )}
                    {m.status && m.status !== "streaming" && (
                      <div className="mt-0.5 flex gap-1">
                        {m.content && (
                          <button
                            type="button"
                            onClick={() => copy(m)}
                            className={cx(
                              "flex items-center gap-1.5 rounded-lg px-[9px] py-[5px] text-[12.5px] font-medium text-inky-mute transition-colors hover:bg-inky-soft hover:text-inky-text",
                              ring,
                            )}
                          >
                            <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                              <rect x="7" y="7" width="9" height="9" rx="2" />
                              <path d="M4 13V5a1 1 0 0 1 1-1h8" />
                            </svg>
                            {copied === m.id ? "Copied" : "Copy"}
                          </button>
                        )}
                        {i === messages.length - 1 && !busy && (
                          <button
                            type="button"
                            onClick={handleRetry}
                            className={cx(
                              "flex items-center gap-1.5 rounded-lg px-[9px] py-[5px] text-[12.5px] font-medium text-inky-mute transition-colors hover:bg-inky-soft hover:text-inky-text",
                              ring,
                            )}
                          >
                            <svg viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                              <path d="M16 10a6 6 0 1 1-2-4.5M16 3v3.5h-3.5" />
                            </svg>
                            Retry
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ),
            )
          )}

          {runner && (
            <InkRunner
              key={runner.key}
              mode={runnerMode}
              targetRef={targetRef}
              variant={runner.variant}
              size={characterSize}
              reducedMotion={reduce}
              onGone={() => setRunner((r) => (r && r.key === runner.key ? null : r))}
            />
          )}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-24 flex justify-center">
        <AnimatePresence>
          {!atBottom && messages.length > 0 && (
            <motion.button
              key="jump"
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={() => scrollToBottom()}
              className={cx(
                "pointer-events-auto rounded-full border border-inky-line bg-inky-surface px-3.5 py-1.5 text-[12.5px] font-medium shadow-md",
                ring,
              )}
            >
              Jump to latest
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div className="px-[18px] pb-4 pt-1">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!busy) submit();
          }}
          className="mx-auto flex max-w-[640px] items-end gap-2 rounded-[22px] border border-inky-line bg-inky-surface py-2 pl-4 pr-2 shadow-[0_8px_24px_-14px_rgba(30,30,10,.25)] transition-colors focus-within:border-inky-ink"
        >
          <textarea
            ref={taRef}
            rows={1}
            value={draft}
            disabled={disabled}
            placeholder={placeholder}
            aria-label="Message"
            onChange={(e) => {
              setDraft(e.target.value);
              e.currentTarget.style.height = "auto";
              e.currentTarget.style.height = Math.min(140, e.currentTarget.scrollHeight) + "px";
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                if (!busy) submit();
              }
            }}
            className="max-h-[140px] flex-1 resize-none bg-transparent py-[7px] text-[15px] leading-normal text-inky-text outline-none placeholder:text-inky-mute/70"
          />
          <motion.button
            type={busy ? "button" : "submit"}
            onClick={busy ? stop : undefined}
            aria-label={busy ? "Stop" : "Send"}
            disabled={disabled || (!busy && !draft.trim())}
            whileHover={reduce ? undefined : { scale: 1.06 }}
            whileTap={reduce ? undefined : { scale: 0.92 }}
            className={cx(
              "grid size-[38px] shrink-0 place-items-center rounded-full bg-inky-ink text-inky-surface transition-opacity disabled:opacity-20",
              ring,
            )}
          >
            {busy ? (
              <svg viewBox="0 0 20 20" className="size-[18px]" fill="currentColor" aria-hidden>
                <rect x="5" y="5" width="10" height="10" rx="2.5" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M10 16V4M4.5 9.5L10 4l5.5 5.5" />
              </svg>
            )}
          </motion.button>
        </form>
        {footer && <div className="mt-2.5 text-center text-[11.5px] text-inky-mute">{footer}</div>}
      </div>
    </section>
  );
}

export default InkyChat;
