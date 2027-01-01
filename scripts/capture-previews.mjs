// Screenshots every registry item (light + dark). Only changed items are re-captured.
// npm run previews | npm run previews -- --watch | npm run previews -- --force
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync, watch, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const OUT = "public/previews";
const MANIFEST = `${OUT}/manifest.json`;
const BASE = process.env.PREVIEW_URL ?? "http://localhost:3000";
const args = process.argv.slice(2);

const resolve = (spec, from) => {
  if (!spec.startsWith("@/") && !spec.startsWith(".")) return null;
  const base = spec.startsWith("@/") ? spec.slice(2) : path.join(path.dirname(from), spec);
  return ["", ".tsx", ".ts", "/index.tsx", "/index.ts"]
    .map((ext) => base + ext)
    .find((f) => existsSync(f) && statSync(f).isFile()) ?? null;
};

// Each item's hash covers its preview components and everything they import.
function readItems() {
  const src = readFileSync("lib/registry.tsx", "utf8");
  const imports = new Map();
  for (const [, names, spec] of src.matchAll(/import\s*{([^}]+)}\s*from\s*"([^"]+)"/g)) {
    for (const name of names.split(",")) imports.set(name.trim(), resolve(spec, "lib/registry.tsx"));
  }
  const parts = src.split(/\n\s+slug: "/).slice(1);
  const shared = ["app/globals.css", "scripts/capture-previews.mjs"];

  return parts.map((part) => {
    const slug = part.slice(0, part.indexOf('"'));
    const category = part.match(/category: "(\w+)"/)?.[1] ?? "component";
    const queue = [...part.matchAll(/<([A-Z]\w*)/g)].map((m) => imports.get(m[1])).filter(Boolean);
    const files = new Set(shared);
    while (queue.length) {
      const file = queue.pop();
      if (files.has(file) || file === "lib/registry.tsx") continue;
      files.add(file);
      for (const m of readFileSync(file, "utf8").matchAll(/(?:from|import)\s*\(?\s*["']([^"']+)["']/g)) {
        const next = resolve(m[1], file);
        if (next) queue.push(next);
      }
    }
    const hash = createHash("sha1").update(part);
    for (const f of [...files].sort()) hash.update(readFileSync(f));
    return { slug, category, hash: hash.digest("hex").slice(0, 10) };
  });
}

const up = () => fetch(BASE).then(() => true, () => false);

async function startServer() {
  if (await up()) return null;
  const port = new URL(BASE).port || "3000";
  const server = spawn("npx", ["next", "dev", "-p", port], { stdio: "ignore", detached: true });
  for (let i = 0; i < 90; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    if (await up()) return server;
  }
  process.kill(-server.pid);
  throw new Error("Dev server did not start");
}

async function capture() {
  const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
  const todo = readItems().filter(
    (i) => args.includes("--force") || manifest[i.slug] !== i.hash || !existsSync(`${OUT}/${i.slug}-dark.jpg`),
  );
  if (!todo.length) return console.log("Previews are up to date.");

  const server = await startServer();
  const browser = await chromium.launch();
  const skipped = [];
  try {
    for (const { slug, category, hash } of todo) {
      let problem = "";
      for (const theme of ["light", "dark"]) {
        const page = await browser.newPage({
          viewport: category === "component" ? { width: 720, height: 480 } : { width: 1280, height: 800 },
          deviceScaleFactor: category === "component" ? 2 : 1,
          colorScheme: theme,
        });
        await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
        page.on("requestfailed", (r) => {
          if (["image", "font"].includes(r.resourceType())) problem = `failed to load ${r.url()}`;
        });
        page.on("pageerror", (e) => (problem = e.message));
        try {
          const res = await page.goto(`${BASE}/preview/${slug}`, { waitUntil: "load", timeout: 90000 });
          if (!res?.ok()) problem = `HTTP ${res?.status()}`;
          await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
          await page.addStyleTag({ content: "nextjs-portal,[data-preview-bar]{display:none!important}" });
          await page.waitForTimeout(3500); // let intro animations finish
          if (!problem) await page.screenshot({ path: `${OUT}/${slug}-${theme}.jpg`, type: "jpeg", quality: 82 });
        } catch (e) {
          problem = e.message.split("\n")[0];
        }
        await page.close();
        if (problem) break;
      }
      if (problem) skipped.push(`${slug}: ${problem}`);
      else manifest[slug] = hash;
      writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
      console.log(problem ? "skip" : "ok  ", slug);
    }
  } finally {
    await browser.close();
    if (server) process.kill(-server.pid);
  }
  if (skipped.length) console.log(`\nSkipped:\n${skipped.join("\n")}`);
}

await capture();

if (args.includes("--watch")) {
  let timer;
  let running = Promise.resolve();
  for (const dir of ["registry", "components", "lib", "app"]) {
    watch(dir, { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(() => (running = running.then(capture).catch(console.error)), 1500);
    });
  }
  console.log("Watching for changes...");
}
