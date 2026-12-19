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
