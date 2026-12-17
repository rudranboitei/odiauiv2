# odiaui

```bash
bun install
bun dev
```

## Project structure

- `registry/odiaui/components/` — Reusable UI components (`button.tsx`, `hold-to-delete.tsx`, etc.)
- `registry/odiaui/blocks/` — Full-section UI blocks (`hero-fintech/`, `cta-fintech/`, etc.)
- `registry/odiaui/templates/` — Multi-section page templates
- `components/demos/` — Demo wrappers rendered inside catalog/doc previews
- `components/site/` — Docs website chrome (sidebar, code block, preview stage, full preview modal)
- `lib/registry.tsx` — Single source of truth for catalog items, docs previews, full previews, and sidebar nav (`lib/nav.ts`)
- `registry.json` — shadcn CLI registry manifest (compiled into `public/r/` by `shadcn build`)

## Adding a new Component, Block, or Template

1. **Add source files** under `registry/odiaui/components/<slug>.tsx`, `registry/odiaui/blocks/<slug>/`, or `registry/odiaui/templates/<slug>/`.
2. **Add demo wrapper** (if needed) in `components/demos/<slug>-demo.tsx`.
3. **Register once in `lib/registry.tsx`** (set `category`, `source`, `preview`, and optional `fullPreview` for blocks/templates) — sidebar navigation (`lib/nav.ts`), `/components` or `/blocks`, `/docs/<slug>`, `/preview/<slug>`, and `sitemap.xml` update automatically.
4. **Add to `registry.json`** and run `bun run build` (`shadcn build && next build`) to emit `public/r/<slug>.json`.
