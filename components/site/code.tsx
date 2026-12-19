import { codeToHtml } from "shiki";
import { Copy } from "./copy";
import { Expand } from "./expand";

export function MacDots() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5" aria-hidden>
      <span className="size-2.5 rounded-full bg-[#ff5f57] ring-1 ring-black/15 dark:ring-white/10" />
      <span className="size-2.5 rounded-full bg-[#febc2e] ring-1 ring-black/15 dark:ring-white/10" />
      <span className="size-2.5 rounded-full bg-[#28c840] ring-1 ring-black/15 dark:ring-white/10" />
    </span>
  );
}

export async function Code({
  code,
  lang = "tsx",
  embedded = false,
  title,
}: {
  code: string;
  lang?: string;
  embedded?: boolean;
  title?: string;
}) {
  const html = await codeToHtml(code, { lang, themes: { light: "github-light", dark: "vesper" }, defaultColor: false });
  if (embedded) {
    return (
      <div className="min-w-0 bg-surface text-[13px] leading-relaxed">
        <Expand long={code.split("\n").length > 16}>
          <div className="overflow-x-auto p-4 sm:p-5" dangerouslySetInnerHTML={{ __html: html }} />
        </Expand>
      </div>
    );
  }
  return (
    <div className="relative mb-1.5 ml-1 min-w-0">
      <div
        aria-hidden
        className="bg-arch-hatch pointer-events-none absolute -bottom-[4px] -left-[4px] right-[4px] top-[4px] rounded-[10px] border border-line"
      />
      <div className="relative z-[1] min-w-0 overflow-hidden rounded-[10px] border border-line bg-surface text-[13px] leading-relaxed">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-panel/70 px-3.5 py-2">
          <div className="flex min-w-0 items-center gap-3">
            <MacDots />
            <span className="h-3 w-px bg-line" aria-hidden />
            <span className="truncate font-mono text-[11px] text-muted-foreground">{title ?? lang}</span>
          </div>
          <Copy text={code} />
        </div>
        <Expand long={code.split("\n").length > 16}>
          <div className="overflow-x-auto p-4 sm:p-5" dangerouslySetInnerHTML={{ __html: html }} />
        </Expand>
      </div>
    </div>
  );
}
