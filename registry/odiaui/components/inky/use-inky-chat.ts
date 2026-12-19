"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface InkyMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  /** Only set on assistant messages. */
  status?: "streaming" | "done" | "stopped" | "error";
}

/** What `onSend` may return: an async iterable of text chunks, or a fetch body. */
export type InkyStream = AsyncIterable<string> | ReadableStream<Uint8Array> | ReadableStream<string>;

export interface InkySendContext {
  signal: AbortSignal;
  /** Earlier messages, without the message being sent and without the empty reply. */
  history: InkyMessage[];
}

export type InkyOnSend = (message: string, ctx: InkySendContext) => InkyStream | Promise<InkyStream>;

/** idle: nothing running. thinking: sent, no text yet. streaming: text is arriving. */
export type InkyStatus = "idle" | "thinking" | "streaming";

const uid = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Math.random()).slice(2));

async function* toChunks(stream: InkyStream): AsyncGenerator<string> {
  if (Symbol.asyncIterator in stream) {
    yield* stream as AsyncIterable<string>;
    return;
  }
  const reader = (stream as ReadableStream<Uint8Array | string>).getReader();
  const decoder = new TextDecoder();
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      yield typeof value === "string" ? value : decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export interface UseInkyChatOptions {
  onSend: InkyOnSend;
  initialMessages?: InkyMessage[];
}

export function useInkyChat({ onSend, initialMessages = [] }: UseInkyChatOptions) {
  const [messages, setMessages] = useState<InkyMessage[]>(initialMessages);
  const [status, setStatus] = useState<InkyStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const messagesRef = useRef(messages);
  const onSendRef = useRef(onSend);

  useEffect(() => {
    messagesRef.current = messages;
    onSendRef.current = onSend;
  });
  useEffect(() => () => abortRef.current?.abort(), []);

  const patch = useCallback((id: string, fn: (m: InkyMessage) => InkyMessage) => {
    setMessages((all) => all.map((m) => (m.id === id ? fn(m) : m)));
  }, []);

  const run = useCallback(
    async (text: string, history: InkyMessage[]) => {
      const user: InkyMessage = { id: uid(), role: "user", content: text };
      const reply: InkyMessage = { id: uid(), role: "assistant", content: "", status: "streaming" };
      const controller = new AbortController();
      abortRef.current = controller;
      setError(null);
      setMessages([...history, user, reply]);
      setStatus("thinking");

      // chunks can arrive faster than the screen refreshes: collect them and write once per frame
      let buffer = "";
      let frame = 0;
      const flush = () => {
        frame = 0;
        if (!buffer) return;
        const chunk = buffer;
        buffer = "";
        patch(reply.id, (m) => ({ ...m, content: m.content + chunk }));
      };
      const schedule = () => {
        if (frame) return;
        frame = typeof requestAnimationFrame === "function" ? requestAnimationFrame(flush) : (setTimeout(flush, 16) as unknown as number);
      };

      let outcome: InkyMessage["status"] = "done";
      try {
        const stream = await onSendRef.current(text, { signal: controller.signal, history });
        for await (const chunk of toChunks(stream)) {
          if (controller.signal.aborted) break;
          if (!chunk) continue;
          buffer += chunk;
          setStatus("streaming");
          schedule();
        }
        if (controller.signal.aborted) outcome = "stopped";
      } catch (e) {
        if (controller.signal.aborted || (e instanceof DOMException && e.name === "AbortError")) outcome = "stopped";
        else {
          outcome = "error";
          setError(e instanceof Error ? e.message : "Something went wrong.");
        }
      } finally {
        if (frame) {
          if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(frame);
          else clearTimeout(frame);
        }
        flush();
        patch(reply.id, (m) => ({ ...m, status: outcome }));
        if (abortRef.current === controller) abortRef.current = null;
        setStatus("idle");
      }
    },
    [patch],
  );

  const send = useCallback(
    (text: string) => {
      const t = text.trim();
      if (!t || abortRef.current) return;
      void run(t, messagesRef.current);
    },
    [run],
  );

  const stop = useCallback(() => abortRef.current?.abort(), []);

  /** Re-ask the last question, replacing the last reply. */
  const retry = useCallback(() => {
    if (abortRef.current) return;
    const all = messagesRef.current;
    let i = all.length - 1;
    while (i >= 0 && all[i].role !== "user") i--;
    if (i < 0) return;
    void run(all[i].content, all.slice(0, i));
  }, [run]);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setMessages([]);
    setStatus("idle");
    setError(null);
  }, []);

  return { messages, status, error, send, stop, retry, reset };
}
