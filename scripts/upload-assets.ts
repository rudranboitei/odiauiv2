/**
 * Upload template/block assets to ImageKit while preserving getAsset() keys.
 *
 * Put new files under `.asset-staging/` (gitignored) with the same path they
 * should have on the CDN:
 *
 *   .asset-staging/templates/splitly-landing/images/cover.webp
 *   .asset-staging/blocks/hero-fintech/images/phones.png
 *
 * Then run `bun run assets:upload` (or pass a subset such as
 * `bun run assets:upload templates/splitly-landing`).
 */

import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const DEFAULT_BASE_URL = "https://ik.imagekit.io/che2imyod";
const DEFAULT_UPLOAD_URL = "https://upload.imagekit.io/api/v1/files/upload";
const DEFAULT_STAGING_DIR = ".asset-staging";
const DEFAULT_CONCURRENCY = 4;
const MAX_CONCURRENCY = 16;
const RETRY_ATTEMPTS = 2;
const UPLOAD_TIMEOUT_MS = 120_000;
const ALLOWED_ROOTS = new Set(["templates", "blocks"]);
const SEGMENT_RE = /^[A-Za-z0-9._~-]+$/;
const ENV_NAME_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

const USAGE = `Upload template/block assets to ImageKit using getAsset()-compatible keys.

Usage:
  bun run assets:upload [source...] [options]

Sources:
  Files or folders under ${DEFAULT_STAGING_DIR}/ (default: ${DEFAULT_STAGING_DIR}/).
  Paths mirror CDN keys: ${DEFAULT_STAGING_DIR}/templates/<slug>/images/hero.webp
  You can also pass a key-like path relative to staging, for example:
    bun run assets:upload templates/splitly-landing/images
  Sources outside ${DEFAULT_STAGING_DIR}/ require --prefix.

Options:
  --prefix <folder>     CDN folder prefix for sources outside ${DEFAULT_STAGING_DIR}/
                        (e.g. --prefix templates/splitly-landing/images)
  --dry-run             List keys/URLs without calling ImageKit or needing a key
  --concurrency <n>     Parallel uploads, 1-${MAX_CONCURRENCY} (default: ${DEFAULT_CONCURRENCY})
  -h, --help            Show this help

Examples:
  bun run assets:upload --dry-run
  bun run assets:upload templates/splitly-landing
  bun run assets:upload blocks/hero-fintech/images
  bun run assets:upload ./downloads/new-images --prefix templates/splitly-landing/images`;

type CliOptions = {
  sources: string[];
  prefix?: string;
  dryRun: boolean;
  concurrency: number;
  help: boolean;
};

type AssetEntry = {
  sourcePath: string;
  key: string;
  fileName: string;
  folder: string;
  url: string;
};

type CollectedFile = {
  absolutePath: string;
  relativePath: string;
};

type ImageKitUploadResult = {
  url?: string;
  message?: string;
  error?: { message?: string };
};

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    sources: [],
    dryRun: false,
    concurrency: DEFAULT_CONCURRENCY,
    help: false,
  };
  let parseOptions = true;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];

    if (parseOptions && arg === "--") {
      parseOptions = false;
      continue;
    }
    if (parseOptions && (arg === "--help" || arg === "-h")) {
      options.help = true;
      continue;
    }
    if (parseOptions && arg === "--dry-run") {
      options.dryRun = true;
      continue;
    }
    if (parseOptions && (arg === "--prefix" || arg.startsWith("--prefix="))) {
      const value = arg === "--prefix" ? argv[++i] : arg.slice("--prefix=".length);
      if (!value) {
        throw new Error(
          "--prefix requires a value, e.g. --prefix templates/splitly-landing/images",
        );
      }
      if (options.prefix !== undefined) {
        throw new Error("--prefix can only be passed once.");
      }
      options.prefix = value;
      continue;
    }
    if (parseOptions && (arg === "--concurrency" || arg.startsWith("--concurrency="))) {
      const value = arg === "--concurrency" ? argv[++i] : arg.slice("--concurrency=".length);
      const parsed = Number(value);
      if (!Number.isInteger(parsed) || parsed < 1 || parsed > MAX_CONCURRENCY) {
        throw new Error(`--concurrency must be an integer between 1 and ${MAX_CONCURRENCY}.`);
      }
      options.concurrency = parsed;
      continue;
    }
    if (parseOptions && arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}\n\n${USAGE}`);
    }

    options.sources.push(arg);
  }

  return options;
}

/** Read .env.local so `bun scripts/upload-assets.ts` works like `bun run`. */
async function loadDotEnvLocal(): Promise<void> {
  const envPath = path.resolve(process.cwd(), ".env.local");
  let content: string;

  try {
    content = await readFile(envPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return;
    throw error;
  }

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const withoutExport = line.startsWith("export ")
      ? line.slice("export ".length).trim()
      : line;
    const separator = withoutExport.indexOf("=");
    if (separator <= 0) continue;

    const name = withoutExport.slice(0, separator).trim();
    if (!ENV_NAME_RE.test(name) || process.env[name] !== undefined) continue;

    let value = withoutExport.slice(separator + 1).trim();
    if (
      value.length >= 2 &&
      ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = value.slice(1, -1);
    } else {
      value = value.replace(/\s+#.*$/, "").trim();
    }
    process.env[name] = value;
  }
}

function resolveBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_ASSET_BASE_URL?.trim() || DEFAULT_BASE_URL;
  let url: URL;

  try {
    url = new URL(raw);
  } catch {
    throw new Error(`Invalid NEXT_PUBLIC_ASSET_BASE_URL: "${raw}" is not a valid URL.`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("Invalid NEXT_PUBLIC_ASSET_BASE_URL: only http(s) URLs are supported.");
  }
  if (url.search || url.hash) {
    throw new Error(
      "Invalid NEXT_PUBLIC_ASSET_BASE_URL: query strings and hashes are not supported.",
    );
  }

  return raw.replace(/\/+$/g, "");
}

function normalizeAssetKey(rawKey: string): string {
  const key = rawKey
    .replaceAll("\\", "/")
    .replace(/^\/+|\/+$/g, "")
    .replace(/\/+/g, "/");

  if (!key) throw new Error("Asset key is empty.");

  const segments = key.split("/");
  if (!ALLOWED_ROOTS.has(segments[0])) {
    throw new Error(
      `Asset key must start with "templates/" or "blocks/" (got "${rawKey}").`,
    );
  }
  if (segments.length < 2) {
    throw new Error(
      `Asset key needs a template/block slug and file name (got "${rawKey}").`,
    );
  }

  for (const segment of segments) {
    if (segment.startsWith(".") || !SEGMENT_RE.test(segment)) {
      throw new Error(
        `Asset key contains an unsupported path segment "${segment}" (in "${rawKey}"). ` +
          'Use only letters, numbers, ".", "_", "~", and "-".',
      );
    }
  }

  return key;
}

function keyParts(key: string): { fileName: string; folder: string } {
  const slash = key.lastIndexOf("/");
  const directory = slash === -1 ? "" : key.slice(0, slash);
  const fileName = slash === -1 ? key : key.slice(slash + 1);
  return { fileName, folder: directory ? `/${directory}` : "/" };
}

function isSameOrInside(child: string, parent: string): boolean {
  const relative = path.relative(parent, child);
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

async function pathExists(target: string): Promise<boolean> {
  try {
    await stat(target);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
    throw error;
  }
}

async function collectFiles(targetPath: string): Promise<CollectedFile[]> {
  const info = await stat(targetPath);

  if (info.isFile()) {
    return [{ absolutePath: targetPath, relativePath: path.basename(targetPath) }];
  }
  if (!info.isDirectory()) {
    throw new Error(`Unsupported source: ${targetPath}`);
  }

  const files: CollectedFile[] = [];

  async function walk(directory: string, relativePrefix: string): Promise<void> {
    const entries = await readdir(directory, { withFileTypes: true });
    entries.sort((a, b) => a.name.localeCompare(b.name));

    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      const absolutePath = path.join(directory, entry.name);
      const relativePath = relativePrefix
        ? `${relativePrefix}/${entry.name}`
        : entry.name;

      if (entry.isDirectory()) {
        await walk(absolutePath, relativePath);
      } else if (entry.isFile()) {
        files.push({ absolutePath, relativePath });
      }
    }
  }

  await walk(targetPath, "");
  return files;
}

async function resolveSource(
  rawSource: string,
  stagingDir: string,
): Promise<{ absolutePath: string; isStagingPath: boolean }> {
  const directPath = path.resolve(process.cwd(), rawSource);
  if (await pathExists(directPath)) {
    return {
      absolutePath: directPath,
      isStagingPath: isSameOrInside(directPath, stagingDir),
    };
  }

  if (!path.isAbsolute(rawSource)) {
    const fromStaging = path.resolve(stagingDir, rawSource);
    if (await pathExists(fromStaging)) {
      return { absolutePath: fromStaging, isStagingPath: true };
    }
  }

  throw new Error(
    `Source not found: "${rawSource}". Put files under ${DEFAULT_STAGING_DIR}/ or pass an existing path.`,
  );
}

async function discoverAssets(
  options: Pick<CliOptions, "sources" | "prefix">,
  stagingDir: string,
  baseUrl: string,
): Promise<AssetEntry[]> {
  const rawSources = options.sources.length > 0 ? options.sources : [DEFAULT_STAGING_DIR];
  const prefix = options.prefix ? normalizeAssetKey(options.prefix) : undefined;
  const entries: AssetEntry[] = [];
  const seen = new Map<string, string>();

  for (const rawSource of rawSources) {
    const resolved = await resolveSource(rawSource, stagingDir);

    if (!resolved.isStagingPath && !prefix) {
      throw new Error(
        `Source "${rawSource}" is outside ${DEFAULT_STAGING_DIR}/. ` +
          `Pass --prefix templates/<slug>/images (or blocks/<slug>/images) or move it under ${DEFAULT_STAGING_DIR}/.`,
      );
    }
    if (resolved.isStagingPath && prefix) {
      throw new Error(
        `--prefix cannot be used with a source inside ${DEFAULT_STAGING_DIR}/; ` +
          "the folder path already defines the asset key.",
      );
    }

    const files = await collectFiles(resolved.absolutePath);
    if (files.length === 0) {
      console.warn(`! No files found in "${rawSource}" — skipping.`);
      continue;
    }

    const sourceInfo = await stat(resolved.absolutePath);

    for (const file of files) {
      let key: string;

      if (resolved.isStagingPath) {
        const relativeToStaging = path
          .relative(stagingDir, file.absolutePath)
          .split(path.sep)
          .join("/");
        key = normalizeAssetKey(relativeToStaging);
      } else {
        const relativeForPrefix = sourceInfo.isFile()
          ? path.basename(file.absolutePath)
          : file.relativePath;
        key = normalizeAssetKey(`${prefix}/${relativeForPrefix}`);
      }

      const existing = seen.get(key);
      if (existing) {
        throw new Error(
          `Duplicate asset key "${key}" from "${existing}" and "${file.absolutePath}".`,
        );
      }
      seen.set(key, file.absolutePath);

      const { fileName, folder } = keyParts(key);
      entries.push({
        sourcePath: file.absolutePath,
        key,
        fileName,
        folder,
        url: `${baseUrl}/${key}`,
      });
    }
  }

  entries.sort((a, b) => a.key.localeCompare(b.key));
  return entries;
}

function mimeTypeFor(fileName: string): string {
  const extension = path.extname(fileName).toLowerCase();
  const types: Record<string, string> = {
    ".avif": "image/avif",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
  };
  return types[extension] ?? "application/octet-stream";
}

function extractErrorMessage(data: unknown, fallback: string): string {
  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    if (typeof record.message === "string" && record.message) return record.message;
    if (typeof record.error === "object" && record.error) {
      const nested = record.error as Record<string, unknown>;
      if (typeof nested.message === "string" && nested.message) return nested.message;
    }
  }
  return fallback;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function uploadAsset(entry: AssetEntry, authHeader: string): Promise<string> {
  const bytes = await readFile(entry.sourcePath);
  const arrayBuffer = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;

  let lastError: Error | undefined;

  for (let attempt = 0; attempt <= RETRY_ATTEMPTS; attempt++) {
    try {
      const form = new FormData();
      form.append(
        "file",
        new Blob([arrayBuffer], { type: mimeTypeFor(entry.fileName) }),
        entry.fileName,
      );
      form.append("fileName", entry.fileName);
      form.append("folder", entry.folder);
      form.append("useUniqueFileName", "false");
      form.append("overwriteFile", "true");

      const response = await fetch(DEFAULT_UPLOAD_URL, {
        method: "POST",
        headers: { Authorization: authHeader },
        body: form,
        signal: AbortSignal.timeout(UPLOAD_TIMEOUT_MS),
      });

      const rawText = await response.text();
      let data: ImageKitUploadResult | undefined;
      try {
        data = rawText ? (JSON.parse(rawText) as ImageKitUploadResult) : undefined;
      } catch {
        data = undefined;
      }

      if (response.ok) {
        return typeof data?.url === "string" && data.url ? data.url : entry.url;
      }

      const message = extractErrorMessage(
        data,
        (rawText || `HTTP ${response.status}`).slice(0, 300),
      );
      const error = new Error(`HTTP ${response.status}: ${message}`);
      const retryable = response.status === 429 || response.status >= 500;

      if (retryable && attempt < RETRY_ATTEMPTS) {
        lastError = error;
        await sleep(500 * 2 ** attempt);
        continue;
      }
      throw error;
    } catch (error) {
      if (error instanceof Error && error.message.startsWith("HTTP ")) throw error;
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < RETRY_ATTEMPTS) {
        await sleep(500 * 2 ** attempt);
        continue;
      }
      throw lastError;
    }
  }

  throw lastError ?? new Error("Upload failed.");
}

async function mapWithConcurrency<T>(
  items: T[],
  limit: number,
  task: (item: T) => Promise<void>,
): Promise<void> {
  let nextIndex = 0;

  async function worker(): Promise<void> {
    while (true) {
      const index = nextIndex++;
      if (index >= items.length) return;
      await task(items[index]);
    }
  }

  const workerCount = Math.min(limit, items.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
}

async function main(): Promise<void> {
  await loadDotEnvLocal();
  const options = parseArgs(process.argv.slice(2));

  if (options.help) {
    console.log(USAGE);
    return;
  }

  const baseUrl = resolveBaseUrl();
  const stagingDir = path.resolve(process.cwd(), DEFAULT_STAGING_DIR);
  const entries = await discoverAssets(options, stagingDir, baseUrl);

  if (entries.length === 0) {
    console.error(
      `No assets found. Put files under ${DEFAULT_STAGING_DIR}/templates/<slug>/... ` +
        `or ${DEFAULT_STAGING_DIR}/blocks/<slug>/... first.`,
    );
    process.exitCode = 1;
    return;
  }

  if (options.dryRun) {
    console.log(`Dry run — ${entries.length} asset(s) would be uploaded to ${baseUrl}:`);
    for (const entry of entries) {
      console.log(`  getAsset("${entry.key}") -> ${entry.url}`);
    }
    console.log("Dry run only — no files were uploaded.");
    return;
  }

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim();
  if (!privateKey) {
    throw new Error(
      "IMAGEKIT_PRIVATE_KEY is missing. Add it to .env.local (see .env.example) and try again.",
    );
  }

  const authHeader = `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`;
  console.log(
    `Uploading ${entries.length} asset(s) to ${baseUrl} (concurrency ${options.concurrency})...`,
  );

  let completed = 0;
  const uploaded: AssetEntry[] = [];
  const failures: { key: string; message: string }[] = [];

  await mapWithConcurrency(entries, options.concurrency, async (entry) => {
    try {
      const finalUrl = await uploadAsset(entry, authHeader);
      uploaded.push(entry);
      completed++;
      console.log(`✓ [${completed}/${entries.length}] ${entry.key} -> ${finalUrl}`);
    } catch (error) {
      completed++;
      const message = error instanceof Error ? error.message : String(error);
      failures.push({ key: entry.key, message });
      console.error(`✗ [${completed}/${entries.length}] ${entry.key}: ${message}`);
    }
  });

  console.log("");

  if (uploaded.length > 0) {
    console.log(`Uploaded ${uploaded.length}/${entries.length} asset(s). Use these in code:`);
    for (const entry of [...uploaded].sort((a, b) => a.key.localeCompare(b.key))) {
      console.log(`  getAsset("${entry.key}") -> ${entry.url}`);
    }
  }

  if (failures.length > 0) {
    console.error(`\nFailed ${failures.length}/${entries.length} asset(s):`);
    for (const failure of [...failures].sort((a, b) => a.key.localeCompare(b.key))) {
      console.error(`  - ${failure.key}: ${failure.message}`);
    }
    process.exitCode = 1;
  } else {
    console.log(`\nDone — all ${entries.length} asset(s) uploaded.`);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
