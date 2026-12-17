import { expect, test } from "bun:test";
import fs from "node:fs";

test("faq-fintech source file exists", () => {
  expect(fs.existsSync("registry/odiaui/blocks/faq-fintech/faq.tsx")).toBe(true);
});

test("TrustStrip and PricingFaq were removed from features and pricing", () => {
  const featuresSrc = fs.readFileSync("registry/odiaui/blocks/features-fintech/features.tsx", "utf8");
  const pricingSrc = fs.readFileSync("registry/odiaui/blocks/pricing-fintech/pricing.tsx", "utf8");
  expect(featuresSrc).not.toContain("export function TrustStrip");
  expect(pricingSrc).not.toContain("export function PricingFaq");
});

test("registry includes faq-fintech and omits trust-strip-fintech", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const trustItem = reg.items.find((i: any) => i.name === "trust-strip-fintech");
  const faqItem = reg.items.find((i: any) => i.name === "faq-fintech");
  const landingItem = reg.items.find((i: any) => i.name === "fintech-landing");

  expect(trustItem).toBeUndefined();
  expect(faqItem).toBeTruthy();
  expect(faqItem.type).toBe("registry:block");
  expect(landingItem.registryDependencies).not.toContain("https://odiaui.xyz/r/trust-strip-fintech.json");
  expect(landingItem.registryDependencies).toContain("https://odiaui.xyz/r/faq-fintech.json");
});

test("built registry json exists for faq-fintech", () => {
  const faqBuilt = JSON.parse(fs.readFileSync("public/r/faq-fintech.json", "utf8"));
  expect(faqBuilt.name).toBe("faq-fintech");
  expect(faqBuilt.files.length).toBe(1);
});
