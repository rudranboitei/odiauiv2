# odiaui

A shadcn-compatible component registry on **Base UI**, with a blueprint-grid docs site.
Next.js 16 · `src/` directory · Bun · Tailwind v4 · Motion. Live at **https://odiaui.xyz**.

## What's inside

Hard-to-build components in 5 collections, a set of independent chat parts, and the foundation they build on.

| Collection | Components |
|---|---|
| **Chat** | Chat Sidebar, Chat Input, Chat Message, Chat Markdown, Chat Header, Chat Welcome, Chat Mode Switcher, Chat Popover, Chat Attachment, Chat Logo (and the `chat-ui` block that assembles them) |
| **Interactive** | Hold to Delete*, Swipe to Action, Drag to Reorder, Expandable Input, Scratch to Reveal, Undo Action*, Before/After Slider* |
| **Forms** | File Upload Pro, Multi-step Form, OTP Verification*, Conditional Form |
| **AI** | Agent Timeline, Approval Gate, AI Diff Viewer, AI Artifact Viewer, Context Meter* |
| **Developer** | API Key Manager, JSON Explorer, Webhook Viewer, Deployment Timeline, Command Menu Pro |
| **E-commerce** | Product Configurator, Bundle Builder, Subscription Selector, Advanced Cart Drawer |
| **Foundation** | Button, Card (more planned: Input, Textarea, Badge, Separator, Kbd, Tabs, Accordion, Dialog, Sheet, Tooltip, Popover, Switch, Checkbox, Select, Progress, Avatar, Alert, Skeleton, Spinner) |

\* free sample. Everything else in the five collections is Pro. Change `tier` in `src/registry/items.ts` to move an item.

## Chat UI in one command

```bash
npx shadcn@latest add https://odiaui.xyz/r/chat-ui.json
```

That installs the whole chat workspace and, automatically, every part it uses.

Every part is also its own installable component, so a user who only wants one takes only that:

| Want | Command |
|---|---|
| Just the sidebar | `npx shadcn@latest add https://odiaui.xyz/r/chat-sidebar.json` |
| Just the message box | `npx shadcn@latest add https://odiaui.xyz/r/chat-input.json` |
| Messages and markdown | `npx shadcn@latest add https://odiaui.xyz/r/chat-message.json` |
| Floating header, welcome screen, mode switcher | `npx shadcn@latest add https://odiaui.xyz/r/chat-header.json https://odiaui.xyz/r/chat-welcome.json https://odiaui.xyz/r/chat-mode-switcher.json` |
| Button, Card | `npx shadcn@latest add https://odiaui.xyz/r/button.json https://odiaui.xyz/r/card.json` |

Each part declares its own dependencies, so nothing is missing and nothing extra is installed.

**Card variants.** `<Card variant="layered">` renders a tray holding a raised panel, with `CardFooter` in the tray. `variant="default"` is the classic card. The JSX is the same for both.

## Run it

```bash
bun install
bun run dev          # http://localhost:3000
bun run build        # builds the registry, then next build
```

## Install into a project

Free items (from a project that ran `bunx shadcn@latest init`):

```bash
bunx --bun shadcn@latest add https://odiaui.xyz/r/hold-to-delete.json
```

Pro items use a private registry. Buyers add this once to `components.json`:

```json
{
  "registries": {
    "@odiaui": {
      "url": "https://odiaui.xyz/r/{name}.json",
      "headers": { "Authorization": "Bearer ${ODIAUI_LICENSE_KEY}" }
    }
  }
}
```

then `export ODIAUI_LICENSE_KEY=...` and:

```bash
bunx --bun shadcn@latest add @odiaui/swipe-to-action
```

Dependencies resolve automatically (for example `api-key-manager` pulls `hold-to-delete` and `dialog`).

## Free for now, Pro-ready

Everything is free today. The gating code is still there: set `tier: "pro"` on an item in `src/registry/items.ts`, set `ODIAUI_LICENSE_KEYS`, and that item is served from the gated `/r/[name]` route instead of `public/r`.


## Layout

```
src/registry/ui/*.tsx        installable component source
src/registry/examples/*.tsx  demo shown in Preview and Code
src/registry/items.ts        the catalog: name, category, tier
scripts/build-registry.ts    builds registry.json + public/r, infers deps from imports
src/app/r/[name]/route.ts    license-gated Pro delivery
src/components/layout/       Rail, Section, Joint (+ crosshairs), AsciiField
src/components/docs/         preview frame, install tabs, sidebar, pro lock
```

`@/components/ui/*` resolves to `src/registry/ui/*` here (see `tsconfig.json`), so the source is exactly what buyers install.

## Add a component

1. `src/registry/ui/<name>.tsx` (Base UI where it needs primitives, `cn()`, `data-slot`).
2. `src/registry/examples/<name>.tsx` with a default export.
3. One line in `src/registry/items.ts`.
4. `bun run build`. npm and registry dependencies are inferred from imports.

## Production

Copy `.env.example` to `.env.local`. Deploys as-is to Vercel (`NEXT_PUBLIC_ORIGIN=https://odiaui.xyz`).

SEO: per-page metadata and canonicals, Open Graph and Twitter cards, JSON-LD (Organization, WebSite, BreadcrumbList, TechArticle, FAQPage), `robots.txt`, `sitemap.xml`, manifest, `llms.txt`, icons. `/view/*` previews and placeholder pages are `noindex`. After deploying, submit the sitemap in Google Search Console and Bing Webmaster Tools.

Blocks, Charts, Icons, Templates and other nav pages are placeholders for now.
