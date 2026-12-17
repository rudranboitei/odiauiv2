import { codeToHtml } from "shiki";
import { Copy } from "./copy";
import { Expand } from "./expand";

export async function Code({ code, lang = "tsx", embedded = false }: { code: string; lang?: string; embedded?: boolean }) {
  const html = await codeToHtml(code, { lang, themes: { light: "github-light", dark: "vesper" }, defaultColor: false });
  if (embedded) {
    return (
      <div className="min-w-0 text-[13px]">
        <Expand long={code.split("\n").length > 14}>
          <div className="overflow-x-auto p-4" dangerouslySetInnerHTML={{ __html: html }} />
        </Expand>
      </div>
    );
  }
  return (
    <div className="relative min-w-0 overflow-hidden rounded-xl border border-line bg-panel text-[13px]">
      <Copy text={code} />
      <Expand long={code.split("\n").length > 14}>
        <div className="overflow-x-auto p-4 pr-20" dangerouslySetInnerHTML={{ __html: html }} />
      </Expand>
    </div>
  );
}
