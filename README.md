<div align="center">

<br />

<a href="https://odiaui.xyz">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/brand/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./public/brand/logo.svg" />
    <img alt="odiaui" src="./public/brand/logo.svg" width="220" />
  </picture>
</a>

<br />
<br />

**Crafted React components, UI blocks, and full-page templates built on the shadcn registry.**

<p>
  <a href="https://odiaui.xyz">Website</a>
  &nbsp;&middot;&nbsp;
  <a href="https://odiaui.xyz/components">Components</a>
  &nbsp;&middot;&nbsp;
  <a href="https://odiaui.xyz/blocks">Blocks</a>
  &nbsp;&middot;&nbsp;
  <a href="https://odiaui.xyz/templates">Templates</a>
  &nbsp;&middot;&nbsp;
  <a href="https://odiaui.xyz/docs/installation">Installation</a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16-0b0c0e?style=flat-square" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-0b0c0e?style=flat-square" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-0b0c0e?style=flat-square" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/shadcn-registry-0b0c0e?style=flat-square" alt="shadcn registry" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-8f9ba3?style=flat-square" alt="MIT License" /></a>
</p>

<br />

<a href="https://odiaui.xyz">
  <img src="./public/og-image.png" alt="odiaui preview banner" width="100%" />
</a>

</div>

---

## Why odiaui

- **Own the code** — installs straight into your codebase via the `shadcn` CLI or direct source.
- **Tactile motion** — built with Motion, Lenis smooth scroll, and accessible keyboard/reduced-motion support.
- **Ready-to-ship sections** — drop in standalone interactive primitives, full marketing blocks, or complete templates.
- **Zero lock-in** — Tailwind CSS v4 tokens and clean TypeScript with documented props.

---

## Quick Start

Install any component, block, or template with one command:

```bash
npx shadcn@latest add https://odiaui.xyz/r/inky-chat.json
```

Or with your preferred package manager:

```bash
pnpm dlx shadcn@latest add https://odiaui.xyz/r/inky-chat.json
bunx --bun shadcn@latest add https://odiaui.xyz/r/inky-chat.json
```

> First time setting up Tailwind v4 or `lib/utils.ts`? Follow the [Installation Guide](https://odiaui.xyz/docs/installation).

### Template & Block Assets

Template and block images are hosted on ImageKit and loaded through `getAsset()` from `lib/assets.ts`, configured with `NEXT_PUBLIC_ASSET_BASE_URL`. No template/block image copies are stored in the repo. Stage new files under `.asset-staging/` (gitignored) and run `bun run assets:upload`; see [docs/asset-management.md](./docs/asset-management.md) for the folder structure, upload examples, `.env.example` credentials, and the Cloudflare R2 migration checklist.

---

## Registry Catalog

### Components (`36`)

| Component | Description | Docs |
| :--- | :--- | :--- |
| **Inky Chat** | Streaming AI chat workspace with thinking trace, tool steps, and follow-ups | [Docs](https://odiaui.xyz/docs/inky-chat) |
| **AI Chat Input** | Auto-growing chat composer with model/effort pickers, web search toggle, and file drop | [Docs](https://odiaui.xyz/docs/ai-chat-input) |
| **Spinner** | Eight animated SVG loading spinners with no CSS needed | [Docs](https://odiaui.xyz/docs/spinner) |
| **Message** | Chat message primitives: grouped bubbles, reactions, replies, media, statuses, and typing indicators | [Docs](https://odiaui.xyz/docs/message) |
| **Bubble** | Chat bubbles with two sides, solid and ghost variants, and grouping | [Docs](https://odiaui.xyz/docs/bubble) |
| **Chat Message** | Composable chat message: avatar, bubbles, name, time and actions | [Docs](https://odiaui.xyz/docs/chat-message) |
| **Attachment** | File chip with thumbnail, size, upload progress, error state and remove | [Docs](https://odiaui.xyz/docs/attachment) |
| **Prompt Input** | Auto-growing chat composer with attachments, IME-safe Enter and a stop button | [Docs](https://odiaui.xyz/docs/prompt-input) |
| **Suggestion** | A wrapping row of prompt suggestions that send on click | [Docs](https://odiaui.xyz/docs/suggestion) |
| **Code Block** | Code with a title, copy button, optional line numbers and horizontal scroll | [Docs](https://odiaui.xyz/docs/chat-code-block) |
| **Message Scroller** | Chat scroller that anchors new questions, follows replies, and preserves history position | [Docs](https://odiaui.xyz/docs/message-scroller) |
| **Marker** | One-line system notes for a chat transcript in inline, divider, and card variants | [Docs](https://odiaui.xyz/docs/marker) |
| **Reasoning** | Model thinking panel that stays open while streaming and folds once answered | [Docs](https://odiaui.xyz/docs/reasoning) |
| **Tool** | Tool-call row showing running, success, error, or denied states with input/output | [Docs](https://odiaui.xyz/docs/tool) |
| **Markdown** | Small streaming-safe Markdown renderer for chat replies with headings, lists, code and links | [Docs](https://odiaui.xyz/docs/markdown) |
| **Invoice Printer** | Animated thermal receipt printer with sliding paper eject and tear transition | [Docs](https://odiaui.xyz/docs/invoice-printer) |
| **Lanyard ID Card** | Draggable 3D ID card hanging from a physics-simulated lanyard | [Docs](https://odiaui.xyz/docs/lanyard-id-card) |
| **Eraser Wrap** | Rub any content's text away with a springy 3D eraser, crumbs and sound | [Docs](https://odiaui.xyz/docs/eraser-wrap) |
| **Hold to Delete** | Press-and-hold destructive action button with radial/progress confirmation | [Docs](https://odiaui.xyz/docs/hold-to-delete) |
| **Segment Dock** | Floating reading-progress pill and table-of-contents section dock | [Docs](https://odiaui.xyz/docs/segment-dock) |
| **Signature** | Animated handwritten signature that draws itself from font glyph outlines | [Docs](https://odiaui.xyz/docs/signature) |
| **Confetti Button** | Tactile trigger with burst confetti celebration | [Docs](https://odiaui.xyz/docs/confetti-button) |
| **Rounded Carousel** | Smooth interactive media carousel with rounded frame transitions | [Docs](https://odiaui.xyz/docs/rounded-carousel) |
| **Curved Carousel** | Swipeable WebGL strip that flares, streaks and splits colour at the edges | [Docs](https://odiaui.xyz/docs/curved-carousel) |
| **Logo Intro** | Animated logo reveal that unmasks the mark and opens the frame into your page | [Docs](https://odiaui.xyz/docs/logo-intro) |
| **Velocity Tilt Progress** | Scroll-velocity-reactive reading progress indicator | [Docs](https://odiaui.xyz/docs/velocity-tilt-progress) |
| **Button** | Foundational button primitive with variant and size tokens | [Docs](https://odiaui.xyz/docs/button) |
| **Depth Reveal** | 3D depth-reveal headline with layered shadows and pointer tilt | [Docs](https://odiaui.xyz/docs/depth-reveal) |
| **Glyph Cascade** | Letters spring in with a 3D rotate, blur and bounce cascade | [Docs](https://odiaui.xyz/docs/glyph-cascade) |
| **Glyph Shuffle** | Decodes text with a rapid glyph scramble before settling | [Docs](https://odiaui.xyz/docs/glyph-shuffle) |
| **Kinetic Type** | Infinite three-row marquee with draggable skew and momentum | [Docs](https://odiaui.xyz/docs/kinetic-type) |
| **Line Cascade** | Masked line-by-line reveal that measures wrapped lines automatically | [Docs](https://odiaui.xyz/docs/line-cascade) |
| **Liquid Morph** | Cycles words with a gooey SVG blur and displacement morph | [Docs](https://odiaui.xyz/docs/liquid-morph) |
| **Magnetic Letters** | Letters lean and drift toward the pointer with springy physics | [Docs](https://odiaui.xyz/docs/magnetic-letters) |
| **Perspective Flip** | Staggered 3D letter flips on viewport entry, hover or tap | [Docs](https://odiaui.xyz/docs/perspective-flip) |
| **Pixel Dissolve** | Rasterizes text to canvas and scatters it into drifting pixels | [Docs](https://odiaui.xyz/docs/pixel-dissolve) |

### Blocks (`15`)

| Collection | Included Blocks | Docs |
| :--- | :--- | :--- |
| **Hero** | Portfolio Hero, Expanding Hero, Shrinking Hero | [Portfolio Hero](https://odiaui.xyz/docs/portfolio-hero) |
| **Fintech** | Hero, Features, Pricing, FAQ, CTA, Footer | [Browse Blocks](https://odiaui.xyz/blocks) |
| **Splitly** | Hero, How It Works, Inside App, Features, FAQ, Footer | [Splitly Hero](https://odiaui.xyz/docs/splitly-hero) |

### Templates (`4`)

| Template | Description | Docs |
| :--- | :--- | :--- |
| **Fintech Landing** | Complete multi-section Dunepay fintech landing page | [Docs](https://odiaui.xyz/docs/fintech-landing) |
| **Splitly Landing** | Animated Motion + Lenis multi-section product landing page | [Docs](https://odiaui.xyz/docs/splitly-landing) |
| **Axon Agents** | Single-page AI agent platform template with drafting seams, feature tabs, isometric art, testimonials marquee, pricing, and FAQ | [Docs](https://odiaui.xyz/docs/axon-agents) |
| **Ganesh Glass House** | Multi-page glass and building materials store template with products, gallery, reviews, FAQ, quote form, and generated metadata routes | [Docs](https://odiaui.xyz/docs/ganesh-glass-house) |

---

## Local Development

```bash
git clone https://github.com/rudranboitei/odiauiv2.git
cd odiauiv2
bun install
bun run dev
```

Build all registry JSON manifests (`public/r/*.json`) and the Next.js production bundle:

```bash
bun run build
```

<details>
<summary><strong>Project Architecture & Adding New Items</strong></summary>

<br />

```text
├── app/                     # Next.js App Router pages, previews, SEO routes (sitemap, robots, llms.txt)
├── components/
│   ├── demos/               # Live demo wrappers for catalog & doc stages
│   └── site/                # Docs chrome (sidebar, command box, code viewer, preview modal)
├── lib/
│   ├── assets.ts            # getAsset() URL builder for template/block assets
│   ├── registry.tsx         # Single source of truth for docs, demos, props, and navigation
│   └── seo.ts               # Open Graph, Twitter cards, canonical URLs, and metadata helpers
├── docs/
│   └── asset-management.md  # ImageKit / Cloudflare R2 asset guide
├── public/
│   ├── brand/               # Official light/dark SVG & PNG brand marks
│   └── r/                   # Compiled shadcn registry JSON artifacts
├── registry/odiaui/         # Source files for components, blocks, splitly, axon, ganesh-glass-house, and templates
└── registry.json            # shadcn CLI registry manifest
```

1. Add source files under `registry/odiaui/components/<slug>.tsx`, `registry/odiaui/blocks/<slug>/`, or `registry/odiaui/templates/<slug>/`.
2. Add a demo wrapper (if needed) in `components/demos/<slug>-demo.tsx`.
3. Register the item in `lib/registry.tsx` — sidebar navigation (`lib/nav.ts`), `CommandBox`, catalog pages, `/docs/<slug>`, `/preview/<slug>`, `/sitemap.xml`, and `/llms.txt` update automatically.
4. Add the manifest entry to `registry.json` and run `bun run build`.

</details>

---

## License & Brand

- **Code:** Open-source under the [MIT License](./LICENSE).
- **Brand Assets:** The **odiaui** name, wordmark, logo tiles, and brand assets in `public/brand/` are reserved.
- **Privacy & Terms:** Zero third-party tracking or cookies — see [odiaui.xyz/legal](https://odiaui.xyz/legal).

<br />

<div align="center">
  <sub>Built by <a href="https://github.com/rudranboitei">Rudran Boitei</a> &middot; <a href="https://x.com/rudranboitei">@rudranboitei</a></sub>
</div>
