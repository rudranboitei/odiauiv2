/**
 * Physics for the ink character and its liquid tail.
 *
 * Pure TypeScript, no DOM and no React, so it can be unit tested with a fixed time step.
 * The character chases a target point. A chain of points follows the character's back with
 * a spring lag and a length limit, which keeps the tail attached at every speed. The chain is
 * turned into one smooth tapering ribbon with a drip bulb at the end, and small drops
 * break off the tip and fall.
 */

export interface Pt {
  x: number;
  y: number;
}

export type InkMode = "thinking" | "writing" | "leaving";

export interface InkDrop {
  on: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
}

export interface InkTailShape {
  /** Outline of the tail ribbon (closed path). Empty when the tail is not visible. */
  d: string;
  /** Specular highlight running along the upper edge of the tail. */
  hi: string;
  hiOpacity: number;
}

/** Number of points in the tail chain. */
export const TAIL_POINTS = 13;
export const DROP_COUNT = 6;

/** Sprite geometry, as a fraction of the sprite size, used to place the character on its point. */
export const SPRITE_ANCHOR = { x: 0.5, y: 0.775 };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const f1 = (v: number) => v.toFixed(1);

function bezierSegment(p: Pt[], i: number): string {
  const p0 = p[Math.max(0, i - 1)];
  const p1 = p[i];
  const p2 = p[i + 1];
  const p3 = p[Math.min(p.length - 1, i + 2)];
  return (
    "C" +
    f1(p1.x + (p2.x - p0.x) / 6) + " " + f1(p1.y + (p2.y - p0.y) / 6) + " " +
    f1(p2.x - (p3.x - p1.x) / 6) + " " + f1(p2.y - (p3.y - p1.y) / 6) + " " +
    f1(p2.x) + " " + f1(p2.y)
  );
}

export class InkPhysics {
  x: number;
  y: number;
  tx: number;
  ty: number;
  dir: 1 | -1 = 1;
  /** Smoothed horizontal speed in px per second. */
  speed = 0;
  /** 0 when standing, 1 when running flat out. Drives the width and length of the tail. */
  gain = 0;
  mode: InkMode = "thinking";
  readonly tail: Pt[];
  readonly drops: InkDrop[];

  private anchorOffset = 0;
  private spawnTimer = 0;
  private random: () => number;

  /**
   * @param start  starting position of the character (the point its body is centred on)
   * @param scale  size multiplier, 1 = a 40px sprite
   * @param random injectable random source, for tests
   */
  constructor(start: Pt, readonly scale = 1, random: () => number = Math.random) {
    this.x = this.tx = start.x;
    this.y = this.ty = start.y;
    this.random = random;
    this.tail = Array.from({ length: TAIL_POINTS }, () => ({ x: start.x, y: start.y - 4 * scale }));
    this.drops = Array.from({ length: DROP_COUNT }, () => ({ on: false, x: 0, y: 0, vx: 0, vy: 0, r: 2, life: 0 }));
  }

  /**
   * Advance the simulation.
   * @param dt     seconds since the last step
   * @param target where the character should be, or null to stay put
   * @param width  width of the area the character runs in (it exits past the right edge)
   * @param snap   jump straight to the target and skip the tail (reduced motion)
   * @returns true once the character has fully left the area
   */
  step(dt: number, target: Pt | null, width: number, snap = false): boolean {
    const s = this.scale;
    dt = Math.max(dt, 1e-3);

    if (this.mode === "leaving") this.tx = width + 110 * s;
    else if (target) {
      this.tx = target.x;
      this.ty = target.y;
    }

    const ox = this.x;
    if (snap) {
      this.x = this.tx;
      this.y = this.ty;
    } else {
      const k = 1 - Math.exp(-dt * 14);
      this.x += (this.tx - this.x) * k;
      this.y += (this.ty - this.y) * k;
    }

    const vx = (this.x - ox) / dt;
    if (vx < -140 * s) this.dir = -1;
    else if (vx > -20 * s) this.dir = 1;
    this.speed += (Math.abs(vx) - this.speed) * (1 - Math.exp(-dt * 9));

    const f = this.mode === "thinking" || snap ? 0 : clamp01((this.speed - 150 * s) / (650 * s));
    this.stepTail(dt, f);
    this.stepDrops(dt);

    return this.mode === "leaving" && this.tail[TAIL_POINTS - 1].x > width + 24 * s;
  }

  private stepTail(dt: number, f: number) {
    const s = this.scale;
    this.gain += (f - this.gain) * (1 - Math.exp(-dt * 7));
    this.anchorOffset += (-this.dir * 7 * s - this.anchorOffset) * (1 - Math.exp(-dt * 14));
    const g = this.gain;
    const t = this.tail;

    t[0].x = this.x + this.anchorOffset;
    t[0].y = this.y - 4 * s;

    for (let i = 1; i < TAIL_POINTS; i++) {
      const p = t[i - 1];
      const q = t[i];
      const k = 1 - Math.exp(-dt * (22 - i * 1.1));
      q.x += (p.x - q.x) * k;
      q.y += (p.y + 0.9 * g * s - q.y) * k; // slight sag, like a heavy liquid
      const dx = q.x - p.x;
      const dy = q.y - p.y;
      const d = Math.sqrt(dx * dx + dy * dy) || 1e-3;
      const max = (2 + 6 * g) * s; // each link is never longer than this, so the tail stays attached
      if (d > max) {
        q.x = p.x + (dx / d) * max;
        q.y = p.y + (dy / d) * max;
      }
    }

    // drops that break off the tip while running fast
    this.spawnTimer -= dt;
    if (g > 0.6 && this.spawnTimer <= 0) {
      const o = this.drops.find((d) => !d.on);
      if (o) {
        const tip = t[TAIL_POINTS - 1];
        o.on = true;
        o.x = tip.x;
        o.y = tip.y + 2 * s;
        o.vx = -this.dir * 18 * s;
        o.vy = -26 * s;
        o.r = (1.7 + this.random() * 1.5) * s;
        o.life = 0.7;
        this.spawnTimer = 0.14 + this.random() * 0.22;
      }
    }
  }

  private stepDrops(dt: number) {
    const s = this.scale;
    for (const o of this.drops) {
      if (!o.on) continue;
      o.vy += 1000 * s * dt;
      o.x += o.vx * dt;
      o.y += o.vy * dt;
      o.life -= dt;
      if (o.life <= 0) o.on = false;
    }
  }

  /** Outline and highlight of the tail for the current frame. `time` is in seconds. */
  shape(time: number): InkTailShape {
    const g = this.gain;
    if (g < 0.03) return { d: "", hi: "", hiOpacity: 0 };
    const s = this.scale;
    const t = this.tail;
    const M = TAIL_POINTS;
    const h0 = 6.6 * s * Math.min(1, g * 1.8);
    const L: Pt[] = [];
    const R: Pt[] = [];
    const H: Pt[] = [];
    let px = 0;
    let py = -1;
    let tx = 1;
    let ty = 0;

    for (let i = 0; i < M; i++) {
      const a = t[Math.max(0, i - 1)];
      const b = t[Math.min(M - 1, i + 1)];
      tx = b.x - a.x;
      ty = b.y - a.y;
      const tl = Math.sqrt(tx * tx + ty * ty) || 1;
      tx /= tl;
      ty /= tl;
      // keep the normal pointing the same way as the previous one, so the ribbon never twists
      let nx = -ty;
      let ny = tx;
      if (nx * px + ny * py < 0) {
        nx = -nx;
        ny = -ny;
      }
      px = nx;
      py = ny;

      const u = i / (M - 1);
      let h = (h0 * Math.pow(1 - u, 0.9) + 0.9 * g * s) * (1 + 0.24 * Math.sin(i * 1.5 - time * 11) * g);
      if (i === M - 1) h = Math.max(h, 3.5 * g * s); // drip bulb
      else if (i === M - 2) h = Math.max(h * 0.55, 1.1 * g * s); // neck before the bulb
      const wy = Math.sin(time * 13 - i * 0.8) * 1.7 * s * g * u;
      const P = t[i];
      L.push({ x: P.x + nx * h, y: P.y + ny * h + wy });
      R.push({ x: P.x - nx * h, y: P.y - ny * h + wy });
      H.push({ x: P.x + nx * h * 0.5, y: P.y + ny * h * 0.5 + wy });
    }

    const e = t[M - 1];
    const cap = 3.5 * g * s * 1.8;
    let d = "M" + f1(L[0].x) + " " + f1(L[0].y);
    for (let i = 0; i < M - 1; i++) d += bezierSegment(L, i);
    d += "Q" + f1(e.x + tx * cap) + " " + f1(e.y + ty * cap) + " " + f1(R[M - 1].x) + " " + f1(R[M - 1].y);
    const Rr = R.slice().reverse();
    for (let i = 0; i < M - 1; i++) d += bezierSegment(Rr, i);
    d += "Z";

    const hh = H.slice(1, M - 2);
    let hi = "M" + f1(hh[0].x) + " " + f1(hh[0].y);
    for (let i = 0; i < hh.length - 1; i++) hi += bezierSegment(hh, i);

    return { d, hi, hiOpacity: 0.55 * Math.min(1, g * 1.5) };
  }
}
