# odiaui

Copy-paste React components, full-section UI blocks, and landing page templates built on the [shadcn registry](https://ui.shadcn.com/docs/registry) with Tailwind CSS v4 and Motion.

- **Website:** [odiaui.xyz](https://odiaui.xyz)
- **Author:** Rudran Boitei ([@rudranboitei](https://github.com/rudranboitei) · [X](https://x.com/rudranboitei))

## Quick Install

Install any component, block, or template directly into your project via the shadcn CLI:

```bash
npx shadcn@latest add https://odiaui.xyz/r/inky-chat.json
```

See the full [Installation guide](https://odiaui.xyz/docs/installation) for manual setup and Tailwind v4 configuration.

## Local Development

```bash
bun install
bun run dev
```

Build the shadcn registry manifests (`public/r/*.json`) and Next.js production app:

```bash
bun run build
```

## Project Structure

- `registry/odiaui/components/` — Reusable interactive UI components (`button.tsx`, `hold-to-delete.tsx`, `inky/`, `invoice-printer.tsx`, etc.)
- `registry/odiaui/blocks/` — Full-section Fintech UI blocks (`hero-fintech/`, `features-fintech/`, `pricing-fintech/`, `faq-fintech/`, `cta-fintech/`, `footer-fintech/`)
- `registry/odiaui/splitly/` — Splitly sections (`splitly-hero.tsx`, `splitly-how-it-works.tsx`, `splitly-inside-app.tsx`, `splitly-features.tsx`, `splitly-faq.tsx`, `splitly-footer.tsx`)
- `registry/odiaui/templates/` — Multi-section page templates (`fintech-landing/`, `splitly-landing/`)
- `components/demos/` — Demo wrappers rendered inside catalog/doc previews
- `components/site/` — Docs site UI (`sidebar.tsx`, `command-box.tsx`, `code.tsx`, `code-files.tsx`, `preview.tsx`, `full-preview.tsx`, `catalog-page.tsx`)
- `lib/registry.tsx` — Single source of truth for catalog items, docs previews, props tables, and sidebar navigation (`lib/nav.ts`)
- `lib/seo.ts` — Metadata helper, Open Graph, Twitter cards, and canonical configuration
- `public/brand/` — Official SVG/PNG logo, mark, and wordmark assets (light & dark)
- `registry.json` — shadcn CLI registry manifest (compiled into `public/r/` by `shadcn build`)

## Adding a New Component, Block, or Template

1. **Add source files** under `registry/odiaui/components/<slug>.tsx`, `registry/odiaui/blocks/<slug>/`, or `registry/odiaui/templates/<slug>/`.
2. **Add a demo wrapper** (if needed) in `components/demos/<slug>-demo.tsx`.
3. **Register once in `lib/registry.tsx`** (set `category`, `source`, `preview`, and optional `fullPreview` for blocks/templates) — sidebar navigation (`lib/nav.ts`), `CommandBox`, `/components` or `/blocks` or `/templates`, `/docs/<slug>`, `/preview/<slug>`, `/sitemap.xml`, and `/llms.txt` update automatically.
4. **Add to `registry.json`** and run `bun run build` (`shadcn build && next build`) to emit `public/r/<slug>.json`.

## SEO & Discovery Routes

- `/sitemap.xml` — Dynamic sitemap covering all pages and registry docs
- `/robots.txt` — Crawl rules allowing public docs while disallowing `/preview/`
- `/llms.txt` — Plain-text index of components, blocks, templates, and CLI commands for AI search
- `/manifest.webmanifest` — PWA web app manifest with brand icons and maskable icon

## License & Legal

- **Code License:** Component, block, and template source code is open-source under the [MIT License](./LICENSE).
- **Brand & Marks:** The **odiaui** name, wordmark, logo tiles, and brand kit assets in `public/brand/` are reserved and may not be used to impersonate the official documentation site.
- **Privacy:** No third-party analytics, ad trackers, or tracking cookies are used (see [/legal](https://odiaui.xyz/legal)).
