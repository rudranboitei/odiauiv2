import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { items } from "@/lib/registry";
import { Card } from "@/components/site/card";
import { Stage } from "@/components/site/preview";
import { Code } from "@/components/site/code";
import { CodeFiles } from "@/components/site/code-files";
import { Copy } from "@/components/site/copy";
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
  const usesUtils = files.some((f) => f.code.includes("@/lib/utils"));
  const usesButton = files.some((f) => f.code.includes("@/components/ui/button"));

  const codeBlock =
    files.length === 1 ? (
      <Code code={files[0].code} lang={fileLang(files[0].name)} title={files[0].name} />
    ) : (
      <CodeFiles
        files={files.map((f) => ({
          name: f.name,
          code: f.code,
          node: <Code code={f.code} lang={fileLang(f.name)} embedded />,
        }))}
      />
    );

  const manualSteps: { title: string; body: ReactNode }[] = [
    {
      title: "Install dependencies",
      body: <Code lang="bash" title="npm" code={`npm install ${item.deps}`} />,
    },
  ];

  if (usesUtils || usesButton) {
    manualSteps.push({
      title: "Add required helpers",
      body: (
        <p className="text-sm leading-relaxed text-muted">
          {usesUtils && (
            <>
              Add <code className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">lib/utils.ts</code> (see{" "}
              <Link className="font-medium text-fg underline" href="/docs/installation">
                Installation
              </Link>
              ).
            </>
          )}
          {usesUtils && usesButton && " "}
          {usesButton && (
            <>
              Also add the{" "}
              <Link className="font-medium text-fg underline" href="/docs/button">
                Button
              </Link>{" "}
              component.
            </>
          )}
        </p>
      ),
    });
  }

  manualSteps.push({
    title: `Copy ${files.length === 1 ? "component file" : "component files"} into ${item.target}`,
    body: codeBlock,
  });

  if (cssFile) {
    const cssImportPath = `../${item.target.replace(/\/$/, "")}/${cssFile.name}`;
    manualSteps.push({
      title: `Import ${cssFile.name} in app/globals.css`,
      body: (
        <Code
          lang="css"
          title="app/globals.css"
          code={`@import "tailwindcss";\n@import "${cssImportPath}";`}
        />
      ),
    });
  }

  const manual = (
    <ol className="space-y-6">
      {manualSteps.map((step, idx) => (
        <li key={step.title} className="relative pl-10">
          {idx < manualSteps.length - 1 && (
            <span aria-hidden className="absolute bottom-[-24px] left-[13px] top-7 w-px bg-line" />
          )}
          <span className="absolute left-0 top-0 grid size-7 place-items-center rounded-md border border-line bg-panel font-mono text-[11px] font-semibold text-fg">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <h4 className="mb-2.5 text-sm font-medium text-fg">{step.title}</h4>
          <div className="min-w-0">{step.body}</div>
        </li>
      ))}
    </ol>
  );

  const categoryHref =
    item.category === "block" ? "/blocks" : item.category === "template" ? "/templates" : "/components";
  const categoryName =
    item.category === "block" ? "Blocks" : item.category === "template" ? "Templates" : "Components";

  const idx = items.indexOf(item);
  const prevItem = items[(idx - 1 + items.length) % items.length];
  const nextItem = items[(idx + 1) % items.length];
  const moreInCategory = items.filter((i) => i.category === item.category && i.slug !== slug).slice(0, 3);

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
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Monospace breadcrumb & quick pager */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-xs text-muted">
        <div className="flex items-center gap-1.5">
          <Link href="/" className="hover:text-fg">home</Link>
          <span aria-hidden>/</span>
          <Link href={categoryHref} className="hover:text-fg">{categoryName.toLowerCase()}</Link>
          <span aria-hidden>/</span>
          <span className="font-medium text-fg">{item.slug}</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href={`/docs/${prevItem.slug}`} className="hover:text-fg">← {prevItem.title}</Link>
          <Link href={`/docs/${nextItem.slug}`} className="hover:text-fg">{nextItem.title} →</Link>
        </div>
      </nav>

      {/* Header */}
      <header className="space-y-3 px-1">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[30px]">{item.title}</h1>
          <div className="flex flex-wrap items-center gap-1.5">
            {item.tags.map((t) => (
              <span
                key={t}
                className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[10.5px] text-muted"
              >
                {t.toLowerCase()}
              </span>
            ))}
          </div>
        </div>
        <p className="max-w-[660px] text-[15px] leading-relaxed text-muted">{item.text}</p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Copy
            label="Copy CLI"
            text={`npx shadcn@latest add https://odiaui.xyz/r/${slug}.json`}
          />
          {item.fullPreview && <FullPreviewActions slug={item.slug} title={item.title} />}
        </div>
      </header>

      {/* Preview & Code Card */}
      <Card>
        <Tabs
          tabs={[
            { label: "preview", node: <Stage>{item.preview}</Stage> },
            { label: `code (${files.length})`, node: codeBlock },
          ]}
          right={item.fullPreview ? <FullPreviewActions slug={item.slug} title={item.title} /> : undefined}
        />
      </Card>

      {/* Installation Card */}
      <Card>
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-semibold tracking-[-0.015em] text-fg">Installation</h2>
          <span className="rounded border border-line bg-panel px-2 py-0.5 font-mono text-[11px] text-muted">
            {item.target}
          </span>
        </div>
        <Tabs
          tabs={[
            { label: "cli", node: <Command args={`add https://odiaui.xyz/r/${slug}.json`} /> },
            { label: "manual", node: manual },
          ]}
        />
      </Card>

      {/* Usage Card */}
      <Card>
        <h2 className="mb-4 text-base font-semibold tracking-[-0.015em] text-fg">Usage</h2>
        <Code title="example.tsx" code={item.usage} />
      </Card>

      {/* Props Reference Card */}
      {item.props && (
        <Card>
          <div className="mb-4 flex items-baseline justify-between gap-2">
            <h2 className="text-base font-semibold tracking-[-0.015em] text-fg">Props</h2>
            <span className="font-mono text-xs text-muted">{item.props.length} props</span>
          </div>

          <div className="hidden overflow-x-auto rounded-lg border border-line sm:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-panel font-mono text-[11px] text-muted">
                <tr>
                  <th className="px-4 py-2.5 font-medium">prop</th>
                  <th className="px-4 py-2.5 font-medium">type</th>
                  <th className="px-4 py-2.5 font-medium">default</th>
                  <th className="px-4 py-2.5 font-medium">description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {item.props.map((p) => (
                  <tr key={p.name} className="align-top transition-colors hover:bg-panel/40">
                    <td className="px-4 py-3 font-mono text-[12.5px] font-medium text-fg whitespace-nowrap">
                      {p.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-[12px] text-muted">
                      <span className="inline-block rounded border border-line bg-panel px-1.5 py-0.5">{p.type}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-[12px] text-muted whitespace-nowrap">{p.default}</td>
                    <td className="px-4 py-3 text-[13.5px] leading-relaxed text-muted">{p.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-line rounded-lg border border-line sm:hidden">
            {item.props.map((p) => (
              <div key={p.name} className="space-y-1.5 p-3.5 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-[13px] font-semibold text-fg">{p.name}</span>
                  <span className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-[11px] text-muted">
                    {p.default !== "—" ? `default: ${p.default}` : "required"}
                  </span>
                </div>
                <p className="font-mono text-[12px] text-muted break-words">{p.type}</p>
                <p className="text-[13px] text-muted">{p.desc}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Prev / Next Cards */}
      <nav className="grid gap-5 sm:grid-cols-2">
        <div className="relative mb-1.5 ml-1">
          <div
            aria-hidden
            className="bg-arch-hatch pointer-events-none absolute -bottom-[4px] -left-[4px] right-[4px] top-[4px] rounded-[10px] border border-line"
          />
          <Link
            href={`/docs/${prevItem.slug}`}
            className="group relative z-[1] block rounded-[10px] border border-line bg-surface p-4 transition-colors hover:border-fg/35"
          >
            <span className="font-mono text-[11px] text-muted">← previous</span>
            <span className="mt-1 block text-sm font-semibold text-fg group-hover:underline">{prevItem.title}</span>
          </Link>
        </div>
        <div className="relative mb-1.5 ml-1">
          <div
            aria-hidden
            className="bg-arch-hatch pointer-events-none absolute -bottom-[4px] -left-[4px] right-[4px] top-[4px] rounded-[10px] border border-line"
          />
          <Link
            href={`/docs/${nextItem.slug}`}
            className="group relative z-[1] block rounded-[10px] border border-line bg-surface p-4 text-right transition-colors hover:border-fg/35"
          >
            <span className="font-mono text-[11px] text-muted">next →</span>
            <span className="mt-1 block text-sm font-semibold text-fg group-hover:underline">{nextItem.title}</span>
          </Link>
        </div>
      </nav>

      {/* Compact related section */}
      {moreInCategory.length > 0 && (
        <section className="space-y-3 pt-1">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-muted">
              More in {categoryName}
            </h2>
            <Link href={categoryHref} className="font-mono text-xs text-muted hover:text-fg hover:underline">
              browse all →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {moreInCategory.map((rel) => (
              <div key={rel.slug} className="relative mb-1.5 ml-1">
                <div
                  aria-hidden
                  className="bg-arch-hatch pointer-events-none absolute -bottom-[4px] -left-[4px] right-[4px] top-[4px] rounded-[10px] border border-line"
                />
                <Link
                  href={`/docs/${rel.slug}`}
                  className="group relative z-[1] block h-full rounded-[10px] border border-line bg-surface p-4 transition-colors hover:border-fg/35"
                >
                  <h3 className="text-sm font-semibold text-fg group-hover:underline">{rel.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{rel.text}</p>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
