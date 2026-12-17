import { expect, test } from "bun:test";
import fs from "node:fs";

test("splitly-hero source file exists and exports SplitlyHero", () => {
  const path = "registry/odiaui/blocks/splitly-hero/splitly-hero.tsx";
  expect(fs.existsSync(path)).toBe(true);
  const src = fs.readFileSync(path, "utf8");
  expect(src).toContain("export function SplitlyHero");
  expect(src).toContain("export default SplitlyHero");
});

test("registry includes splitly-hero", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "splitly-hero");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:block");
  expect(item.files.length).toBe(1);
});

test("built registry json exists for splitly-hero", () => {
  const built = JSON.parse(fs.readFileSync("public/r/splitly-hero.json", "utf8"));
  expect(built.name).toBe("splitly-hero");
  expect(built.files.length).toBe(1);
});
