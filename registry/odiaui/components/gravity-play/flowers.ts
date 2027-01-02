type Shape = "round" | "point" | "notch";
type Layer = [count: number, length: number, halfWidth: number];
type Center = [radius: number, light: string, dark: string, pollen: string];
type Spec = { layers: Layer[]; base: string; tip: string; shape: Shape; center?: Center };

const gold: [string, string, string] = ["#ffd21f", "#c97800", "#fff08a"];

const SPECS = {
  sunflower: { layers: [[18, 150, 24], [18, 126, 22]], base: "#e07b00", tip: "#ffd93b", shape: "point", center: [60, "#8a4a12", "#241003", "#d08a25"] },
  rose: { layers: [[5, 148, 92], [5, 122, 78], [5, 96, 64], [5, 72, 48], [4, 50, 35], [3, 30, 24]], base: "#7c0219", tip: "#f23a58", shape: "round" },
  daisy: { layers: [[22, 148, 15], [18, 126, 14]], base: "#cfd3bd", tip: "#ffffff", shape: "round", center: [40, ...gold] },
  cosmos: { layers: [[8, 148, 52]], base: "#9c0a55", tip: "#ff93c6", shape: "notch", center: [24, ...gold] },
  dahlia: { layers: [[16, 150, 25], [14, 124, 23], [12, 98, 21], [10, 72, 18], [8, 46, 14]], base: "#a8123f", tip: "#ff9440", shape: "point" },
  frangipani: { layers: [[5, 148, 68]], base: "#ffae00", tip: "#fffdf2", shape: "round" },
  anemone: { layers: [[7, 146, 70]], base: "#f3ecff", tip: "#5a2bc8", shape: "round", center: [34, "#3a2f58", "#06040d", "#7d69b8"] },
  lotus: { layers: [[10, 150, 40], [10, 116, 34], [8, 80, 27]], base: "#fff0f5", tip: "#ee4487", shape: "point", center: [24, ...gold] },
  marigold: { layers: [[14, 146, 34], [12, 118, 30], [10, 90, 26], [8, 62, 21], [6, 36, 16]], base: "#bd4300", tip: "#ffac1f", shape: "notch" },
  hibiscus: { layers: [[5, 148, 100]], base: "#6f0015", tip: "#ff5c3e", shape: "round", center: [15, "#ffe04a", "#d99a00", "#fff3a0"] },
} satisfies Record<string, Spec>;

export type FlowerName = keyof typeof SPECS;
export const FLOWER_NAMES = Object.keys(SPECS) as FlowerName[];

function petal(ctx: CanvasRenderingContext2D, [, L, w]: Layer, { base, tip, shape }: Spec) {
  const fill = ctx.createLinearGradient(0, 0, L, 0);
  fill.addColorStop(0.08, base);
  fill.addColorStop(0.95, tip);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  if (shape === "point") {
    ctx.bezierCurveTo(L * 0.3, -w * 1.35, L * 0.75, -w * 0.8, L, 0);
    ctx.bezierCurveTo(L * 0.75, w * 0.8, L * 0.3, w * 1.35, 0, 0);
  } else if (shape === "notch") {
    ctx.bezierCurveTo(L * 0.25, -w * 0.7, L * 0.85, -w * 1.35, L * 0.98, -w * 0.42);
    ctx.quadraticCurveTo(L * 0.88, -w * 0.2, L * 0.97, 0);
    ctx.quadraticCurveTo(L * 0.88, w * 0.2, L * 0.98, w * 0.42);
    ctx.bezierCurveTo(L * 0.85, w * 1.35, L * 0.25, w * 0.7, 0, 0);
  } else {
    ctx.bezierCurveTo(L * 0.2, -w * 0.75, L, -w * 1.25, L, 0);
    ctx.bezierCurveTo(L, w * 1.25, L * 0.2, w * 0.75, 0, 0);
  }
  ctx.shadowColor = "#0005";
  ctx.shadowBlur = 11;
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "#ffffff55";
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.strokeStyle = "#00000018";
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(4, 0);
    ctx.quadraticCurveTo(L * 0.5, i * w * 0.34, L * 0.86, i * w * 0.27);
    ctx.stroke();
  }
}

const cache = new Map<FlowerName, string>();

/** Paints a flower once on a canvas and returns it as a data URL. Client only. */
export function paintFlower(name: FlowerName): string {
  const cached = cache.get(name);
  if (cached) return cached;
  const spec: Spec = SPECS[name];
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 320;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.translate(160, 160);
  spec.layers.forEach((layer, k) => {
    const count = layer[0];
    for (let i = 0; i < count; i++) {
      ctx.save();
      ctx.rotate(((i + k * 0.5) * Math.PI * 2) / count + (Math.random() - 0.5) * 0.1);
      petal(ctx, layer, spec);
      ctx.restore();
    }
  });
  if (spec.center) {
    const [r, light, dark, pollen] = spec.center;
    const fill = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 2, 0, 0, r);
    fill.addColorStop(0, light);
    fill.addColorStop(1, dark);
    ctx.shadowColor = "#0007";
    ctx.shadowBlur = 12;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 2;
    ctx.fillStyle = pollen;
    const seeds = Math.round((r * r) / 18);
    for (let i = 1; i < seeds; i++) {
      const d = r * 0.95 * Math.sqrt(i / seeds);
      ctx.beginPath();
      ctx.arc(d * Math.cos(i * 2.39996), d * Math.sin(i * 2.39996), 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const url = canvas.toDataURL();
  cache.set(name, url);
  return url;
}
