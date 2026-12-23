/**
 * Centralized URL builder for template and block assets.
 *
 * Asset paths are provider-independent keys, for example:
 *   getAsset("templates/ganesh-glass-house/images/hero.svg")
 *
 * The base URL comes from NEXT_PUBLIC_ASSET_BASE_URL:
 *   - ImageKit (default): https://ik.imagekit.io/che2imyod
 *   - Cloudflare R2:      https://assets.odiaui.xyz
 *
 * Assets are hosted on the CDN and are not bundled into the repository.
 */

const DEFAULT_ASSET_BASE_URL = "https://ik.imagekit.io/che2imyod";
const SCHEME_RE = /^[A-Za-z][A-Za-z\d+.-]*:/;
const SEGMENT_RE = /^[A-Za-z0-9._~-]+$/;
const BASE_URL_ENV = "NEXT_PUBLIC_ASSET_BASE_URL";

function getBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_ASSET_BASE_URL?.trim();
  if (!raw) return DEFAULT_ASSET_BASE_URL;

  if (SCHEME_RE.test(raw)) {
    let url: URL;
    try {
      url = new URL(raw);
    } catch {
      throw new Error(`Invalid ${BASE_URL_ENV}: "${raw}" is not a valid URL.`);
    }

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error(`Invalid ${BASE_URL_ENV}: only http(s) URLs are supported.`);
    }

    if (url.search || url.hash) {
      throw new Error(`Invalid ${BASE_URL_ENV}: base URL must not include a query string or hash.`);
    }

    return url.toString().replace(/\/+$/, "");
  }

  if (raw.startsWith("/") && !raw.startsWith("//")) {
    return raw.replace(/\/+$/, "");
  }

  throw new Error(`Invalid ${BASE_URL_ENV}: expected an http(s) URL or a root-relative path.`);
}

/**
 * Build a public URL for a template or block asset.
 *
 * @param path Relative, provider-independent asset path (leading/trailing slashes are ignored).
 * @returns The full hosted asset URL.
 */
export function getAsset(path: string): string {
  if (typeof path !== "string") {
    throw new TypeError("getAsset(path) expects a string.");
  }

  const value = path.trim();
  if (!value) {
    throw new Error("getAsset(path) requires a non-empty asset path.");
  }

  if (/^\/\/[^/]/.test(value) || SCHEME_RE.test(value)) {
    throw new Error(`getAsset(path) requires a relative asset path, received "${path}".`);
  }

  if (value.includes("\\") || value.includes("?") || value.includes("#")) {
    throw new Error(`getAsset(path) received an invalid asset path "${path}".`);
  }

  const segments = value.split("/").filter((segment) => segment.length > 0);
  if (segments.length === 0) {
    throw new Error("getAsset(path) requires a non-empty asset path.");
  }

  for (const segment of segments) {
    if (segment === "." || segment === "..") {
      throw new Error(`getAsset(path) does not allow "." or ".." path segments: "${path}".`);
    }
    if (!SEGMENT_RE.test(segment)) {
      throw new Error(
        `getAsset(path) received an invalid segment "${segment}". Use letters, numbers, ".", "_", "~" or "-".`,
      );
    }
  }

  const relativePath = segments.join("/");
  const baseUrl = getBaseUrl();
  return baseUrl ? `${baseUrl}/${relativePath}` : `/${relativePath}`;
}
