import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { Code } from "@/components/site/code";
import { CopyPageButton } from "@/components/site/copy-page";
import { DocsShell } from "@/components/site/docs-shell";
import { ArrowRightIcon, BookIcon } from "@/components/site/icons";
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
      node: <Command args="add https://odiaui.xyz/r/magnetic-letters.json" helperText="MIT Licensed" />,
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
    "npx shadcn@latest add https://odiaui.xyz/r/magnetic-letters.json",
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
      <div className="space-y-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f2fc] px-3 py-1 text-[11px] font-medium text-[#145f9a] dark:bg-sky-500/15 dark:text-sky-300">
              <BookIcon className="size-3.5" />
              <span>Getting started</span>
            </span>
            <h1 className="text-3xl font-bold tracking-[-0.035em] text-fg sm:text-4xl">
              Installation
            </h1>
            <p className="max-w-[540px] text-[14.5px] leading-relaxed text-muted-foreground">
              Drop any odiaui component, block, or template into your React or Next.js project with Tailwind CSS v4.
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
            <section key={step.id} id={step.id} className="soft-card space-y-3.5 p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="pine-step-bg grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold text-white">
                  {idx + 1}
                </span>
                <h2 className="text-[16px] font-semibold tracking-tight text-fg">{step.title}</h2>
              </div>
              <p className="text-[13.5px] leading-relaxed text-muted-foreground">{step.description}</p>
              <div className="min-w-0 pt-0.5">{step.node}</div>
            </section>
          ))}
        </div>

        <div className="pine-hero-bg relative overflow-hidden rounded-[26px] p-7 text-white sm:p-8">
          <div aria-hidden className="pine-grid-overlay pointer-events-none absolute inset-0" />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xl font-bold tracking-tight">Ready to build?</p>
              <p className="mt-1 text-sm text-white/78">
                Explore live components, blocks, and full landing page templates.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/components" className="btn-hero-primary h-10 px-5 text-xs">
                <span>Components</span>
                <ArrowRightIcon className="size-3.5" />
              </Link>
              <Link href="/blocks" className="btn-hero-secondary h-10 px-5 text-xs">
                <span>Blocks</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DocsShell>
  );
}
