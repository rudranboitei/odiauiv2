import { Fragment, type ReactNode } from "react";

/**
 * A small renderer for streaming replies: paragraphs, lists, quotes, fenced code, **bold** and `code`.
 *
 * It tolerates half-finished input (an open code fence, an unclosed **), because it runs on
 * every chunk. Every word is wrapped in `<span data-ink-word>`: the runner follows the last one,
 * and the CSS fade-in only plays for words that are new.
 *
 * Need full markdown (tables, links, images)? Pass your own `renderMessage` to InkyChat, for example
 * react-markdown, and keep `data-ink-word` on the last element so the runner has something to follow.
 */

type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; lines: string[] };

export function parseBlocks(content: string): Block[] {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") {
      i++;
    } else if (line.trimStart().startsWith("```")) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trimStart().startsWith("```")) code.push(lines[i++]);
      i++; // closing fence (or end of input while streaming)
      blocks.push({ type: "code", lines: code });
    } else if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ""));
      blocks.push({ type: "ul", items });
    } else if (line.startsWith(">")) {
      const q: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) q.push(lines[i++].replace(/^>\s?/, ""));
      blocks.push({ type: "quote", text: q.join(" ") });
    } else {
      const p: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !lines[i].trimStart().startsWith("```") &&
        !/^\s*[-*]\s+/.test(lines[i]) &&
        !lines[i].startsWith(">")
      )
        p.push(lines[i++]);
      blocks.push({ type: "p", text: p.join(" ") });
    }
  }
  return blocks;
}

function Words({ text, bold, code }: { text: string; bold: boolean; code: boolean }) {
  const parts = text.split(/(\s+)/);
  return (
    <>
      {parts.map((part, i) =>
        part === "" ? null : /^\s+$/.test(part) ? (
          " "
        ) : (
          <span
            key={i}
            data-ink-word=""
            className={
              "inky-word" +
              (bold ? " font-semibold" : "") +
              (code ? " rounded bg-inky-soft px-1 font-mono text-[0.9em]" : "")
            }
          >
            {part}
          </span>
        ),
      )}
    </>
  );
}

function Inline({ text }: { text: string }) {
  // split on backticks first (odd segments are code), then on ** (odd segments are bold)
  const byCode = text.split("`");
  return (
    <>
      {byCode.map((seg, ci) =>
        ci % 2 === 1 ? (
          <Words key={`c${ci}`} text={seg} bold={false} code />
        ) : (
          <Fragment key={`c${ci}`}>
            {seg.split("**").map((s, bi) => (
              <Words key={`b${bi}`} text={s} bold={bi % 2 === 1} code={false} />
            ))}
          </Fragment>
        ),
      )}
    </>
  );
}

export function InkyMarkdown({ content }: { content: string }): ReactNode {
  return (
    <>
      {parseBlocks(content).map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className="mb-3 last:mb-0">
                <Inline text={b.text} />
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="mb-3 list-disc space-y-1 pl-5 last:mb-0">
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} />
                  </li>
                ))}
              </ul>
            );
          case "quote":
            return (
              <blockquote key={i} className="mb-3 border-l-[3px] border-inky-ink py-0.5 pl-3.5 opacity-85 last:mb-0">
                <Inline text={b.text} />
              </blockquote>
            );
          case "code":
            return (
              <pre
                key={i}
                className="mb-3 overflow-x-auto rounded-2xl border border-inky-line bg-inky-soft px-4 py-3.5 font-mono text-[12.5px] leading-[1.65] last:mb-0"
              >
                <code>
                  {b.lines.map((l, j) => (
                    <span key={j} data-ink-word="" className="inky-word block min-h-[1.65em] w-fit whitespace-pre">
                      {l}
                    </span>
                  ))}
                </code>
              </pre>
            );
        }
      })}
    </>
  );
}

export default InkyMarkdown;
