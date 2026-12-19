import { expect, test } from "bun:test";
import fs from "node:fs";

test("hero-fintech source files exist", () => {
  const files = [
    "index.ts",
    "hero.tsx",
    "phone-mockup.tsx",
    "pill-button.tsx",
    "site-header.tsx",
    "store-buttons.tsx",
    "logo-slider.tsx",
    "logo.tsx",
  ];
  for (const f of files) {
    expect(fs.existsSync(`registry/odiaui/blocks/hero-fintech/${f}`)).toBe(true);
  }
});

test("hero has default variant", () => {
  const src = fs.readFileSync("registry/odiaui/blocks/hero-fintech/hero.tsx", "utf8");
  expect(src).toContain('variant = "default"');
  expect(src).toContain("export function Hero");
});

test("registry includes hero-fintech", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "hero-fintech");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:block");
  expect(item.files.length).toBe(8);
});

test("built registry json exists for hero-fintech", () => {
  const built = JSON.parse(fs.readFileSync("public/r/hero-fintech.json", "utf8"));
  expect(built.name).toBe("hero-fintech");
  expect(built.files.length).toBe(8);
});
