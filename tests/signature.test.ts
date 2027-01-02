import { expect, test } from "bun:test";
import fs from "node:fs";

test("signature and signature-preloader sources exist with exports", () => {
  const signaturePath = "registry/odiaui/components/signature.tsx";
  expect(fs.existsSync(signaturePath)).toBe(true);
  const signature = fs.readFileSync(signaturePath, "utf8");
  expect(signature.startsWith('"use client"')).toBe(true);
  expect(signature).toContain("export interface PenStroke");
  expect(signature).toContain("export interface SignatureArt");
  expect(signature).not.toContain("export const odiauiSignature");
  expect(signature).toContain("export type SignatureSource");
  expect(signature).toContain("export interface SignatureOptions");
  expect(signature).toContain("export type SignatureProps");
  expect(signature).toContain("export function Signature");
  expect(signature).toContain("export default Signature");
  expect(signature).toContain('from "opentype.js"');
  expect(signature).toContain('from "@/lib/utils"');

  const artPath = "registry/odiaui/components/odiaui-signature.ts";
  expect(fs.existsSync(artPath)).toBe(true);
  const art = fs.readFileSync(artPath, "utf8");
  expect(art).toContain('import type { SignatureArt } from "@/components/ui/signature"');
  expect(art).toContain("export const odiauiSignature: SignatureArt");
  expect(art).toContain('label: "odiaui"');

  const libShim = fs.readFileSync("lib/odiaui-signature.ts", "utf8");
  expect(libShim).toContain('export * from "@/registry/odiaui/components/odiaui-signature"');

  const preloaderPath = "registry/odiaui/components/signature-preloader.tsx";
  expect(fs.existsSync(preloaderPath)).toBe(true);
  const preloader = fs.readFileSync(preloaderPath, "utf8");
  expect(preloader.startsWith('"use client"')).toBe(true);
  expect(preloader).not.toContain("export interface SignaturePreloaderProps");
  expect(preloader).toContain("export type SignaturePreloaderProps = SignatureSource & PreloaderOptions");
  expect(preloader).toContain("export function SignaturePreloader");
  expect(preloader).toContain("export default SignaturePreloader");
  expect(preloader).toContain(
    'import { Signature, type SignatureOptions, type SignatureSource } from "@/components/ui/signature"',
  );
  expect(preloader).toContain('from "@/lib/utils"');

  const shim = fs.readFileSync("components/ui/signature.tsx", "utf8");
  expect(shim).toContain('export * from "@/registry/odiaui/components/signature"');

  const demo = fs.readFileSync("components/demos/signature-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/signature");
  expect(demo).toContain('import { odiauiSignature } from "@/lib/odiaui-signature"');
  expect(demo).toContain("art={odiauiSignature}");
  expect(demo).toContain("export function SignatureDemo");
  expect(demo).toContain('text="Your Name"');
  expect(demo).toContain('/fonts/raustila-Regular.ttf');
  expect(demo).not.toContain("TheSuavity");

  const preloaderDemo = fs.readFileSync("components/demos/signature-preloader-demo.tsx", "utf8");
  expect(preloaderDemo).toContain("@/registry/odiaui/components/signature-preloader");
  expect(preloaderDemo).toContain('import { odiauiSignature } from "@/lib/odiaui-signature"');
  expect(preloaderDemo).toContain("export function SignaturePreloaderDemo");
  expect(preloaderDemo).toContain('/fonts/raustila-Regular.ttf');
  expect(preloaderDemo).not.toContain("TheSuavity");
  for (const variant of ['"Your text"', "Light", "Fade", '"Hand traced"']) {
    expect(preloaderDemo).toContain(variant);
  }
  expect(preloaderDemo).toContain('"Hand traced": { art: odiauiSignature }');
});

test("fonts use the uploaded raustila-Regular and remove old unused fonts", () => {
  expect(fs.existsSync("public/fonts/raustila-Regular.ttf")).toBe(true);
  expect(fs.statSync("public/fonts/raustila-Regular.ttf").size).toBeGreaterThan(100000);
  expect(fs.existsSync("public/fonts/birmingham-signature.ttf")).toBe(false);
  expect(fs.existsSync("public/fonts/rutinitas.woff")).toBe(false);
});

test("registry includes signature and signature-preloader", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const signature = reg.items.find((i: any) => i.name === "signature");
  expect(signature).toBeTruthy();
  expect(signature.type).toBe("registry:ui");
  expect(signature.dependencies).toEqual(["motion", "opentype.js"]);
  expect(signature.devDependencies).toEqual(["@types/opentype.js"]);
  expect(signature.registryDependencies).toEqual(["utils"]);
  expect(signature.files).toEqual([
    {
      path: "registry/odiaui/components/signature.tsx",
      type: "registry:ui",
      target: "components/ui/signature.tsx",
    },
    {
      path: "registry/odiaui/components/odiaui-signature.ts",
      type: "registry:lib",
      target: "lib/odiaui-signature.ts",
    },
  ]);

  const preloader = reg.items.find((i: any) => i.name === "signature-preloader");
  expect(preloader).toBeTruthy();
  expect(preloader.type).toBe("registry:ui");
  expect(preloader.dependencies).toEqual(["motion"]);
  expect(preloader.registryDependencies).toEqual(["utils", "https://odiaui.xyz/r/signature.json"]);
  expect(preloader.files).toEqual([
    {
      path: "registry/odiaui/components/signature-preloader.tsx",
      type: "registry:ui",
      target: "components/ui/signature-preloader.tsx",
    },
  ]);
});

test("lib/registry registers signature and signature-preloader with props", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "signature"');
  expect(source).toContain('source: "components/signature.tsx"');
  expect(source).toContain('target: "components/ui/signature.tsx"');
  expect(source).toContain('extraSources: ["components/odiaui-signature.ts"]');
  expect(source).toContain('deps: "motion opentype.js clsx tailwind-merge"');
  expect(source).toContain("SignatureDemo");
  expect(source).toContain('import { odiauiSignature } from "@/lib/odiaui-signature"');
  expect(source).toContain("art={odiauiSignature}");
  expect(source).toContain('default: "—"');
  expect(source).not.toContain('default: "odiauiSignature"');
  for (const prop of ["text", "fontUrl", "art", "duration", "delay", "penWidth", "progress", "className", "onComplete"]) {
    expect(source).toContain(`name: "${prop}"`);
  }

  expect(source).toContain('slug: "signature-preloader"');
  expect(source).toContain('source: "components/signature-preloader.tsx"');
  expect(source).toContain('target: "components/ui/signature-preloader.tsx"');
  expect(source).toContain("SignaturePreloaderDemo");
  expect(source).toContain('name: "…SignatureSource & SignatureOptions"');
  expect(source).toContain('type: "SignatureSource & SignatureOptions"');
  for (const prop of [
    "loading",
    "waitForLoad",
    "hold",
    "skippable",
    "showProgress",
    "exit",
    "signatureClassName",
  ]) {
    expect(source).toContain(`name: "${prop}"`);
  }
  expect(source).not.toContain("birmingham-signature");
  expect(source).not.toContain("rutinitas");
  expect(source).not.toContain("TheSuavity");
});

test("built registry json exists for signature and signature-preloader", () => {
  const builtSignature = JSON.parse(fs.readFileSync("public/r/signature.json", "utf8"));
  expect(builtSignature.name).toBe("signature");
  expect(builtSignature.type).toBe("registry:ui");
  expect(builtSignature.registryDependencies).toEqual(["utils"]);
  expect(builtSignature.files).toHaveLength(2);

  const builtComponent = builtSignature.files.find(
    (file: any) => file.path === "registry/odiaui/components/signature.tsx",
  );
  expect(builtComponent).toBeTruthy();
  expect(builtComponent.type).toBe("registry:ui");
  expect(builtComponent.target).toBe("components/ui/signature.tsx");
  expect(builtComponent.content).toContain("export type SignatureSource");
  expect(builtComponent.content).toContain("export function Signature");
  expect(builtComponent.content).toContain("export default Signature");
  expect(builtComponent.content).not.toContain("export const odiauiSignature");

  const builtArt = builtSignature.files.find(
    (file: any) => file.path === "registry/odiaui/components/odiaui-signature.ts",
  );
  expect(builtArt).toBeTruthy();
  expect(builtArt.type).toBe("registry:lib");
  expect(builtArt.target).toBe("lib/odiaui-signature.ts");
  expect(builtArt.content).toContain("export const odiauiSignature: SignatureArt");
  expect(builtArt.content).toContain('from "@/components/ui/signature"');

  const builtPreloader = JSON.parse(fs.readFileSync("public/r/signature-preloader.json", "utf8"));
  expect(builtPreloader.name).toBe("signature-preloader");
  expect(builtPreloader.type).toBe("registry:ui");
  expect(builtPreloader.registryDependencies).toEqual(["utils", "https://odiaui.xyz/r/signature.json"]);
  expect(builtPreloader.files).toHaveLength(1);
  expect(builtPreloader.files[0].path).toBe("registry/odiaui/components/signature-preloader.tsx");
  expect(builtPreloader.files[0].target).toBe("components/ui/signature-preloader.tsx");
  expect(builtPreloader.files[0].content).toContain("export type SignaturePreloaderProps");
  expect(builtPreloader.files[0].content).toContain("export function SignaturePreloader");
  expect(builtPreloader.files[0].content).toContain("export default SignaturePreloader");
  expect(builtPreloader.files[0].content).not.toContain("SignatureProps");

  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "signature")).toBe(true);
  expect(bundled.items.some((item: any) => item.name === "signature-preloader")).toBe(true);
});
