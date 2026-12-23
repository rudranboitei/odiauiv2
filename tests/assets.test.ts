import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { getAsset } from "../lib/assets";

const original = process.env.NEXT_PUBLIC_ASSET_BASE_URL;

beforeEach(() => {
  delete process.env.NEXT_PUBLIC_ASSET_BASE_URL;
});

afterEach(() => {
  if (original === undefined) {
    delete process.env.NEXT_PUBLIC_ASSET_BASE_URL;
  } else {
    process.env.NEXT_PUBLIC_ASSET_BASE_URL = original;
  }
});

describe("getAsset", () => {
  test("defaults to the hosted ImageKit URL when no base URL is set", () => {
    expect(getAsset("templates/ganesh-glass-house/images/hero.svg")).toBe(
      "https://ik.imagekit.io/che2imyod/templates/ganesh-glass-house/images/hero.svg",
    );
  });

  test("builds an ImageKit URL from NEXT_PUBLIC_ASSET_BASE_URL", () => {
    process.env.NEXT_PUBLIC_ASSET_BASE_URL = "https://ik.imagekit.io/YOUR_IMAGEKIT_ID";
    expect(getAsset("templates/ganesh-glass-house/images/hero.svg")).toBe(
      "https://ik.imagekit.io/YOUR_IMAGEKIT_ID/templates/ganesh-glass-house/images/hero.svg",
    );
  });

  test("normalizes leading, trailing, repeated slashes and surrounding whitespace", () => {
    process.env.NEXT_PUBLIC_ASSET_BASE_URL = "https://ik.imagekit.io/demo///";
    expect(getAsset("  ///templates//ganesh-glass-house/images/hero.svg///  ")).toBe(
      "https://ik.imagekit.io/demo/templates/ganesh-glass-house/images/hero.svg",
    );
  });

  test("switches providers by changing only the environment variable", () => {
    process.env.NEXT_PUBLIC_ASSET_BASE_URL = "https://assets.odiaui.xyz";
    expect(getAsset("templates/ganesh-glass-house/images/work-1.svg")).toBe(
      "https://assets.odiaui.xyz/templates/ganesh-glass-house/images/work-1.svg",
    );
  });

  test("supports root-relative and localhost base URLs", () => {
    process.env.NEXT_PUBLIC_ASSET_BASE_URL = "/static-assets/";
    expect(getAsset("blocks/demo/images/a.svg")).toBe("/static-assets/blocks/demo/images/a.svg");

    process.env.NEXT_PUBLIC_ASSET_BASE_URL = "http://localhost:3000/assets";
    expect(getAsset("blocks/demo/images/a.svg")).toBe("http://localhost:3000/assets/blocks/demo/images/a.svg");

    process.env.NEXT_PUBLIC_ASSET_BASE_URL = "/";
    expect(getAsset("templates/x/hero.svg")).toBe("/templates/x/hero.svg");
  });

  test("rejects invalid asset paths", () => {
    const invalid = [
      "",
      "   ",
      "/",
      "https://example.com/hero.jpg",
      "http://example.com/hero.jpg",
      "//example.com/hero.jpg",
      "data:image/svg+xml,abc",
      "javascript:alert(1)",
      "templates/../secret.svg",
      "templates/./hero.svg",
      "./templates/hero.svg",
      "../templates/hero.svg",
      "templates\\hero.svg",
      "templates/hero.svg?w=100",
      "templates/hero.svg#top",
      "templates/hero image.svg",
    ];

    for (const path of invalid) {
      expect(() => getAsset(path)).toThrow();
    }
  });

  test("rejects invalid base URLs", () => {
    const invalid = [
      "ftp://ik.imagekit.io/demo",
      "not-a-url",
      "//ik.imagekit.io/demo",
      "https://ik.imagekit.io/demo?x=1",
      "https://ik.imagekit.io/demo#hash",
      "https://",
    ];

    for (const base of invalid) {
      process.env.NEXT_PUBLIC_ASSET_BASE_URL = base;
      expect(() => getAsset("templates/ganesh-glass-house/images/hero.svg")).toThrow();
    }
  });
});
