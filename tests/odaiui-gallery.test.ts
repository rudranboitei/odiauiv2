import { expect, test } from "bun:test";
import fs from "node:fs";

test("odaiui-gallery source and demo exist with exports", () => {
  const sourcePath = "registry/odiaui/components/odaiui-gallery.tsx";
  expect(fs.existsSync(sourcePath)).toBe(true);
  const source = fs.readFileSync(sourcePath, "utf8");
  expect(source.startsWith('"use client"')).toBe(true);
  expect(source).toContain("export type OdaiuiGalleryImage");
  expect(source).toContain("export type OdaiuiGalleryHeadline");
  expect(source).toContain('export type OdaiuiGalleryFormation = "halo" | "orbit" | "tunnel"');
  expect(source).toContain("export type OdaiuiGalleryProps");
  expect(source).toContain("export function OdaiuiGallery");
  expect(source).toContain("export default OdaiuiGallery");
  expect(source).toContain('from "motion/react"');
  expect(source).not.toContain('from "@/lib/utils"');
  expect(source).not.toContain("Aureole");

  const demo = fs.readFileSync("components/demos/odaiui-gallery-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/odaiui-gallery");
  expect(demo).toContain("export function OdaiuiGalleryDemo");
  expect(demo).toContain("export function OdaiuiGalleryFullPreview");
  expect(demo).toContain("fonts.googleapis.com");
  expect(demo).toContain("Figtree");
  expect(demo).toContain("Instrument+Serif");
  expect(demo).toContain('scrollLength="100%"');
  expect(demo).toContain("[&>div]:h-full");
  expect(demo).toContain("[[data-catalog-card]_&]:h-full");
  expect(demo).toContain("picsum.photos");
});

test("registry includes odaiui-gallery as a ui component", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "odaiui-gallery");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.title).toBe("Odaiui Gallery");
  expect(item.dependencies).toEqual(["motion"]);
  expect(item.registryDependencies).toBeUndefined();
  expect(item.files).toEqual([
    {
      path: "registry/odiaui/components/odaiui-gallery.tsx",
      type: "registry:ui",
    },
  ]);
});

test("lib/registry registers odaiui-gallery with props", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "odaiui-gallery"');
  expect(source).toContain('source: "components/odaiui-gallery.tsx"');
  expect(source).toContain('target: "components/ui/odaiui-gallery.tsx"');
  expect(source).toContain('deps: "motion"');
  expect(source).toContain("OdaiuiGalleryDemo");
  expect(source).toContain("OdaiuiGalleryFullPreview");
  expect(source).toContain("preview: <OdaiuiGalleryDemo />");
  expect(source).toContain("fullPreview: <OdaiuiGalleryFullPreview />");
  for (const prop of [
    "images",
    "headlines",
    "formations",
    "count",
    "speed",
    "depth",
    "scrollLength",
    "scrollContainer",
    "showControls",
    "className",
    "titleClassName",
  ]) {
    expect(source).toContain(`name: "${prop}"`);
  }
});

test("odaiui-gallery is grouped under Components with a New badge", () => {
  const nav = fs.readFileSync("lib/nav.ts", "utf8");
  const newSlugs = nav.match(/NEW_SLUGS = new Set\(\[([\s\S]*?)\]\)/)?.[1] ?? "";
  const textSlugs = nav.match(/TEXT_ANIMATION_SLUGS = new Set\(\[([\s\S]*?)\]\)/)?.[1] ?? "";
  expect(newSlugs).toContain('"odaiui-gallery"');
  expect(textSlugs).not.toContain('"odaiui-gallery"');
  const readme = fs.readFileSync("README.md", "utf8");
  expect(readme).toContain("### Components (`33`)");
  expect(readme).toContain("**Odaiui Gallery**");
  expect(readme).toContain("https://odiaui.xyz/docs/odaiui-gallery");
  expect(fs.readFileSync("app/(site)/components/page.tsx", "utf8")).toContain("Odaiui Gallery");
});

test("built registry json exists for odaiui-gallery", () => {
  const built = JSON.parse(fs.readFileSync("public/r/odaiui-gallery.json", "utf8"));
  expect(built.name).toBe("odaiui-gallery");
  expect(built.type).toBe("registry:ui");
  expect(built.files).toHaveLength(1);
  expect(built.files[0].path).toBe("registry/odiaui/components/odaiui-gallery.tsx");
  expect(built.files[0].content).toContain("export function OdaiuiGallery");
  expect(built.files[0].content).toContain("export default OdaiuiGallery");
  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "odaiui-gallery")).toBe(true);
});
