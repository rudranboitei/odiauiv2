import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { items } from "@/lib/registry";
import { nav } from "@/lib/nav";
import { Code } from "@/components/site/code";
import { CodeFiles } from "@/components/site/code-files";
import { ComponentStudio } from "@/components/site/component-studio";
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
  const cssImportSnippet = cssFile
    ? `@import "${item.cssImport ?? `../${item.target.replace(/\/$/, "")}/${cssFile.name}`}";`
    : undefined;

  const componentCodeNode =
    files.length === 1 ? (
      <Code code={files[0].code} lang={fileLang(files[0].name)} embedded hideCopy />
    ) : (
      <CodeFiles
        embedded
        compact
        files={files.map((f) => ({
          name: f.name,
          code: f.code,
          node: <Code code={f.code} lang={fileLang(f.name)} embedded hideCopy />,
        }))}
      />
    );

  const usageCodeNode = <Code code={item.usage} lang="tsx" embedded hideCopy />;

  const categoryHref =
    item.category === "block" ? "/blocks" : item.category === "template" ? "/templates" : "/components";
  const categoryName =
    item.category === "block" ? "Blocks" : item.category === "template" ? "Templates" : "Components";

  const idx = items.indexOf(item);
  const prev = items[(idx - 1 + items.length) % items.length];
  const next = items[(idx + 1) % items.length];

  const cliArgs = `add https://odiaui.xyz/r/${slug}.json`;
  const cliCommand = `npx shadcn@latest ${cliArgs}`;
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ComponentStudio
        slug={slug}
        title={item.title}
        description={item.text}
        categoryName={categoryName}
        categoryHref={categoryHref}
        target={item.target}
        deps={item.deps}
        cliArgs={cliArgs}
        filesCount={files.length}
        prevItem={{ slug: prev.slug, title: prev.title }}
        nextItem={{ slug: next.slug, title: next.title }}
        hasFullPreview={Boolean(item.fullPreview)}
        note={item.note}
        previewNode={item.preview}
        usageRaw={item.usage}
        usageCodeNode={usageCodeNode}
        componentCodeNode={componentCodeNode}
        primaryFileName={files[0]?.name ?? item.target}
        primaryFileCode={files[0]?.code ?? ""}
        cssImportSnippet={cssImportSnippet}
        cssFileName={cssFile?.name}
        props={item.props}
        markdownSummary={markdownSummary}
        aiPrompt={aiPrompt}
        navGroups={nav}
      />
    </>
  );
}
