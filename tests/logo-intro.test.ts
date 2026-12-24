import { expect, test } from "bun:test";
import fs from "node:fs";

test("logo-intro source, shim, and demo exist with exports", () => {
  const sourcePath = "registry/odiaui/components/logo-intro.tsx";
  expect(fs.existsSync(sourcePath)).toBe(true);
  const source = fs.readFileSync(sourcePath, "utf8");
  expect(source.startsWith('"use client";')).toBe(true);
  expect(source).toContain("export function LogoBox");
  expect(source).toContain("export function LogoIntro");
  expect(source).toContain("export default LogoIntro;");

  expect(fs.readFileSync("components/ui/logo-intro.tsx", "utf8")).toContain(
    'export * from "@/registry/odiaui/components/logo-intro"',
  );
  const demo = fs.readFileSync("components/demos/logo-intro-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/logo-intro");
  expect(demo).toContain("ScaledStagePreview");
});

test("registry includes logo-intro as a ui component", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "logo-intro");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.dependencies).toEqual(["motion"]);
  expect(item.registryDependencies).toEqual(["utils"]);
  expect(item.files).toEqual([
    {
      path: "registry/odiaui/components/logo-intro.tsx",
      type: "registry:ui",
    },
  ]);
});

test("expanding-hero imports logo-intro and declares the registry dependency", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "expanding-hero");
  expect(item?.registryDependencies).toContain("https://odiaui.xyz/r/logo-intro.json");
  expect(item?.files).toContainEqual({ path: "lib/assets.ts", type: "registry:lib" });

  const source = fs.readFileSync("registry/odiaui/blocks/expanding-hero/expanding-hero.tsx", "utf8");
  expect(source).toContain('from "@/components/ui/logo-intro"');
  expect(source).toContain("export function ExpandingHero");
  expect(source).toContain("export default ExpandingHero;");
});

test("lib/registry registers logo-intro and expanding-hero", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "logo-intro"');
  expect(source).toContain('source: "components/logo-intro.tsx"');
  expect(source).toContain('target: "components/ui/logo-intro.tsx"');
  expect(source).toContain("LogoIntroDemo");
  expect(source).toContain('deps: "motion clsx tailwind-merge"');
  for (const prop of ["mark", "wordmark", "background", "children", "className"]) {
    expect(source).toContain(`name: "${prop}"`);
  }
  expect(source).toContain('slug: "expanding-hero"');
  expect(source).toContain('name: "videoSrc"');
  expect(source).toContain('name: "poster"');
  expect(source).toContain('name: "applyLink"');
  expect(source).toContain('name: "exploreLink"');
});

test("built registry json exists for logo-intro and expanding-hero", () => {
  const logo = JSON.parse(fs.readFileSync("public/r/logo-intro.json", "utf8"));
  expect(logo.name).toBe("logo-intro");
  expect(logo.type).toBe("registry:ui");
  expect(logo.files).toHaveLength(1);
  expect(logo.files[0].path).toBe("registry/odiaui/components/logo-intro.tsx");
  expect(logo.files[0].content).toContain("export function LogoIntro");
  expect(logo.files[0].content).toContain("export default LogoIntro;");

  const hero = JSON.parse(fs.readFileSync("public/r/expanding-hero.json", "utf8"));
  expect(hero.name).toBe("expanding-hero");
  expect(hero.type).toBe("registry:block");
  expect(hero.registryDependencies).toContain("https://odiaui.xyz/r/logo-intro.json");
  const sourceFile = hero.files.find(
    (file: any) => file.path === "registry/odiaui/blocks/expanding-hero/expanding-hero.tsx",
  );
  expect(sourceFile?.content).toContain("@/components/ui/logo-intro");
  expect(sourceFile?.content).toContain("export default ExpandingHero;");
  const assetsFile = hero.files.find((file: any) => file.path === "lib/assets.ts");
  expect(assetsFile?.type).toBe("registry:lib");
  expect(assetsFile?.content).toContain("export function getAsset");

  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "logo-intro")).toBe(true);
  expect(bundled.items.some((item: any) => item.name === "expanding-hero")).toBe(true);
});
