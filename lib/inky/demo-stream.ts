import type { InkyOnSend } from "@/registry/odiaui/components/inky/use-inky-chat";

/**
 * Scripted replies for docs, demos and tests. Swap `demoOnSend` for a real `onSend`
 * when you wire up a model.
 */

const REPLIES = {
  invoices: [
    "Here’s a quick read on this week’s invoices (sample data):",
    "",
    "- **12** issued, **9** paid, **3** pending",
    "- Average time to pay: **4.2 days**",
    "- Largest open invoice: INR 18,400, due Friday",
    "",
    "The three pending ones are under a week old, so nothing is overdue yet.",
  ].join("\n"),
  streaming: [
    "Streaming just means rendering tokens as they arrive instead of waiting for the full reply. The pattern is small:",
    "",
    "```ts",
    'const res = await fetch("/api/chat", { method: "POST", body })',
    "const reader = res.body.getReader()",
    "const decoder = new TextDecoder()",
    "",
    "while (true) {",
    "  const { done, value } = await reader.read()",
    "  if (done) break",
    "  append(decoder.decode(value))",
    "}",
    "```",
    "",
    "Each chunk goes straight into the message, so the first words appear within milliseconds.",
  ].join("\n"),
  reminder: [
    "Here’s a friendly reminder you can send as is:",
    "",
    "> Hi Sam, a quick nudge that invoice #0318 (INR 1,062.00) is due this Friday. The payment link is below if that’s easiest. Thanks so much!",
    "",
    "I can make it firmer or shorter if you’d like.",
  ].join("\n"),
  fallback: [
    "Happy to help. Here’s the short version: **start with the outcome you want**, then work backwards to the smallest step that gets you there.",
    "",
    "- Pin down who it’s for and what they should do next.",
    "- Draft the plainest version first; polish comes later.",
    "- Ship it, watch what people actually do, then adjust.",
    "",
    "Want me to turn this into a checklist you can reuse?",
  ].join("\n"),
};

export function pickReply(prompt: string): string {
  const q = prompt.toLowerCase();
  if (/invoice|week|summar/.test(q)) return REPLIES.invoices;
  if (/stream|code|token/.test(q)) return REPLIES.streaming;
  if (/remind|payment|draft|email/.test(q)) return REPLIES.reminder;
  return REPLIES.fallback;
}

function sleep(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) return reject(new DOMException("Aborted", "AbortError"));
    const t = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(t);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true },
    );
  });
}

/** Yields a scripted reply word by word, with a short "thinking" pause first. */
export async function* demoStream(prompt: string, signal?: AbortSignal): AsyncGenerator<string> {
  await sleep(1100 + Math.random() * 500, signal);
  for (const piece of pickReply(prompt).split(/(\s+)/)) {
    if (!piece) continue;
    yield piece;
    if (piece.trim()) {
      await sleep(36 + piece.length * 4 + (/[.,:;!?]$/.test(piece) ? 100 : 0) + Math.random() * 14, signal);
    }
  }
}

export const demoOnSend: InkyOnSend = (message, { signal }) => demoStream(message, signal);
