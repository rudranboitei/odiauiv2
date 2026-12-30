import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight, Info } from "lucide-react";
import { items } from "@/lib/registry";
import { Stage } from "@/components/site/preview";
import { Code } from "@/components/site/code";
import { CodeFiles } from "@/components/site/code-files";
import { Command } from "@/components/site/install";
import { ShowcasePanel, Tabs } from "@/components/site/tabs";
import { FullPreviewActions } from "@/components/site/full-preview";
import { CopyPageButton } from "@/components/site/copy-page";
import { PageWithToc, type TocEntry } from "@/components/site/toc";
import { AUTHOR_NAME, AUTHOR_URL, REPO_URL, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";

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
    type: "article",
    keywords: [item.title, `React ${item.category}`, ...item.tags, "React", "Tailwind CSS", "shadcn", "odiaui"],
  });
}

async function collectFiles(dir: string, prefix = ""): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...(await collectFiles(path.join(dir, entry.name), rel)));
    } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx") || entry.name.endsWith(".css")) {
      results.push(rel);
    }
  }
  return results;
}

async function readSource(source: string) {
  const fullPath = path.join(process.cwd(), "registry", "odiaui", source);
  const info = await stat(fullPath);
  if (info.isFile()) {
    return [{ name: path.basename(fullPath), code: await readFile(fullPath, "utf8") }];
  }
  const names = await collectFiles(fullPath);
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

  const files = (
    await Promise.all([item.source, ...(item.extraSources ?? [])].map((source) => readSource(source)))
  ).flat();
  const cssFile = files.find((f) => f.name.endsWith(".css"));
  const usesUtils = files.some((f) => f.code.includes("@/lib/utils"));
  const usesButton = files.some((f) => f.code.includes("@/components/ui/button"));

  const embeddedCodeBlock =
    files.length === 1 ? (
      <Code code={files[0].code} lang={fileLang(files[0].name)} embedded />
    ) : (
      <CodeFiles
        embedded
        files={files.map((f) => ({
          name: f.name,
          code: f.code,
          node: <Code code={f.code} lang={fileLang(f.name)} embedded />,
        }))}
      />
    );

  const manualCodeBlock =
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
        <p className="text-sm leading-relaxed text-muted-foreground">
          {usesUtils && (
            <>
              Add{" "}
              <code className="rounded-md border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">
                lib/utils.ts
              </code>{" "}
              (see{" "}
              <Link className="font-medium text-fg underline underline-offset-4" href="/docs/installation">
                Installation
              </Link>
              ).
            </>
          )}
          {usesUtils && usesButton && " "}
          {usesButton && (
            <>
              Also add the{" "}
              <Link className="font-medium text-fg underline underline-offset-4" href="/docs/button">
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
    body: manualCodeBlock,
  });

  if (cssFile) {
    const cssImportPath = item.cssImport ?? `../${item.target.replace(/\/$/, "")}/${cssFile.name}`;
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
    <ol className="space-y-6 pt-1">
      {manualSteps.map((step, idx) => (
        <li key={step.title} className="relative pl-10">
          {idx < manualSteps.length - 1 && (
            <span aria-hidden className="absolute bottom-[-24px] left-[13px] top-7 w-px bg-line" />
          )}
          <span className="absolute left-0 top-0 grid size-7 place-items-center rounded-lg border border-line bg-panel font-mono text-[11px] font-semibold text-fg">
            {idx + 1}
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

  const cliCommand = `npx shadcn@latest add https://odiaui.xyz/r/${slug}.json`;
  const markdownSummary = [
    `# ${item.title}`,
    "",
    item.text,
    "",
    `## Installation`,
    "```bash",
    cliCommand,
    "```",
    "",
    `## Usage`,
    "```tsx",
    item.usage,
    "```",
  ].join("\n");

  const aiPrompt = [
    `Install and integrate the "${item.title}" component from odiaui into my React / Next.js project.`,
    "",
    `Description: ${item.text}`,
    `Install command: ${cliCommand}`,
    `Dependencies: ${item.deps}`,
    `Target path: ${item.target}`,
    "",
    "Usage example:",
    "```tsx",
    item.usage,
    "```",
    ...(item.props
      ? [
          "",
          "Props:",
          ...item.props.map((p) => `- ${p.name} (${p.type}, default: ${p.default}): ${p.desc}`),
        ]
      : []),
  ].join("\n");

  const depList = item.deps.split(/\s+/).filter(Boolean);

  const toc: TocEntry[] = [
    { id: "preview", label: "1. Preview & code" },
    { id: "installation", label: "2. Installation" },
    { id: "usage", label: "3. Usage" },
    ...(item.props ? [{ id: "props", label: "4. Props" }] : []),
    ...(moreInCategory.length > 0
      ? [{ id: "related", label: `${item.props ? 5 : 4}. Related` }]
      : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: item.title,
        description: item.text,
        codeRepository: REPO_URL,
        license: "https://opensource.org/licenses/MIT",
        programmingLanguage: ["TypeScript", "TSX"],
        runtimePlatform: "React",
        keywords: item.tags.join(", "),
        url: `${SITE_URL}/docs/${slug}`,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
        author: { "@type": "Person", name: AUTHOR_NAME, url: AUTHOR_URL },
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
    <PageWithToc
      toc={toc}
      ctaTitle="Built for production"
      ctaBody="Copy-paste source directly into your repo with zero runtime lock-in."
      ctaHref={categoryHref}
      ctaLabel={`Browse all ${categoryName.toLowerCase()}`}
    >
      <div className="space-y-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-fg">
            Docs
          </Link>
          <ChevronRight className="size-3.5 shrink-0 opacity-60" />
          <Link href={categoryHref} className="transition-colors hover:text-fg">
            {categoryName}
          </Link>
          <ChevronRight className="size-3.5 shrink-0 opacity-60" />
          <span className="truncate font-medium text-fg">{item.title}</span>
        </nav>

        {/* Hero Header */}
        <header className="space-y-4">
          <div className="space-y-2.5">
            <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{item.title}</h1>
            <p className="max-w-[660px] text-[15.5px] leading-relaxed text-muted-foreground sm:text-base">
              {item.text}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>{categoryName}</span>
              <span aria-hidden>·</span>
              <span>
                {files.length} {files.length === 1 ? "file" : "files"}
              </span>
              {depList.length > 0 && (
                <>
                  <span aria-hidden>·</span>
                  <span className="font-mono text-[11px]">{depList.slice(0, 3).join(", ")}</span>
                </>
              )}
              <span aria-hidden>·</span>
              <span>MIT</span>
            </div>

            <CopyPageButton
              title={item.title}
              description={item.text}
              cliCommand={cliCommand}
              markdown={markdownSummary}
              aiPrompt={aiPrompt}
              registryUrl={`/r/${slug}.json`}
            />
          </div>
        </header>

        {/* Quick CLI Bar (matches screenshot) */}
        <Command
          args={`add https://odiaui.xyz/r/${slug}.json`}
          helperText="Target:"
          helperHref="#installation"
          helperLinkLabel={item.target}
        />

        {item.note && (
          <div className="flex gap-3 rounded-xl border border-line bg-surface px-4 py-3.5 text-[13.5px] leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0 text-accent" />
            <div className="min-w-0">{item.note}</div>
          </div>
        )}

        {/* Preview & Code Showcase */}
        <section id="preview" className="scroll-mt-24">
          <ShowcasePanel
            preview={<Stage flush>{item.preview}</Stage>}
            code={embeddedCodeBlock}
            codeCount={files.length}
            right={item.fullPreview ? <FullPreviewActions slug={item.slug} title={item.title} compact /> : undefined}
          />
        </section>

        {/* Installation Section */}
        <section id="installation" className="scroll-mt-24 space-y-4 pt-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-semibold tracking-tight text-fg">Installation</h2>
            <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-xs text-muted-foreground">
              {item.target}
            </span>
          </div>
          <Tabs
            tabs={[
              { label: "CLI", node: <Command args={`add https://odiaui.xyz/r/${slug}.json`} /> },
              { label: "Manual", node: manual },
            ]}
          />
        </section>

        {/* Usage Section */}
        <section id="usage" className="scroll-mt-24 space-y-4 pt-2">
          <h2 className="text-xl font-semibold tracking-tight text-fg">Usage</h2>
          <Code title="example.tsx" code={item.usage} />
        </section>

        {/* Props Reference Section */}
        {item.props && (
          <section id="props" className="scroll-mt-24 space-y-4 pt-2">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-xl font-semibold tracking-tight text-fg">Props</h2>
              <span className="font-mono text-xs text-muted-foreground">{item.props.length} props</span>
            </div>

            <div className="hidden overflow-x-auto rounded-xl border border-line bg-surface sm:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-panel/45 text-xs text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-medium">Prop</th>
                    <th className="px-4 py-3 font-medium">Type</th>
                    <th className="px-4 py-3 font-medium">Default</th>
                    <th className="px-4 py-3 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {item.props.map((p) => (
                    <tr key={p.name} className="align-top transition-colors hover:bg-panel/35">
                      <td className="px-4 py-3 font-mono text-[12.5px] font-medium whitespace-nowrap text-fg">
                        {p.name}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                        <span className="inline-block rounded-md border border-line bg-panel/70 px-1.5 py-0.5 text-fg/85">
                          {p.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-muted-foreground">
                        {p.default}
                      </td>
                      <td className="px-4 py-3 text-[13.5px] leading-relaxed text-muted-foreground">{p.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-line rounded-xl border border-line bg-surface sm:hidden">
              {item.props.map((p) => (
                <div key={p.name} className="space-y-1.5 p-4 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-[13px] font-semibold text-fg">{p.name}</span>
                    <span className="rounded-md border border-line bg-panel px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {p.default !== "—" ? `default: ${p.default}` : "required"}
                    </span>
                  </div>
                  <p className="break-words font-mono text-xs text-muted-foreground">{p.type}</p>
                  <p className="text-[13px] text-muted-foreground">{p.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Cards */}
        <nav aria-label="Pagination" className="grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
          <Link
            href={`/docs/${prevItem.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-line bg-surface p-4 transition-colors hover:border-line-strong hover:bg-panel/40"
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Previous</span>
            </span>
            <span className="mt-1.5 text-sm font-semibold text-fg">{prevItem.title}</span>
          </Link>
          <Link
            href={`/docs/${nextItem.slug}`}
            className="group flex flex-col items-end justify-between rounded-xl border border-line bg-surface p-4 text-right transition-colors hover:border-line-strong hover:bg-panel/40"
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <span>Next</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="mt-1.5 text-sm font-semibold text-fg">{nextItem.title}</span>
          </Link>
        </nav>

        {/* Related Section */}
        {moreInCategory.length > 0 && (
          <section id="related" className="scroll-mt-24 space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-fg">More in {categoryName}</h2>
              <Link
                href={categoryHref}
                className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-fg"
              >
                <span>Browse all</span>
                <ArrowRight className="size-3" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {moreInCategory.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/docs/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-line bg-surface p-4 transition-colors hover:border-line-strong hover:bg-panel/40"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-fg group-hover:underline">{rel.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{rel.text}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </PageWithToc>
  );
}
