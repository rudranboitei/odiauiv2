import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { items } from "@/lib/registry";
import Link from "next/link";
import { Preview, Stage } from "@/components/site/preview";
import { Code } from "@/components/site/code";
import { CodeFiles } from "@/components/site/code-files";
import { Command } from "@/components/site/install";
import { Tabs } from "@/components/site/tabs";
import { FullPreviewActions } from "@/components/site/full-preview";
import { SITE_URL, createMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => items.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = items.find((i) => i.slug === slug);
  if (!item) return {};
  return createMetadata({
    title: item.title,
    description: item.text,
    path: `/docs/${slug}`,
    keywords: [item.title, ...item.tags, "React", "shadcn", "odiaui"],
  });
}

async function readSource(source: string) {
  const fullPath = path.join(process.cwd(), "registry", "odiaui", source);
  const info = await stat(fullPath);
  if (info.isFile()) {
    return [{ name: path.basename(fullPath), code: await readFile(fullPath, "utf8") }];
  }
  const names = (await readdir(fullPath)).filter(
    (f) => f.endsWith(".ts") || f.endsWith(".tsx") || f.endsWith(".css"),
  );
  const ordered = names.sort((a, b) => (a === "index.ts" ? -1 : b === "index.ts" ? 1 : a.localeCompare(b)));
  return Promise.all(ordered.map(async (name) => ({ name, code: await readFile(path.join(fullPath, name), "utf8") })));
}

function fileLang(name: string) {
  if (name.endsWith(".css")) return "css";
  if (name.endsWith(".ts")) return "ts";
  return "tsx";
}

export default async function Doc({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = items.find((i) => i.slug === slug);
  if (!item) notFound();
  const files = await readSource(item.source);
  const cssFile = files.find((f) => f.name.endsWith(".css"));
  const codeBlock =
    files.length === 1
      ? <Code code={files[0].code} lang={fileLang(files[0].name)} />
      : (
        <CodeFiles
          files={files.map((f) => ({
            name: f.name,
            code: f.code,
            node: <Code code={f.code} lang={fileLang(f.name)} embedded />,
          }))}
        />
      );
  const manual = (
    <div className="min-w-0 space-y-3">
      <p>1. Install the dependencies.</p>
      <Code lang="bash" code={`npm install ${item.deps}`} />
      <p>2. Add <code>lib/utils.ts</code> (see <a className="underline" href="/docs/installation">Installation</a>).{slug === "signature" && <> Also add the <a className="underline" href="/docs/button">Button</a> component.</>}</p>
      <p>3. Copy {files.length === 1 ? <>this into <code>{item.target}</code>.</> : <>these files into <code>{item.target}</code>.</>}</p>
      {cssFile && (
        <p>4. Import <code>{item.target}{cssFile.name}</code> in <code>app/globals.css</code> after <code>@import &quot;tailwindcss&quot;;</code>.</p>
      )}
      {codeBlock}
    </div>
  );
  const categoryHref = item.category === "block" ? "/blocks" : item.category === "template" ? "/templates" : "/components";
  const categoryName = item.category === "block" ? "Blocks" : item.category === "template" ? "Templates" : "Components";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: item.title,
        description: item.text,
        programmingLanguage: "TypeScript",
        runtimePlatform: "React",
        url: `${SITE_URL}/docs/${slug}`,
        author: { "@type": "Person", name: "Rudran Boitei", url: "https://github.com/rudranboitei" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: categoryName, item: `${SITE_URL}${categoryHref}` },
          { "@type": "ListItem", position: 3, name: item.title, item: `${SITE_URL}/docs/${slug}` },
        ],
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="space-y-10 px-5 pb-10 pt-[76px] sm:px-9">
        <div>
          <h1 className="text-lg font-medium">{item.title}</h1>
          <p className="text-muted">{item.text}</p>
        </div>
        <Tabs
          tabs={[{ label: "Preview", node: <Stage>{item.preview}</Stage> }, { label: "Code", node: codeBlock }]}
          right={item.fullPreview ? <FullPreviewActions slug={item.slug} title={item.title} /> : undefined}
        />
        <section>
          <h3 className="mb-3 text-lg font-medium">Installation</h3>
          <Tabs tabs={[
            { label: "Command", node: <Command args={`add https://odiaui.xyz/r/${slug}.json`} /> },
            { label: "Manual", node: manual },
          ]} />
        </section>
        <section>
          <h3 className="mb-3 text-lg font-medium">Usage</h3>
          <Code code={item.usage} />
        </section>
        {item.props && (
          <section>
            <h3 className="mb-3 text-lg font-medium">Props</h3>
            <div className="hidden overflow-x-auto border border-line sm:block">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-line bg-panel text-muted">
                  <tr>
                    <th className="px-3 py-2 font-medium">Prop</th>
                    <th className="px-3 py-2 font-medium">Type</th>
                    <th className="px-3 py-2 font-medium">Default</th>
                    <th className="px-3 py-2 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {item.props.map((p) => (
                    <tr key={p.name} className="border-b border-line last:border-b-0 align-top">
                      <td className="px-3 py-2 font-mono text-[13px]">{p.name}</td>
                      <td className="px-3 py-2 font-mono text-[13px] text-muted whitespace-nowrap">{p.type}</td>
                      <td className="px-3 py-2 font-mono text-[13px] text-muted">{p.default}</td>
                      <td className="px-3 py-2 text-muted">{p.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="divide-y divide-line border border-line sm:hidden">
              {item.props.map((p) => (
                <div key={p.name} className="space-y-1.5 p-3 text-sm">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-mono text-[13px] font-medium">{p.name}</span>
                    <span className="font-mono text-[12px] text-muted">{p.default !== "—" ? `default: ${p.default}` : "required"}</span>
                  </div>
                  <p className="font-mono text-[12px] text-muted break-words">{p.type}</p>
                  <p className="text-muted">{p.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <nav className="flex flex-wrap justify-between gap-3">
          {[["Previous", -1], ["Next", 1]].map(([label, step]) => {
            const other = items[(items.indexOf(item) + Number(step) + items.length) % items.length];
            return <Link key={label} href={`/docs/${other.slug}`} className="text-muted hover:text-fg">{label}: {other.title}</Link>;
          })}
        </nav>
      </div>
      <h3 className="border-y border-line px-5 py-4 sm:px-9">Related</h3>
      {items.filter((i) => i.slug !== slug).map((i) => <Preview key={i.slug} item={i} />)}
    </div>
  );
}
