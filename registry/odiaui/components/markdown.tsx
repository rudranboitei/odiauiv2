"use client"

import * as React from "react"
import { CodeBlock } from "@/components/ui/chat-code-block"
import { cn } from "@/lib/utils"

// Order matters: inline code wins over everything inside it, and ** is tried before *.
const INLINE = /(`[^`]+`|\*\*.+?\*\*|\*(?![\s*])[^*]*[^\s*]\*|\[[^\]]+\]\([^)\s]+\))/g
const FENCE = /^\s*```/
const HEADING = /^(#{1,6})\s+(.*)$/
const BULLET = /^\s*[-*+]\s+/
const NUMBER = /^\s*(\d+)[.)]\s+/
const QUOTE = /^>\s?/

const startsBlock = (line: string) =>
  FENCE.test(line) || HEADING.test(line) || BULLET.test(line) || NUMBER.test(line) || QUOTE.test(line)

function inline(text: string): React.ReactNode[] {
  // split() with a capture group puts the matches at odd indexes
  return text.split(INLINE).map((part, i) => {
    if (i % 2 === 0) return part
    if (part.startsWith("`")) {
      return <code key={i} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.9em]">{part.slice(1, -1)}</code>
    }
    if (part.startsWith("**")) return <strong key={i} className="font-semibold">{inline(part.slice(2, -2))}</strong>
    if (part.startsWith("*")) return <em key={i}>{inline(part.slice(1, -1))}</em>
    const split = part.indexOf("](")
    const label = part.slice(1, split)
    const href = part.slice(split + 2, -1)
    // Replies are untrusted: never turn javascript: or data: URLs into links.
    if (!/^(https?:|mailto:)/i.test(href)) return part
    return (
      <a key={i} href={href} target="_blank" rel="noreferrer noopener" className="underline underline-offset-2">
        {inline(label)}
      </a>
    )
  })
}

function blocks(content: string): React.ReactNode[] {
  const lines = content.replace(/\r\n/g, "\n").split("\n")
  const out: React.ReactNode[] = []
  let i = 0

  const take = (pattern: RegExp) => {
    const items: string[] = []
    while (i < lines.length && pattern.test(lines[i])) items.push(lines[i++].replace(pattern, ""))
    return items
  }

  while (i < lines.length) {
    const line = lines[i]
    const key = out.length
    const heading = HEADING.exec(line)
    const number = NUMBER.exec(line)

    if (line.trim() === "") {
      i++
    } else if (FENCE.test(line)) {
      const language = line.trim().slice(3).trim()
      const code: string[] = []
      i++
      // While streaming, the closing fence may not have arrived yet.
      while (i < lines.length && !FENCE.test(lines[i])) code.push(lines[i++])
      i++
      out.push(<CodeBlock key={key} title={language || "Code"} code={code.join("\n")} />)
    } else if (heading) {
      const level = heading[1].length
      const Tag = `h${Math.min(level + 2, 6)}` as "h3" | "h4" | "h5" | "h6"
      out.push(<Tag key={key} className={cn("font-semibold", level === 1 ? "text-lg" : level === 2 ? "text-base" : "text-sm")}>{inline(heading[2])}</Tag>)
      i++
    } else if (BULLET.test(line)) {
      out.push(<ul key={key} className="list-disc space-y-1 pl-5">{take(BULLET).map((item, j) => <li key={j}>{inline(item)}</li>)}</ul>)
    } else if (number) {
      out.push(<ol key={key} start={Number(number[1])} className="list-decimal space-y-1 pl-5">{take(NUMBER).map((item, j) => <li key={j}>{inline(item)}</li>)}</ol>)
    } else if (QUOTE.test(line)) {
      out.push(<blockquote key={key} className="border-l-2 border-border pl-3 text-muted-foreground">{inline(take(QUOTE).join(" "))}</blockquote>)
    } else {
      const text = [line]
      i++
      while (i < lines.length && lines[i].trim() !== "" && !startsBlock(lines[i])) text.push(lines[i++])
      out.push(<p key={key}>{inline(text.join("\n"))}</p>)
    }
  }
  return out
}

export type MarkdownProps = Omit<React.ComponentProps<"div">, "children"> & { content: string }

/** Headings, lists, quotes, fenced code, bold, italic, inline code and links. No tables or images. */
export function Markdown({ content, className, ...props }: MarkdownProps) {
  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-3 [overflow-wrap:anywhere]", className)} {...props}>
      {blocks(content)}
    </div>
  )
}

export default Markdown;
