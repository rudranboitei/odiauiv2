# Template & Block Asset Management

OdiaUI serves template and block assets from a centralized, provider-independent base URL. ImageKit is the current host; switching to Cloudflare R2 later only requires changing `NEXT_PUBLIC_ASSET_BASE_URL`.

Template and block assets are **not** stored in this repository. Components reference provider-independent keys through `getAsset()`, which builds the hosted CDN URL.

## Scope

Only assets used exclusively by templates and blocks are managed here:

- Template preview images, screenshots, and thumbnails
- Block preview images and illustrations
- Images, backgrounds, and patterns used inside templates and blocks
- Template/block icons that are part of the template design (for example Ganesh Glass House's check icon)

Everything else stays where it is and is **not** routed through `getAsset()`: UI component assets, OdiaIcons and icon-library assets, website logos/branding, documentation assets, general site images, and all other unrelated local assets.

Keep small inline SVG icons, animated SVGs, CSS patterns/gradients, splitly-style procedural placeholder art, logos, and Next.js metadata icons in code or `public/`.

## Folder structure

Use provider-independent object keys. Keep the same key in ImageKit and on R2:

```text
templates/
  <template-slug>/
    images/<image-name>.<ext>
    icons/<icon-name>.svg
    previews/<preview-name>.<ext>
    og/<social-image>.<ext>
blocks/
  <block-slug>/
    images/<image-name>.<ext>
    illustrations/<illustration-name>.<ext>
    patterns/<pattern-name>.<ext>
    videos/<video-name>.<ext>
```

For example, Ganesh Glass House assets use:

```text
templates/ganesh-glass-house/images/hero.svg
templates/ganesh-glass-house/images/work-1.svg
templates/ganesh-glass-house/icons/check.svg
```

Those 36 files are hosted at `https://ik.imagekit.io/che2imyod/templates/ganesh-glass-house/...` and are loaded directly from there.

## Configure `getAsset()`

The helper lives at `lib/assets.ts` in this repo (installed as `lib/assets.ts` or `src/lib/assets.ts`, depending on your project layout):

```ts
import { getAsset } from "@/lib/assets";

const hero = getAsset("templates/ganesh-glass-house/images/hero.svg");
// https://ik.imagekit.io/che2imyod/templates/ganesh-glass-house/images/hero.svg
```

The base URL is read from `NEXT_PUBLIC_ASSET_BASE_URL`. When it is not set, `getAsset()` defaults to the current OdiaUI ImageKit endpoint `https://ik.imagekit.io/che2imyod`, so hosted assets work without copying image files into the project.

Rules enforced by `getAsset()`:

- Pass a relative asset path, never an absolute URL or protocol-relative URL.
- Leading/trailing slashes and repeated slashes are normalized.
- `.` and `..` segments, query strings, hashes, backslashes, and unsafe characters are rejected.
- Paths stay provider-independent — do not add ImageKit-specific URL parameters or transformations; the same URL shape works on R2.

Use it in any template/block component or page instead of hardcoding `/images/...` or a full CDN URL:

```tsx
import { getAsset } from "@/lib/assets";

<img src={getAsset("templates/ganesh-glass-house/images/hero.svg")} alt="..." />
```

For a block:

```tsx
<img src={getAsset("blocks/hero-fintech/images/phone-mockup.png")} alt="" />
```

For many images, map over filenames or an array of keys:

```tsx
const gallery = ["work-1", "work-2", "work-3", "work-4"];

{gallery.map((name) => (
  <img
    key={name}
    src={getAsset(`templates/ganesh-glass-house/images/${name}.svg`)}
    alt=""
  />
))}
```

When a template/block adds a new asset, upload it to the matching CDN key and reference that key through `getAsset()`. Do not commit template/block image files under `public/` or in the template source folders.

## Configure ImageKit credentials

1. Copy the **URL endpoint** from the ImageKit dashboard (for example `https://ik.imagekit.io/che2imyod`).
2. Copy `.env.example` to `.env.local` (gitignored) and fill in:

   ```bash
   NEXT_PUBLIC_ASSET_BASE_URL=https://ik.imagekit.io/che2imyod
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key_here
   ```

   `.env.example` contains only the public base URL and a placeholder for the private key. Never commit the real key.

3. `NEXT_PUBLIC_ASSET_BASE_URL` is embedded into the client build; restart `next dev` or rebuild after changing it. Installed templates include their own `.env.example` with `NEXT_PUBLIC_ASSET_BASE_URL` only, so consumers can override the same variable in their app. Leaving it unset uses the default OdiaUI ImageKit endpoint.

### Credential safety

- `IMAGEKIT_PRIVATE_KEY` is **server-side only** and is used only by `bun run assets:upload` (local machine or CI). Never prefix it with `NEXT_PUBLIC_`, never log it, and never commit `.env.local`.
- If a private key is ever exposed in chat, a screenshot, or a commit, rotate it in the ImageKit dashboard and update `.env.local`.
- Runtime deployments (including Vercel) only need `NEXT_PUBLIC_ASSET_BASE_URL=https://ik.imagekit.io/che2imyod` in Production, Preview, and Development. `IMAGEKIT_PRIVATE_KEY` is not required at runtime.

## Add new images & assets (repeatable workflow)

Use the gitignored `.asset-staging/` folder as a drop zone. Its folder structure mirrors the CDN keys, so you never need to copy images into `public/` or template source folders.

### 1. Stage the files under `.asset-staging/`

Create paths matching the exact CDN keys you want:

```text
.asset-staging/
  templates/
    splitly-landing/
      images/
        cover.webp
        avatars/anna.webp
      previews/
        home.webp
  blocks/
    hero-fintech/
      images/
        phone-mockup.png
```

Path segments may only use letters, numbers, `.`, `_`, `~`, and `-`. Every key must start with `templates/` or `blocks/`. Hidden files are skipped.

### 2. Preview the uploads (optional, no key needed)

```bash
bun run assets:upload --dry-run
```

Upload only one template, block, folder, or file:

```bash
bun run assets:upload templates/splitly-landing --dry-run
bun run assets:upload blocks/hero-fintech/images --dry-run
bun run assets:upload templates/splitly-landing/images/cover.webp --dry-run
```

The script prints each key and its final hosted URL, ready to copy into `getAsset()`:

```text
getAsset("templates/splitly-landing/images/cover.webp") -> https://ik.imagekit.io/che2imyod/templates/splitly-landing/images/cover.webp
```

### 3. Upload to ImageKit

Upload everything in `.asset-staging/`:

```bash
bun run assets:upload
```

Upload a single template, block, folder, or image:

```bash
bun run assets:upload templates/splitly-landing
bun run assets:upload blocks/hero-fintech/images
bun run assets:upload templates/ganesh-glass-house/images/new-product.webp
```

Upload from a folder outside `.asset-staging/` with a CDN folder prefix (the relative path inside the folder is appended to the prefix):

```bash
bun run assets:upload ~/Downloads/splitly-images \
  --prefix templates/splitly-landing/images
```

For a single file outside `.asset-staging/`, the filename is appended to the prefix:

```bash
bun run assets:upload ~/Downloads/cover.webp \
  --prefix templates/splitly-landing/images
```

Options:

| Option | Description |
| :--- | :--- |
| `--dry-run` | Print keys and URLs without calling ImageKit or requiring a key |
| `--prefix <folder>` | CDN folder prefix for sources outside `.asset-staging/` |
| `--concurrency <n>` | Parallel uploads, `1`–`16` (default `4`; use `1` if rate-limited) |
| `-h`, `--help` | Show usage and examples |

What the script does:

- Reads `IMAGEKIT_PRIVATE_KEY` from `.env.local` (or the process/CI environment) and sends it only as Upload API Basic auth.
- Calls ImageKit's Upload API with `useUniqueFileName=false` and `overwriteFile=true`, so re-uploading the same key replaces the existing file.
- Retries transient network/`429`/`5xx` failures and continues other files if one fails.
- Prints uploaded keys as `getAsset()` calls plus final URLs, then a failure summary and non-zero exit code if anything failed.
- Never prints the private key.

> Replacing an existing key keeps the same URL. If ImageKit's CDN cache serves a stale image after overwrite, purge the cache in ImageKit or upload the replacement with a new filename and update `getAsset()`.

### 4. Reference the uploaded keys in code

For a new template image:

```tsx
import { getAsset } from "@/lib/assets";

<img
  src={getAsset("templates/splitly-landing/images/cover.webp")}
  alt="Splitly cover"
/>
```

For a new block image:

```tsx
<img
  src={getAsset("blocks/hero-fintech/images/phone-mockup.png")}
  alt=""
/>
```

For a batch of images:

```tsx
const images = ["anna", "ben", "cara", "dev"];

{images.map((name) => (
  <img
    key={name}
    src={getAsset(`templates/splitly-landing/images/avatars/${name}.webp`)}
    alt=""
  />
))}
```

### 5. Verify and clean up

1. Open (or `curl -I`) the printed ImageKit URLs and confirm they return HTTP 200.
2. Delete the uploaded files from `.asset-staging/` if you no longer need them locally. It is gitignored, so staged files are never committed.
3. Do not copy uploaded files into `public/` or template registry folders.
4. If components or registry files changed, rebuild the registry/site:

   ```bash
   bun run build
   ```

5. Commit only the code changes (component `getAsset()` references and related files).

## Manual alternative (ImageKit dashboard)

You can still upload through the ImageKit **Media Library** by creating folders such as `templates/splitly-landing/images` and uploading files with their existing filenames. The script is preferred for many files because it validates keys, preserves folders, overwrites by key, and prints ready-to-use `getAsset()` URLs.

## Migrate to Cloudflare R2 later

1. Create an R2 bucket and connect the custom domain `https://assets.odiaui.xyz` (or another public base URL).
2. Upload the same files to the bucket preserving the exact object keys (`templates/...`, `blocks/...`). Use any S3-compatible tool (for example `rclone` or AWS CLI) with the same folder structure.
3. Change only the environment variable and rebuild/redeploy:

   ```bash
   NEXT_PUBLIC_ASSET_BASE_URL=https://assets.odiaui.xyz
   ```

4. Update the variable in each deployed app/environment. Components, pages, and `getAsset()` calls need no changes:

   ```text
   templates/ganesh-glass-house/images/hero.svg
   -> https://assets.odiaui.xyz/templates/ganesh-glass-house/images/hero.svg
   ```

5. Verify images load, then optionally remove the old files from ImageKit.

No component-level changes, provider SDKs, local asset copies, or URL-rewriting rules are involved in the switch.
