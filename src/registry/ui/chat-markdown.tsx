"use client";
import * as React from "react";
import { Check, Copy } from "lucide-react";
import { createHighlighterCoreSync, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import bash from "shiki/langs/bash.mjs";
import css from "shiki/langs/css.mjs";
import html from "shiki/langs/html.mjs";
import js from "shiki/langs/javascript.mjs";
import json from "shiki/langs/json.mjs";
import jsx from "shiki/langs/jsx.mjs";
import md from "shiki/langs/markdown.mjs";
import py from "shiki/langs/python.mjs";
import ts from "shiki/langs/typescript.mjs";
import tsx from "shiki/langs/tsx.mjs";
import githubDark from "shiki/themes/github-dark-default.mjs";
import githubLight from "shiki/themes/github-light.mjs";
import { cn } from "@/lib/utils";

/** Created on first use, so importing this file costs nothing until a code block renders. */
let highlighter: HighlighterCore | null = null;
function getHighlighter() {
  highlighter ??= createHighlighterCoreSync({
    themes: [githubLight, githubDark],
    langs: [ts, tsx, js, jsx, json, bash, css, html, py, md],
    engine: createJavaScriptRegexEngine(),
  });
  return highlighter;
}

/** Copy text and flip `copied` for a moment. Safe if the clipboard is blocked. */
function useCopyToClipboard(resetMs = 1500) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = React.useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        return;
      }
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), resetMs);
    },
    [resetMs],
  );
  return { copied, copy };
}

/** Only allow links that cannot run script. */
const safeHref = (href: string) => (/^(https?:|mailto:|\/|#)/i.test(href) ? href : undefined);

function inline(s: string): React.ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g).map((p, i) => {
    if (p.length > 4 && p.startsWith("**") && p.endsWith("**")) return <strong key={i} className="font-semibold">{p.slice(2, -2)}</strong>;
    if (p.length > 2 && p.startsWith("`") && p.endsWith("`")) return <code key={i} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.85em]">{p.slice(1, -1)}</code>;
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(p);
    if (link) {
      const href = safeHref(link[2]);
      return href
        ? <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-foreground">{link[1]}</a>
        : link[1];
    }
    return p;
  });
}

function TextBlock({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let list: string[] = [];
  let ordered = false;
  const flush = () => {
    if (!list.length) return;
    const Tag = ordered ? "ol" : "ul";
    nodes.push(
      <Tag key={nodes.length} className={cn("space-y-1.5 pl-5", ordered ? "list-decimal" : "list-disc")}>
        {list.map((l, i) => <li key={i} className="pl-1">{inline(l)}</li>)}
      </Tag>,
    );
    list = [];
  };
  for (const line of text.split("\n")) {
    const l = line.trim();
    const ul = /^[-*] (.*)/.exec(l);
    const ol = /^\d+\. (.*)/.exec(l);
    if (ul || ol) {
      const isOrd = !!ol;
      if (list.length && isOrd !== ordered) flush();
      ordered = isOrd;
      list.push((ul ?? ol)![1]);
      continue;
    }
    flush();
    if (!l) continue;
    const h = /^(#{1,3}) (.*)/.exec(l);
    nodes.push(
      h ? (
        <h3 key={nodes.length} className={cn("pt-1 font-semibold", h[1].length === 1 ? "text-xl" : "text-base")}>{inline(h[2])}</h3>
      ) : l.startsWith("> ") ? (
        <blockquote key={nodes.length} className="border-l-2 pl-3 text-muted-foreground">{inline(l.slice(2))}</blockquote>
      ) : (
        <p key={nodes.length}>{inline(l)}</p>
      ),
    );
  }
  flush();
  return <>{nodes}</>;
}

type ChatCodeBlockProps = { language?: string; code: string; className?: string };

/** Syntax-highlighted code with a copy button. Switches theme with the `dark` class. */
function ChatCodeBlock({ language = "", code, className }: ChatCodeBlockProps) {
  const { copied, copy } = useCopyToClipboard();
  const rendered = React.useMemo(() => {
    try {
      const h = getHighlighter();
      const lang = language && h.getLoadedLanguages().includes(language) ? language : "text";
      return {
        light: h.codeToHtml(code, { lang, theme: "github-light" }),
        dark: h.codeToHtml(code, { lang, theme: "github-dark-default" }),
      };
    } catch {
      return null;
    }
  }, [code, language]);
  return (
    <div className={cn("overflow-hidden rounded-2xl border bg-muted/50", className)}>
      <div className="flex items-center justify-between border-b px-3.5 py-1.5 text-xs text-muted-foreground">
        <span>{language || "code"}</span>
        <button type="button" onClick={() => copy(code)} className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="overflow-x-auto p-3.5 font-mono text-[13px] leading-6 [&_pre]:!m-0 [&_pre]:!bg-transparent [&_pre]:!p-0">
        {rendered ? (
          <>
            <div className="dark:hidden" dangerouslySetInnerHTML={{ __html: rendered.light }} />
            <div className="hidden dark:block" dangerouslySetInnerHTML={{ __html: rendered.dark }} />
          </>
        ) : (
          <pre><code>{code}</code></pre>
        )}
      </div>
    </div>
  );
}

const FENCE = "`".repeat(3);

type ChatMarkdownProps = { source: string; className?: string };

/**
 * A small markdown renderer for chat: paragraphs, headings, lists, quotes, bold,
 * inline code, safe links and fenced code. It tolerates half-streamed input,
 * so an unclosed code fence renders as code while the reply is still arriving.
 */
function ChatMarkdown({ source, className }: ChatMarkdownProps) {
  return (
    <div className={cn("space-y-3 text-[15px] leading-7", className)}>
      {source.split(FENCE).map((part, i) => {
        if (i % 2 === 0) return <TextBlock key={i} text={part} />;
        const nl = part.indexOf("\n");
        const language = (nl === -1 ? part : part.slice(0, nl)).trim();
        const code = nl === -1 ? "" : part.slice(nl + 1).replace(/\n$/, "");
        return <ChatCodeBlock key={i} language={language} code={code} />;
      })}
    </div>
  );
}

export { ChatMarkdown, ChatCodeBlock, useCopyToClipboard };
export type { ChatMarkdownProps, ChatCodeBlockProps };
