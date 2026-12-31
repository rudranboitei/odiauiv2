import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Code } from "@/components/site/code";
import { CopyPageButton } from "@/components/site/copy-page";
import { DocsShell } from "@/components/site/docs-shell";
import { Command } from "@/components/site/install";
import { nav } from "@/lib/nav";
import { AUTHOR_NAME, AUTHOR_URL, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Installation",
  description:
    "How to install odiaui React components and blocks using the shadcn CLI or manual setup with Tailwind CSS v4.",
  path: "/docs/installation",
  type: "article",
  keywords: ["odiaui installation", "shadcn cli", "Tailwind CSS v4 setup", "React UI setup"],
});

export default async function Installation() {
  const utils = await readFile(path.join(process.cwd(), "lib", "utils.ts"), "utf8");

  const steps = [
    {
      id: "init",
      title: "Initialize shadcn",
      description: "Configure Tailwind CSS in your React or Next.js project, then run init.",
      node: <Command args="init" helperText="Tailwind v4+" />,
    },
    {
      id: "add-components",
      title: "Add any component, block, or template",
      description: "Install straight from the registry URL—source files land directly in your repo.",
      node: <Command args="add https://odiaui.xyz/r/ai-chat-input.json" helperText="MIT Licensed" />,
    },
    {
      id: "utils",
      title: "Manual setup: class helper",
      description: "Components using cn() require clsx, tailwind-merge, and lib/utils.ts.",
      node: (
        <div className="space-y-3">
          <Code lang="bash" title="npm" code="npm install clsx tailwind-merge" />
          <Code title="lib/utils.ts" code={utils} />
        </div>
      ),
    },
    {
      id: "dark-mode",
      title: "Enable dark mode variant",
      description: 'Add this variant line to app/globals.css right after @import "tailwindcss";.',
      node: (
        <Code
          lang="css"
          title="app/globals.css"
          code='@custom-variant dark (&:where(.dark, .dark *));'
        />
      ),
    },
  ];

  const markdown = [
    "# Installation",
    "",
    "Install odiaui components using the shadcn CLI:",
    "",
    "```bash",
    "npx shadcn@latest init",
    "npx shadcn@latest add https://odiaui.xyz/r/ai-chat-input.json",
    "```",
  ].join("\n");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: "Installing odiaui React components & blocks",
        description:
          "How to install odiaui React components and blocks using the shadcn CLI or manual setup with Tailwind CSS v4.",
        url: `${SITE_URL}/docs/installation`,
        author: { "@type": "Person", name: AUTHOR_NAME, url: AUTHOR_URL },
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Installation", item: `${SITE_URL}/docs/installation` },
        ],
      },
    ],
  };

  return (
    <DocsShell navGroups={nav} backHref="/components" backLabel="Components">
      <div className="space-y-7 pt-2">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
              Installation
            </h1>
            <p className="max-w-[540px] text-sm leading-relaxed text-muted-foreground">
              Works with React, Next.js, Tailwind CSS v4, and the shadcn CLI.
            </p>
          </div>
          <CopyPageButton
            title="Installation"
            description="Install odiaui components via shadcn CLI"
            cliCommand="npx shadcn@latest init"
            markdown={markdown}
            registryUrl="/llms.txt"
          />
        </header>

        <div className="space-y-5">
          {steps.map((step, idx) => (
            <section
              key={step.id}
              id={step.id}
              className="space-y-3 rounded-2xl border border-line bg-surface p-4 sm:p-5"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid size-6 shrink-0 place-items-center rounded-md border border-line bg-panel font-mono text-[11px] font-semibold text-fg">
                  {idx + 1}
                </span>
                <h2 className="text-sm font-semibold text-fg">{step.title}</h2>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">{step.description}</p>
              <div className="min-w-0">{step.node}</div>
            </section>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-panel/50 p-4 sm:p-5">
          <div>
            <p className="text-sm font-semibold text-fg">Ready to explore?</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Browse components, page blocks, and complete templates.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/components" className="btn-primary h-8 px-4 text-xs">
              <span>Components</span>
              <ArrowRight className="size-3.5" />
            </Link>
            <Link href="/blocks" className="btn-secondary h-8 px-4 text-xs">
              <span>Blocks</span>
            </Link>
          </div>
        </div>
      </div>
    </DocsShell>
  );
}
