import { expect, test } from "bun:test";
import fs from "node:fs";

test("fintech-landing includes all App Router pages and layout", () => {
  const expectedTargets = [
    "app/layout.tsx",
    "app/page.tsx",
    "app/about/page.tsx",
    "app/pricing/page.tsx",
    "app/developers/page.tsx",
    "app/contact/page.tsx",
    "components/templates/fintech-landing/page.tsx",
  ];

  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "fintech-landing");
  expect(item).toBeTruthy();
  expect(item.files.map((f: any) => f.target)).toEqual(expectedTargets);
  expect(item.registryDependencies).toContain("https://odiaui.xyz/r/contact-fintech.json");
  expect(item.registryDependencies).toContain("https://odiaui.xyz/r/team-carousel-fintech.json");

  const built = JSON.parse(fs.readFileSync("public/r/fintech-landing.json", "utf8"));
  expect(built.files.map((f: any) => f.target)).toEqual(expectedTargets);
  for (const file of built.files) {
    expect(file.content?.length).toBeGreaterThan(0);
    if (file.target.startsWith("app/")) {
      expect(file.type).toBe("registry:page");
    }
  }
});

test("ganesh-glass-house includes pages, metadata routes, components, hosted asset helper, and env example", () => {
  const expectedTargets = [
    "app/layout.tsx",
    "app/page.tsx",
    "app/about/page.tsx",
    "app/products/page.tsx",
    "app/gallery/page.tsx",
    "app/contact/page.tsx",
    "app/privacy/page.tsx",
    "app/opengraph-image.tsx",
    "app/twitter-image.tsx",
    "app/apple-icon.tsx",
    "app/icon.svg",
    "components/templates/ganesh-glass-house/page.tsx",
    "components/ganesh-glass-house/styles.tsx",
    "components/ganesh-glass-house/Symbols.tsx",
    "components/ganesh-glass-house/Header.tsx",
    "components/ganesh-glass-house/Footer.tsx",
    "components/ganesh-glass-house/Interactions.tsx",
    "components/ganesh-glass-house/Hero.tsx",
    "components/ganesh-glass-house/Stats.tsx",
    "components/ganesh-glass-house/About.tsx",
    "components/ganesh-glass-house/Owner.tsx",
    "components/ganesh-glass-house/Services.tsx",
    "components/ganesh-glass-house/Products.tsx",
    "components/ganesh-glass-house/Why.tsx",
    "components/ganesh-glass-house/HowItWorks.tsx",
    "components/ganesh-glass-house/Serve.tsx",
    "components/ganesh-glass-house/Work.tsx",
    "components/ganesh-glass-house/Instagram.tsx",
    "components/ganesh-glass-house/Reviews.tsx",
    "components/ganesh-glass-house/Faq.tsx",
    "components/ganesh-glass-house/Enquiry.tsx",
    "components/ganesh-glass-house/ContactCta.tsx",
    "components/ganesh-glass-house/index.ts",
    "components/ganesh-glass-house/ganesh-glass-house.css",
    "~/public/icon-512.svg",
    "~/.env.example",
  ];

  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "ganesh-glass-house");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:block");
  expect(item.files.find((f: any) => f.path === "lib/assets.ts")).toEqual({
    path: "lib/assets.ts",
    type: "registry:lib",
  });
  expect(
    item.files.filter((f: any) => f.path !== "lib/assets.ts").map((f: any) => f.target),
  ).toEqual(expectedTargets);
  expect(item.registryDependencies ?? []).toEqual([]);
  expect(item.dependencies ?? []).toEqual([]);
  expect(item.files.find((f: any) => f.target === "~/.env.example")?.path).toBe(
    "registry/odiaui/templates/ganesh-glass-house/.env.example",
  );
  expect(Object.keys(item.css)).toEqual([
    '@import "../components/ganesh-glass-house/ganesh-glass-house.css"',
  ]);
  expect(fs.existsSync("public/templates/ganesh-glass-house")).toBe(false);
  expect(fs.existsSync("registry/odiaui/templates/ganesh-glass-house/public/templates")).toBe(false);
  expect(item.files.some((f: any) => (f.target ?? "").includes("~/public/templates/"))).toBe(false);
  expect(item.files.some((f: any) => f.path.includes("/public/templates/"))).toBe(false);
  const scaffoldTargets = [
    "package.json",
    "next.config.ts",
    "postcss.config.mjs",
    "tsconfig.json",
    ".gitignore",
    "bun.lock",
    "README.md",
  ];
  for (const file of item.files) {
    const target = file.target ?? "";
    expect(scaffoldTargets.some((s) => target === s || target.endsWith(`/${s}`))).toBe(false);
    expect(target.endsWith(".jpg")).toBe(false);
  }

  const built = JSON.parse(fs.readFileSync("public/r/ganesh-glass-house.json", "utf8"));
  expect(built.files.find((f: any) => f.path === "lib/assets.ts")).toMatchObject({
    path: "lib/assets.ts",
    type: "registry:lib",
  });
  expect(
    built.files
      .filter((f: any) => f.path !== "lib/assets.ts")
      .map((f: any) => f.target),
  ).toEqual(expectedTargets);
  for (const file of built.files) {
    expect(file.content?.length).toBeGreaterThan(0);
    const target = file.target ?? "";
    if (target.startsWith("app/") && target.endsWith(".tsx")) {
      expect(file.type).toBe("registry:page");
    }
    if (target === "~/public/icon-512.svg") {
      expect(file.type).toBe("registry:file");
      expect(file.content.startsWith("<svg")).toBe(true);
      expect(file.content).toContain("data:image/");
      expect(file.content).not.toMatch(/\.jpe?g/);
    }
    if (target.endsWith(".tsx")) {
      expect(file.content).not.toContain("React.CSSProperties");
      expect(file.content).not.toMatch(/\/(?:images|icons)\/[^"'\s]+\.jpe?g/);
      expect(file.content).not.toMatch(/\b(?:max-md|xs|sm|md|lg):/);
    }
  }
  const assetHelper = built.files.find((f: any) => f.path === "lib/assets.ts");
  expect(assetHelper?.content).toContain("export function getAsset(path: string): string");
  expect(assetHelper?.content).toContain("NEXT_PUBLIC_ASSET_BASE_URL");
  expect(assetHelper?.content).toContain("https://ik.imagekit.io/che2imyod");
  const envExample = built.files.find((f: any) => f.target === "~/.env.example");
  expect(envExample?.content).toContain(
    "NEXT_PUBLIC_ASSET_BASE_URL=https://ik.imagekit.io/che2imyod",
  );
  for (const file of built.files) {
    if (!file.target?.endsWith(".tsx")) continue;
    expect(file.content).not.toMatch(/["'`]\/(?:images|icons)\//);
  }
  const services = built.files.find((f: any) => f.target?.endsWith("/Services.tsx"));
  expect(services?.content).toContain(
    'getAsset("templates/ganesh-glass-house/icons/check.svg")',
  );
  const hero = built.files.find((f: any) => f.target?.endsWith("/Hero.tsx"));
  expect(hero?.content).toContain(
    'getAsset("templates/ganesh-glass-house/images/hero.svg")',
  );
  expect(hero?.content).not.toContain('src="/images/');
  const css = built.files.find((f: any) => f.target?.endsWith("ganesh-glass-house.css"));
  expect(css?.content).toContain(".gh-surface");
  expect(css?.content).toContain("--color-gh-page: #fafafa");
  expect(css?.content).toContain("--color-gh-page: #0f0f10");
  expect(css?.content).toContain(':root.dark:not([data-theme="light"]) .gh-surface');
  expect(css?.content).toContain(':root[data-theme="dark"] .gh-surface');
  expect(css?.content).toContain("@media (prefers-color-scheme: dark)");
  expect(css?.content).toContain(":root:not(.light):not([data-theme=\"light\"]) .gh-surface");
  expect(css?.content).not.toMatch(/(^|\n)\s*@import\s/);
});

test("splitly-landing includes all App Router pages, layout, and motion index", () => {
  const expectedTargets = [
    "app/layout.tsx",
    "app/page.tsx",
    "app/about/page.tsx",
    "components/templates/splitly-landing/page.tsx",
    "components/splitly/index.ts",
  ];

  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "splitly-landing");
  expect(item).toBeTruthy();
  expect(item.files.map((f: any) => f.target)).toEqual(expectedTargets);

  const built = JSON.parse(fs.readFileSync("public/r/splitly-landing.json", "utf8"));
  expect(built.files.map((f: any) => f.target)).toEqual(expectedTargets);
  for (const file of built.files) {
    expect(file.content?.length).toBeGreaterThan(0);
    if (file.target.startsWith("app/")) {
      expect(file.type).toBe("registry:page");
    }
  }
});
