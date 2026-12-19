"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

export type CodeTab = { label: string; code: string };

const TOKEN =
  /(\/\/.*|^\s*#.*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(import|from|const|await|async|new|return|require|use|def|echo|func|package|var|let|export|curl|npm|bun|pip|composer|go|get|install|add|public|static|class|void|true|false|None|null|nil)\b|(\b\d[\d_]*(?:\.\d+)?\b)/gm;

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of code.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push(code.slice(last, i));
    const cls = m[1] ? "text-neutral-500" : m[2] ? "text-[#b4cc82]" : m[3] ? "text-[#dcc08a]" : "text-[#9fd3c7]";
    out.push(
      <span key={k++} className={cls}>
        {m[0]}
      </span>,
    );
    last = i + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function CodeBlock({ tabs, className = "" }: { tabs: CodeTab[]; className?: string }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const uid = useId();
  const current = tabs[active];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className={`overflow-hidden rounded-2xl bg-neutral-950 text-left text-white ${className}`}>
      <div className="flex items-center justify-between border-b border-white/10 pl-2 pr-3">
        <div role="tablist" className="flex gap-1 overflow-x-auto">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              role="tab"
              type="button"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`relative whitespace-nowrap px-3.5 py-3.5 text-sm font-medium transition-colors ${
                i === active ? "text-white" : "text-white/50 hover:text-white/80"
              }`}
            >
              {t.label}
              {i === active && (
                <motion.span
                  layoutId={`${uid}-tab`}
                  className="absolute inset-x-3 bottom-0 h-px bg-[#97b16f]"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copy}
          className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.pre
          key={current.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.75] text-white/85"
        >
          <code>{highlight(current.code)}</code>
        </motion.pre>
      </AnimatePresence>
    </div>
  );
}
