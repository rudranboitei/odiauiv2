import { expect, test } from "bun:test";
import fs from "node:fs";

const heroes = [
  {
    name: "portfolio-hero",
    component: "PortfolioHero",
    source: "registry/odiaui/blocks/portfolio-hero/portfolio-hero.tsx",
    target: "components/portfolio-hero.tsx",
    deps: [],
    registryDependencies: ["utils", "https://odiaui.xyz/r/curved-carousel.json"],
  },
  {
    name: "expanding-hero",
    component: "ExpandingHero",
    source: "registry/odiaui/blocks/expanding-hero/expanding-hero.tsx",
    target: "components/expanding-hero.tsx",
    deps: ["motion"],
    registryDependencies: ["https://odiaui.xyz/r/logo-intro.json"],
    assets: true,
  },
  {
    name: "shrinking-hero",
    component: "ShrinkingHero",
    source: "registry/odiaui/blocks/shrinking-hero/shrinking-hero.tsx",
    target: "components/shrinking-hero.tsx",
    deps: ["motion"],
    registryDependencies: ["utils"],
    assets: true,
  },
];

test("hero block sources and demos exist with named and default exports", () => {
  for (const hero of heroes) {
    expect(fs.existsSync(hero.source)).toBe(true);
    const source = fs.readFileSync(hero.source, "utf8");
    expect(source.startsWith('"use client";')).toBe(true);
    expect(source).toContain(`export function ${hero.component}`);
    expect(source).toContain(`export default ${hero.component};`);

    const demoPath = `components/demos/${hero.name}-demo.tsx`;
    expect(fs.existsSync(demoPath)).toBe(true);
    const demo = fs.readFileSync(demoPath, "utf8");
    expect(demo).toContain(`@/registry/odiaui/blocks/${hero.name}/${hero.name}`);
    expect(demo).toContain("ScaledStagePreview");
  }
});

test("registry includes all hero blocks with expected file targets", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  for (const hero of heroes) {
    const item = reg.items.find((i: any) => i.name === hero.name);
    expect(item).toBeTruthy();
    expect(item.type).toBe("registry:block");
    expect(item.dependencies ?? []).toEqual(hero.deps);
    expect(item.registryDependencies).toEqual(hero.registryDependencies);
    const expectedFiles = [
      {
        path: hero.source,
        type: "registry:component",
        target: hero.target,
      },
      ...(hero.assets ? [{ path: "lib/assets.ts", type: "registry:lib" }] : []),
    ];
    expect(item.files).toEqual(expectedFiles);
  }
});

test("lib/registry registers all hero blocks for docs and previews", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  for (const hero of heroes) {
    expect(source).toContain(`slug: "${hero.name}"`);
    expect(source).toContain(`source: "blocks/${hero.name}/${hero.name}.tsx"`);
    expect(source).toContain(`target: "${hero.target}"`);
    expect(source).toContain(`${hero.component}Demo`);
  }
  expect(source).not.toContain("curved-showcase-hero");
});

test("built registry json exists for all hero blocks", () => {
  for (const hero of heroes) {
    const built = JSON.parse(fs.readFileSync(`public/r/${hero.name}.json`, "utf8"));
    expect(built.name).toBe(hero.name);
    expect(built.type).toBe("registry:block");
    expect(built.files).toHaveLength(hero.assets ? 2 : 1);
    const sourceFile = built.files.find((file: any) => file.path === hero.source);
    expect(sourceFile?.target).toBe(hero.target);
    expect(sourceFile?.content).toContain(`export function ${hero.component}`);
    expect(sourceFile?.content).toContain(`export default ${hero.component};`);
    if (hero.assets) {
      const assetsFile = built.files.find((file: any) => file.path === "lib/assets.ts");
      expect(assetsFile?.type).toBe("registry:lib");
      expect(assetsFile?.content).toContain("export function getAsset");
    }
  }

  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  for (const hero of heroes) {
    expect(bundled.items.some((item: any) => item.name === hero.name)).toBe(true);
  }
});

test("blocks catalog metadata mentions the hero blocks", () => {
  const page = fs.readFileSync("app/(site)/blocks/page.tsx", "utf8");
  for (const hero of heroes) expect(page).toContain(hero.component.replace(/([a-z])([A-Z])/g, "$1 $2"));
});

test("expanding-hero imports logo-intro and hosts its media", () => {
  const source = fs.readFileSync("registry/odiaui/blocks/expanding-hero/expanding-hero.tsx", "utf8");
  for (const token of [
    'from "@/components/ui/logo-intro"',
    "LogoBox",
    "LogoIntro",
    'from "@/lib/assets"',
    "applyLink?:",
    "exploreLink?:",
    "videoSrc?:",
    "poster?:",
    'getAsset("blocks/expanding-hero/videos/hero-720.mp4")',
    'getAsset("blocks/expanding-hero/videos/hero-360.mp4")',
    'getAsset("blocks/expanding-hero/images/poster.jpg")',
  ]) {
    expect(source).toContain(token);
  }
  expect(source).not.toContain("assets.mixkit.co");
  expect(source).not.toContain("burst.shopifycdn.com");

  const registry = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(registry).toContain('slug: "expanding-hero"');
  for (const prop of ["videoSrc", "poster", "links", "applyLink", "exploreLink"]) {
    expect(registry).toContain(`name: "${prop}"`);
  }
});

test("shrinking-hero exposes video, action, and gallery props", () => {
  const source = fs.readFileSync("registry/odiaui/blocks/shrinking-hero/shrinking-hero.tsx", "utf8");
  for (const token of [
    "export type ShrinkingHeroImage",
    "videoSrc?: string",
    "poster?: string",
    "action?: { label: string; href: string }",
    "sectionTitle?: ReactNode",
    "images?: ShrinkingHeroImage[]",
    'from "@/lib/utils"',
    'from "@/lib/assets"',
    'getAsset("blocks/shrinking-hero/videos/hero.mp4")',
    'getAsset("blocks/shrinking-hero/images/poster.jpg")',
    'getAsset("blocks/shrinking-hero/images/plan.jpg")',
  ]) {
    expect(source).toContain(token);
  }
  expect(source).not.toContain("burst.shopifycdn.com");
  expect(source).not.toContain("assets.mixkit.co");

  const registry = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(registry).toContain('deps: "motion clsx tailwind-merge"');
  for (const prop of ["videoSrc", "poster", "sectionTitle", "images"]) {
    expect(registry).toContain(`name: "${prop}"`);
  }
});
