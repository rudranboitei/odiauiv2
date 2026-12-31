import { codeToHtml } from "shiki";
import { FileCode2, Terminal } from "lucide-react";
import { Copy } from "./copy";
import { Expand } from "./expand";

export async function Code({
  code,
  lang = "tsx",
  embedded = false,
  hideCopy = false,
  title,
}: {
  code: string;
  lang?: string;
  embedded?: boolean;
  hideCopy?: boolean;
  title?: string;
}) {
  const html = await codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "vesper" },
    defaultColor: false,
  });

  if (embedded) {
    return (
      <div className="relative min-w-0 bg-surface text-[12.5px] leading-[1.65]">
        {!hideCopy && (
          <div className="absolute right-3 top-3 z-10">
            <Copy text={code} />
          </div>
        )}
        <Expand long={code.split("\n").length > 20}>
          <div
            className={`overflow-x-auto p-4 ${hideCopy ? "" : "pr-20 sm:pr-24"} sm:p-4`}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </Expand>
      </div>
    );
  }

  const isBash = lang === "bash" || lang === "sh" || lang === "shell";

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface text-[13px] leading-[1.65]">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-panel/45 px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2 text-muted-foreground">
          {isBash ? <Terminal className="size-3.5 shrink-0" /> : <FileCode2 className="size-3.5 shrink-0" />}
          <span className="truncate font-mono text-xs text-fg/85">{title ?? lang}</span>
        </div>
        <Copy text={code} />
      </div>
      <Expand long={code.split("\n").length > 20}>
        <div className="overflow-x-auto p-4 sm:p-5" dangerouslySetInnerHTML={{ __html: html }} />
      </Expand>
    </div>
  );
}
