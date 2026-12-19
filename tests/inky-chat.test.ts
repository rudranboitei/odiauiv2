import { expect, test } from "bun:test";
import fs from "node:fs";
import { InkPhysics, TAIL_POINTS, type Pt } from "../registry/odiaui/components/inky/ink-physics";

const DT = 1 / 60;
const seeded = () => {
  let s = 7;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
};
const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);

function run(p: InkPhysics, v: number, seconds: number, onFrame?: (i: number) => void) {
  p.mode = "writing";
  let x = p.x;
  for (let i = 0; i < seconds / DT; i++) {
    x += v * DT;
    p.step(DT, { x, y: p.y }, 600);
    onFrame?.(i);
  }
}

test("inky-chat source files exist and export InkyChat", () => {
  const dir = "registry/odiaui/components/inky";
  for (const file of [
    "index.ts",
    "inky-chat.tsx",
    "ink-runner.tsx",
    "ink-character.tsx",
    "ink-physics.ts",
    "inky-markdown.tsx",
    "use-inky-chat.ts",
    "use-stick-to-bottom.ts",
    "inky.css",
  ]) {
    expect(fs.existsSync(`${dir}/${file}`)).toBe(true);
  }
  const indexSrc = fs.readFileSync(`${dir}/index.ts`, "utf8");
  expect(indexSrc).toContain("InkyChat");
  expect(indexSrc).toContain("InkRunner");
});

test("registry.json includes inky-chat with all 9 files", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "inky-chat");
  expect(item).toBeTruthy();
  expect(item.dependencies).toContain("motion");
  expect(item.files.length).toBe(9);
  expect(item.css).toBeTruthy();
});

test("built registry json exists for inky-chat", () => {
  const built = JSON.parse(fs.readFileSync("public/r/inky-chat.json", "utf8"));
  expect(built.name).toBe("inky-chat");
  expect(built.files.length).toBe(9);
  expect(built.files.some((f: any) => f.target === "components/inky/inky-chat.tsx")).toBe(true);
});

test("tail stays attached to the character at every speed", () => {
  for (const scale of [0.75, 1, 1.5]) {
    const p = new InkPhysics({ x: 24 * scale, y: 13 * scale }, scale, seeded());
    run(p, 700 * scale, 2, () => {
      expect(dist(p.tail[0], p)).toBeLessThanOrEqual(Math.hypot(7, 4) * scale + 1e-6);
      for (let i = 1; i < TAIL_POINTS; i++) {
        expect(dist(p.tail[i], p.tail[i - 1])).toBeLessThanOrEqual(8 * scale + 1e-6);
      }
    });
  }
});

test("tail only grows while writing, not while thinking", () => {
  const thinking = new InkPhysics({ x: 20, y: 20 }, 1, seeded());
  thinking.mode = "thinking";
  let x = 20;
  for (let i = 0; i < 120; i++) thinking.step(DT, { x: (x += 12), y: 20 }, 600);
  expect(thinking.gain).toBeLessThan(0.03);
  expect(thinking.shape(0).d).toBe("");

  const writing = new InkPhysics({ x: 20, y: 20 }, 1, seeded());
  run(writing, 700, 1.2);
  expect(writing.gain).toBeGreaterThan(0.6);
  const shape = writing.shape(1.23);
  expect(shape.d.startsWith("M") && shape.d.endsWith("Z")).toBe(true);
  expect(/NaN|Infinity/.test(shape.d + shape.hi)).toBe(false);
  expect(shape.hiOpacity).toBeGreaterThan(0);
});

test("the tail retracts when the character slows down", () => {
  const p = new InkPhysics({ x: 20, y: 20 }, 1, seeded());
  run(p, 700, 1.2);
  const fast = p.gain;
  p.mode = "writing";
  for (let i = 0; i < 90; i++) p.step(DT, { x: p.x, y: p.y }, 600);
  expect(p.gain).toBeLessThan(fast * 0.2);
});

test("leaving speeds off to the right and reports when it is gone", () => {
  const p = new InkPhysics({ x: 100, y: 40 }, 1, seeded());
  run(p, 400, 0.6);
  p.mode = "leaving";
  let gone = false;
  let frames = 0;
  while (!gone && frames < 60 * 4) {
    gone = p.step(DT, null, 600);
    frames++;
  }
  expect(gone).toBe(true);
  expect(p.tail[TAIL_POINTS - 1].x).toBeGreaterThan(624);
});

test("drops break off the tip, fall, and expire", () => {
  const p = new InkPhysics({ x: 20, y: 20 }, 1, seeded());
  run(p, 700, 1.5);
  const spawned = p.drops.filter((d) => d.on);
  expect(spawned.length).toBeGreaterThan(0);
  const y0 = spawned[0].y;
  p.mode = "thinking";
  for (let i = 0; i < 12; i++) p.step(DT, { x: p.x, y: p.y }, 600);
  expect(spawned[0].y > y0 || !spawned[0].on).toBe(true);
  for (let i = 0; i < 120; i++) p.step(DT, { x: p.x, y: p.y }, 600);
  expect(p.drops.filter((d) => d.on).length).toBe(0);
});

test("snap mode jumps to the target and draws no tail (reduced motion)", () => {
  const p = new InkPhysics({ x: 0, y: 0 }, 1, seeded());
  p.mode = "writing";
  for (let i = 0; i < 30; i++) p.step(DT, { x: 300 + i * 10, y: 50 }, 800, true);
  expect(p.x).toBe(590);
  expect(p.y).toBe(50);
  expect(p.shape(0).d).toBe("");
});
