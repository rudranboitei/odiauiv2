import { codeToHtml } from "shiki";
import { Copy } from "./copy";
import { Expand } from "./expand";

export async function Code({ code, lang = "tsx" }: { code: string; lang?: string }) {
  const html = await codeToHtml(code, { lang, themes: { light: "github-light", dark: "vesper" }, defaultColor: false });
  return (
    <div className="relative min-w-0 overflow-hidden rounded-xl border border-line bg-panel text-[13px]">
      <Copy text={code} />
      <Expand long={code.split("\n").length > 14}>
        <div className="overflow-x-auto p-4 pr-20" dangerouslySetInnerHTML={{ __html: html }} />
      </Expand>
    </div>
  );
}
