# odiaui Component Library Business & Quality Audit

This document records the product, UX, and code-quality audit for `odiaui`, what has already been fixed, and the remaining catalog cleanup steps that any engineer or AI assistant can execute next.

---

## 1. Completed in This Pass

1. **Anonymized `ganesh-glass-house` template with placeholders**
   - Replaced real owner name (`Sridhar Biswal` -> `Alex Morgan`), Instagram (`@sridharabiswal` -> `@glasshousedemo` / `https://www.instagram.com/glasshousedemo`), phone & WhatsApp (`+91 99371 88441` -> `+1 (555) 019-2834` / `15550192834`), shop address (`Sahoo Market, Kuakhia, Odisha 755009` -> `240 Market Street, Oakridge, NY 10001`), and review/map links across `registry/odiaui/ganesh-glass-house/*` and `registry/odiaui/templates/ganesh-glass-house/*`.
2. **Removed hardcoded personal data & added props to `invoice-printer`**
   - File: `registry/odiaui/components/invoice-printer.tsx`
   - Replaced hardcoded personal customer name/phone and studio details with `InvoicePrinterProps` (`merchantName`, `merchantAddress`, `merchantMeta`, `customerName`, `customerPhone`, `currency`, `upiId`, `items`).
   - Documented the new props in `lib/registry.tsx`.
3. **Removed `// @ts-nocheck` & minified scene code from `lanyard-id-card`**
   - File: `registry/odiaui/components/lanyard-id-card.tsx`
   - Rewrote `createScene` cleanly with full TypeScript types so it passes strict `tsc --noEmit` without `// @ts-nocheck`.
4. **Added `onSubmit` & customization props to `contact-fintech`**
   - File: `registry/odiaui/blocks/contact-fintech/contact-form.tsx`
   - Replaced the `// TODO:` placeholder with `onSubmit?: (values: ContactFormValues) => void | Promise<void>`, `topics`, `successTitle`, `successDescription`, and `className`.
   - Documented the new props in `lib/registry.tsx`.
5. **Upgraded `ai-chat-input` with streaming & controlled mode**
   - File: `registry/odiaui/components/ai-chat-input.tsx`
   - Added `value`, `onValueChange`, `streaming`, and `onStop` props so it covers the core composer capabilities of `prompt-input`.
6. **Sidebar UX overhaul**
   - Files: `components/site/studio-sidebar.tsx`, `components/site/site-shell.tsx`, `components/site/site-footer.tsx`, `components/site/command-box.tsx`, `lib/seo.ts`
   - Made sidebar categories collapsible, removed the bottom "Browse Components" CTA, moved theme switching into a 3-way `System / Light / Dark` segmented control in the sidebar footer, and added GitHub Sponsors + Follow on X links.

---

## 2. Remaining Catalog Removals & Consolidations (For Higher Quality & Conversions)

> **Goal:** Trim redundant, commodity, and template-fragment items so the paid/public catalog focuses on high-craft, reusable components (~35–40 items instead of ~64 padded items).

### A. Deduplicate Overlapping AI & Chat Components
1. **Remove `prompt-input`** (keep `ai-chat-input`)
   - Files to delete/update:
     - Delete `registry/odiaui/components/prompt-input.tsx` and `components/demos/prompt-input-demo.tsx` (check if any other file imports `prompt-input`).
     - Remove `prompt-input` entry from `registry.json`, `lib/registry.tsx`, `lib/nav.ts`, and delete `public/r/prompt-input.json`.
2. **Remove `bubble` + `chat-message`** (keep `message` which already includes `ChatThread`, `MessageGroup`, `Message`, `MessageAvatar`, `MessageStatus`, replies, and reactions)
   - Note: First check if `ChatMessageActions` from `registry/odiaui/components/chat-message.tsx` should be merged into `registry/odiaui/components/message.tsx`.
   - Files to delete/update:
     - Delete `registry/odiaui/components/bubble.tsx`, `registry/odiaui/components/chat-message.tsx`, `components/demos/bubble-demo.tsx`, `components/demos/chat-message-demo.tsx`.
     - Remove `bubble` and `chat-message` from `registry.json`, `lib/registry.tsx`, `lib/nav.ts`, and delete `public/r/bubble.json` and `public/r/chat-message.json`.
     - Update `tests/odiaui-components.test.ts` (which currently asserts `chat-message` and `bubble` exist).

### B. Remove Commodity Primitives from the Showcase
1. **Hide or remove `button` and `badge`** from the public catalog (`lib/registry.tsx`, `lib/nav.ts`)
   - Reason: Every developer already gets `Button` and `Badge` from `shadcn/ui`. Leading the library with a 32-line `cva` button hurts first impressions before visitors reach signature Motion/WebGL/3D components.
   - Check dependencies: `confetti-button` imports `@/components/ui/button` and declares `button` in `registryDependencies`. If keeping CLI installability, keep `button` in `registry.json` (or inline the styles into `confetti-button`) while removing `button` and `badge` from `lib/registry.tsx` / `lib/nav.ts` showcase pages, and update `tests/button-dependencies.test.ts` and `tests/component-exports.test.ts` (`files.size` assertion) accordingly.

### C. Clean Up Template-Fragment Blocks (`*-fintech` & `splitly-*`)
Currently 17 of the 21 blocks are sliced sections of `fintech-landing` and `splitly-landing`.

1. **Remove weak/unparameterized fintech fragment blocks** (keep `fintech-landing` as a full Template):
   - Targets to remove from `Blocks` showcase (or parameterize fully if kept):
     - `popular-fintech` (`registry/odiaui/blocks/popular-fintech/popular.tsx`)
     - `how-it-works-fintech` (`registry/odiaui/blocks/how-it-works-fintech/how-it-works.tsx`)
     - `developers-fintech` (`registry/odiaui/blocks/developers-fintech/developers.tsx`)
     - `testimonials-fintech` (`registry/odiaui/blocks/testimonials-fintech/testimonials.tsx`)
     - `team-carousel-fintech` (`registry/odiaui/blocks/team-carousel-fintech/team-carousel.tsx`)
   - Important: `fintech-landing` in `registry.json` lists these as `registryDependencies` (`https://odiaui.xyz/r/*.json`). If removing them from the public `/blocks` showcase, either keep their `registry.json` items for template CLI resolution or bundle their files directly into `fintech-landing`.
2. **Remove hyper-specific Splitly fragment blocks** (keep `splitly-landing` as a full Template):
   - `splitly-how-it-works`, `splitly-inside-app`, `splitly-faq`, `splitly-features`, `splitly-footer` (and optionally `splitly-hero` unless generalized beyond an expense-splitting app).
   - Check `tests/splitly-hero.test.ts` if removing `splitly-hero`.
3. **Decouple standalone hero/fintech blocks from internal motion wrappers**
   - `hero-fintech` and `popular-fintech` import `@/components/motion/split-text` and `@/components/motion/page-transition`. Ensure any standalone block either declares those dependencies clearly or uses standard `next/link` / inline `motion` so buyers never hit broken imports.

### D. Polish `signature` Font Experience
- File: `registry/odiaui/components/signature.tsx`, `lib/registry.tsx`
- Currently requires buyers to manually download two font files from `odiaui.xyz/fonts/` into `public/fonts/`.
- Action: Add a clean runtime fallback / clear console warning if `public/fonts/*` is missing, or document a one-command setup / bundled default font option so first-time installs never appear broken.

---

## 3. Verification Checklist After Any Change

Run these commands after making edits:

```bash
bunx tsc --noEmit
bun test
bun run build
```

All three must exit with code `0`, and check `git status` to ensure `public/r/*.json` matches `registry.json`.
