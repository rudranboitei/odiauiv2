import { expect, test } from "bun:test";
import fs from "node:fs";

test("curved-carousel source, shim, and demo exist with exports", () => {
  const sourcePath = "registry/odiaui/components/curved-carousel.tsx";
  expect(fs.existsSync(sourcePath)).toBe(true);
  const source = fs.readFileSync(sourcePath, "utf8");
  expect(source.startsWith('"use client";')).toBe(true);
  expect(source).toContain("export function CurvedCarousel");
  expect(source).toContain("export default CurvedCarousel;");
  expect(source).toContain('from "@/lib/assets"');
  expect(source).toContain("blocks/curved-carousel/images/");
  expect(source).not.toContain("burst.shopifycdn.com");

  expect(fs.readFileSync("components/ui/curved-carousel.tsx", "utf8")).toContain(
    'export * from "@/registry/odiaui/components/curved-carousel"',
  );
  const demo = fs.readFileSync("components/demos/curved-carousel-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/curved-carousel");
  expect(demo).toContain("ScaledStagePreview");
});

test("registry includes curved-carousel as a ui component", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "curved-carousel");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.registryDependencies).toEqual(["utils"]);
  expect(item.files).toEqual([
    {
      path: "registry/odiaui/components/curved-carousel.tsx",
      type: "registry:ui",
    },
    {
      path: "lib/assets.ts",
      type: "registry:lib",
    },
  ]);
});

test("portfolio-hero imports curved-carousel and declares the registry dependency", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "portfolio-hero");
  expect(item?.registryDependencies).toContain("https://odiaui.xyz/r/curved-carousel.json");

  const source = fs.readFileSync("registry/odiaui/blocks/portfolio-hero/portfolio-hero.tsx", "utf8");
  expect(source).toContain('from "@/components/ui/curved-carousel"');
  expect(source).toContain("export function PortfolioHero");
  expect(source).toContain("export default PortfolioHero;");
});

test("lib/registry registers curved-carousel and portfolio-hero", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "curved-carousel"');
  expect(source).toContain('source: "components/curved-carousel.tsx"');
  expect(source).toContain('target: "components/ui/curved-carousel.tsx"');
  expect(source).toContain('slug: "portfolio-hero"');
  expect(source).toContain("CurvedCarouselDemo");
  expect(source).toContain("PortfolioHeroDemo");
});

test("built registry json exists for curved-carousel and portfolio-hero", () => {
  const carousel = JSON.parse(fs.readFileSync("public/r/curved-carousel.json", "utf8"));
  expect(carousel.name).toBe("curved-carousel");
  expect(carousel.type).toBe("registry:ui");
  expect(carousel.files).toHaveLength(2);
  const sourceFile = carousel.files.find(
    (file: any) => file.path === "registry/odiaui/components/curved-carousel.tsx",
  );
  expect(sourceFile?.content).toContain("export default CurvedCarousel;");
  expect(sourceFile?.content).toContain('from "@/lib/assets"');
  const assetsFile = carousel.files.find((file: any) => file.path === "lib/assets.ts");
  expect(assetsFile?.type).toBe("registry:lib");
  expect(assetsFile?.content).toContain("export function getAsset");

  const hero = JSON.parse(fs.readFileSync("public/r/portfolio-hero.json", "utf8"));
  expect(hero.name).toBe("portfolio-hero");
  expect(hero.type).toBe("registry:block");
  expect(hero.registryDependencies).toContain("https://odiaui.xyz/r/curved-carousel.json");
  expect(hero.files[0].content).toContain("export default PortfolioHero;");

  expect(fs.existsSync("public/r/curved-showcase-hero.json")).toBe(false);

  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "curved-carousel")).toBe(true);
  expect(bundled.items.some((item: any) => item.name === "portfolio-hero")).toBe(true);
  expect(bundled.items.some((item: any) => item.name === "curved-showcase-hero")).toBe(false);
});
