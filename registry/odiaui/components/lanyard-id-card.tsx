"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimationFrame } from "motion/react";
import * as THREE from "three";

export interface LanyardIdCardProps {
  name?: string;
  role?: string;
  company?: string;
  logo?: string;
  photo?: string;
  strapColor?: string;
  cardColor?: string;
  backdrop?: "linen" | "studio";
  className?: string;
}

type LanyardPerson = {
  name: string;
  role: string;
  photo?: string;
};

type LanyardData = {
  sel: number;
  people: LanyardPerson[];
  company: string;
  logo: string;
  strap: string;
  accent: string;
};

type ChainNode = {
  x: number;
  y: number;
  px: number;
  py: number;
};

type DragState = {
  i: number;
  t: number;
  s: number;
  m: number;
  x: number;
  y: number;
};

type SceneController = {
  build: () => void;
  tick: (now: number) => void;
  destroy: () => void;
};

const BACKDROPS = {
  linen:
    "linear-gradient(118deg,transparent 18%,#fff1 34%,transparent 52%,#0007 82%),repeating-linear-gradient(92deg,#fff0 0 2px,#ffffff0b 2px 3px),repeating-linear-gradient(2deg,#0000 0 2px,#0003 2px 4px),#4a3022",
  studio: "radial-gradient(circle at 30% 30%,#f4f5f6,#d6d8dc)",
};

function createScene(stage: HTMLDivElement, S: LanyardData): SceneController {
  // Physics: Verlet chain. 0 = anchor, 0-3 upper strap, 3-4 buckle, 4-7 lower strap, 7-8 clasp, 8-9 card.
  const L = [60, 60, 60, 130, 55, 55, 55, 90, 310];
  const N = L.length + 1;
  const G = 0.75;
  let P: ChainNode[] = [];
  let drag: DragState | null = null;

  function drop() {
    const a = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1.15;
    let d = 0;
    P = [];
    for (let i = 0; i < N; i++) {
      if (i) d += L[i - 1];
      const x = 200 + Math.sin(a) * d * 0.8;
      const y = -30 + Math.cos(a) * d * 0.8;
      P.push({ x, y, px: x, py: y });
    }
    drag = null;
  }

  function link(i: number, j: number, len: number, onlyPush = false) {
    const a = P[i];
    const b = P[j];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const d = Math.hypot(dx, dy) || 1;
    if (onlyPush && d >= len) return;
    const wa = i ? (i === 9 ? 0.45 : 1) : 0;
    const wb = j === 9 ? 0.45 : 1;
    const k = (d - len) / d / (wa + wb);
    a.x += dx * k * wa;
    a.y += dy * k * wa;
    b.x -= dx * k * wb;
    b.y -= dy * k * wb;
  }

  function step() {
    for (let i = 1; i < N; i++) {
      const p = P[i];
      const vx = (p.x - p.px) * 0.988;
      const vy = (p.y - p.py) * 0.988;
      p.px = p.x;
      p.py = p.y;
      p.x += vx;
      p.y += vy + G;
    }

    for (let n = 0; n < 14; n++) {
      if (drag) {
        const a = P[drag.i];
        const b = P[drag.i + 1];
        const t = drag.t;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        let tx = drag.x + (dy / d) * drag.s;
        let ty = drag.y - (dx / d) * drag.s;
        const max = (L.slice(0, drag.i).reduce((s, v) => s + v, 0) + t * L[drag.i]) * 1.12;
        const r = Math.hypot(tx - 200, ty + 30);
        if (r > max) {
          tx = 200 + ((tx - 200) * max) / r;
          ty = -30 + ((ty + 30) * max) / r;
        }
        const ex = tx - (a.x + dx * t);
        const ey = ty - (a.y + dy * t);
        const w = (1 - t) ** 2 + t * t;
        const wa = drag.i ? (1 - t) / w : 0;
        a.x += ex * wa;
        a.y += ey * wa;
        b.x += (ex * t) / w;
        b.y += (ey * t) / w;
      }

      for (let i = 0; i < N - 1; i++) link(i, i + 1, L[i]);
      for (let i = 0; i < N - 2; i++) link(i, i + 2, (L[i] + L[i + 1]) * 0.93, true);
    }
  }

  // 3D Scene
  const T = THREE;
  const lin = (h: number) => new T.Color().setHex(h, T.LinearSRGBColorSpace);
  const R = new T.WebGLRenderer({ antialias: true, alpha: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  R.outputColorSpace = T.SRGBColorSpace;
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFSoftShadowMap;
  stage.appendChild(R.domElement);

  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(30, 1, 100, 4000);
  const cv = (w: number, h: number) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };
  const tex = (c: HTMLCanvasElement) => {
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };

  // Studio reflections
  {
    const c = cv(512, 256);
    const g = c.getContext("2d")!;
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, "#eef1f5");
    gr.addColorStop(0.5, "#777b82");
    gr.addColorStop(1, "#2a2420");
    g.fillStyle = gr;
    g.fillRect(0, 0, 512, 256);
    g.fillStyle = "#fff";
    const panels: [number, number, number, number][] = [
      [40, 30, 70, 120],
      [250, 20, 30, 160],
      [390, 60, 90, 50],
    ];
    panels.forEach(([x, y, w, h]) => g.fillRect(x, y, w, h));
    const t = tex(c);
    t.mapping = T.EquirectangularReflectionMapping;
    scene.environment = new T.PMREMGenerator(R).fromEquirectangular(t).texture;
  }

  scene.add(new T.HemisphereLight(lin(0xffffff), lin(0x554033), 0.45 * Math.PI));
  const sun = new T.DirectionalLight(lin(0xfff2e2), 0.85 * Math.PI);
  sun.position.set(-320, 420, 600);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -600, right: 600, top: 700, bottom: -700, far: 1800 });
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  const wall = new T.Mesh(new T.PlaneGeometry(3000, 3000), new T.ShadowMaterial({ opacity: 0.32 }));
  wall.position.z = -60;
  wall.receiveShadow = true;
  scene.add(wall);

  const std = (o: THREE.MeshStandardMaterialParameters) => new T.MeshStandardMaterial(o);
  const chrome = std({ color: lin(0xd9dde2), metalness: 1, roughness: 0.18 });
  const steel = std({ color: lin(0xa89a88), metalness: 0.95, roughness: 0.34 });
  const plastic = std({ roughness: 0.38, metalness: 0.05 });
  const fold = std({ roughness: 0.85 });
  const dark = std({ color: lin(0x151311), roughness: 0.7 });

  const rr = (x: number, y: number, w: number, h: number, r: number) => {
    const s = new T.Shape();
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };

  const mesh = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    parent: THREE.Object3D,
    x = 0,
    y = 0,
    z = 0,
  ) => {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  };

  // Box in "y down" coordinates
  const slab = (
    p: THREE.Object3D,
    mat: THREE.Material,
    x: number,
    y: number,
    w: number,
    h: number,
    d: number,
    r: number,
    z = 0,
  ) => {
    const g = new T.ExtrudeGeometry(rr(x, -y - h, w, h, r), {
      depth: d,
      bevelThickness: 2,
      bevelSize: 2,
      bevelSegments: 3,
      curveSegments: 10,
    });
    g.translate(0, 0, z - d / 2);
    return mesh(g, mat, p);
  };

  const tube = (p: THREE.Object3D, pts: [number, number, number?][], r: number, closed = false) =>
    mesh(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(pts.map((a) => new T.Vector3(a[0], -a[1], a[2] || 0)), closed),
        64,
        r,
        12,
        closed,
      ),
      chrome,
      p,
    );

  const G3 = () => {
    const g = new T.Group();
    scene.add(g);
    return g;
  };

  const buckle = G3();
  const clasp = G3();
  const badge = G3();

  slab(buckle, plastic, -27, -2, 54, 28, 12, 7);
  slab(buckle, plastic, -31, 24, 62, 36, 13, 6);
  [-1, 1].forEach((s) => {
    slab(buckle, plastic, s * 26 - 7, 58, 14, 38, 9, 5);
    slab(buckle, plastic, s * 22 - 6, 88, 12, 26, 11, 4);
  });
  slab(buckle, plastic, -10, 56, 20, 50, 6, 4);
  slab(buckle, plastic, -30, 104, 60, 24, 13, 6);
  [32, 40, 116].forEach((y) => slab(buckle, dark, -21, y, 42, 1, 2, 0.4, 8));
  [-4, 122].forEach((y) => slab(buckle, fold, -24, y, 48, 9, 7, 3));

  slab(clasp, fold, -25, -12, 50, 16, 9, 3);
  tube(
    clasp,
    [
      [-23, 4],
      [23, 4],
      [20, 20],
      [0, 35],
      [-20, 20],
    ],
    3.4,
    true,
  );
  mesh(new T.SphereGeometry(7, 24, 16), chrome, clasp, 0, -37);
  mesh(new T.CylinderGeometry(6, 6, 16, 24), chrome, clasp, 0, -47);
  [43, 48, 53].forEach((y) => {
    mesh(new T.TorusGeometry(6.2, 1.1, 8, 24), chrome, clasp, 0, -y).rotation.x = Math.PI / 2;
  });
  slab(clasp, chrome, -9, 55, 18, 14, 6, 4);
  tube(
    clasp,
    [
      [-5, 66],
      [-9, 80],
      [-11, 94],
      [-3, 103],
      [8, 99],
      [10, 88],
      [5, 76],
    ],
    3.6,
  );
  tube(
    clasp,
    [
      [6, 66],
      [12, 75],
      [9, 83],
    ],
    1.8,
  );

  // Card
  const spinner = new T.Group();
  badge.add(spinner);
  slab(spinner, steel, -117, 19, 234, 326, 9, 15);
  slab(spinner, steel, -46, 0, 92, 22, 7, 6);
  slab(spinner, dark, -18, 7, 36, 6, 10, 3);

  const face = cv(666, 942);
  const back = cv(666, 942);
  const ft = tex(face);
  const bt = tex(back);

  const plane = (t: THREE.Texture, z: number, ry: number) => {
    const m = mesh(
      new T.PlaneGeometry(222, 314),
      std({ map: t, transparent: true, roughness: 0.62, envMapIntensity: 0.25 }),
      spinner,
      0,
      -182,
      z,
    );
    m.rotation.y = ry;
    m.castShadow = false;
  };
  plane(ft, 7.2, 0);
  plane(bt, -7.2, Math.PI);
  mesh(
    new T.PlaneGeometry(222, 314),
    std({ color: 0, metalness: 0, roughness: 0.08, transparent: true, blending: T.AdditiveBlending, depthWrite: false }),
    spinner,
    0,
    -182,
    7.6,
  ).castShadow = false;
  [-120, 103].forEach((x) => slab(spinner, steel, x, 112, 17, 170, 19, 5));

  // Straps
  const strapTex = [cv(128, 512), cv(128, 512)].map((c) => ({ c, t: tex(c) }));
  const straps = (
    [
      [0, 3],
      [4, 7],
    ] as [number, number][]
  ).map((r, n) => {
    const g = new T.BufferGeometry();
    const segs = 60;
    const uv: number[] = [];
    const ix: number[] = [];
    for (let i = 0; i <= segs; i++) {
      uv.push(0, 1 - i / segs, 1, 1 - i / segs);
      if (i < segs) {
        const a = i * 2;
        ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    g.setAttribute("position", new T.BufferAttribute(new Float32Array((segs + 1) * 6), 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(ix);
    const m = mesh(
      g,
      std({ map: strapTex[n].t, roughness: 0.82, side: T.DoubleSide, envMapIntensity: 0.35 }),
      scene,
    );
    m.frustumCulled = false;
    return { g, r, N: segs };
  });

  // Textures
  let logo: HTMLImageElement | null = null;
  let logoSrc = "";

  const emblem = (g: CanvasRenderingContext2D, x: number, y: number, s: number, col: string) => {
    if (logo) {
      const k = s / Math.max(logo.width, logo.height);
      g.drawImage(logo, x - (logo.width * k) / 2, y - (logo.height * k) / 2, logo.width * k, logo.height * k);
      return;
    }
    g.save();
    g.translate(x, y);
    g.scale(s / 24, s / 24);
    g.fillStyle = col;
    g.fill(new Path2D("M0-12 10-6V6L0 12-10 6V-6ZM0-5 5 0 0 5-5 0Z"), "evenodd");
    g.restore();
  };

  const text = (
    g: CanvasRenderingContext2D,
    t: string,
    x: number,
    y: number,
    size: number,
    max: number,
    col: string,
    font = "'Inter Tight'",
    w = 500,
  ) => {
    g.font = `${w} ${size}px ${font},sans-serif`;
    g.fillStyle = col;
    g.fillText(t, x, y, max);
  };

  function paintStrap(n: number) {
    const { c, t } = strapTex[n];
    const g = c.getContext("2d")!;
    const white = !n;
    const ink = white ? "#17181b" : "#fff";
    const H = 512;

    g.fillStyle = white ? "#eeeff2" : S.strap;
    g.fillRect(0, 0, 128, H);
    g.strokeStyle = white ? S.strap : "#fff";
    g.globalAlpha = 0.13;
    g.lineWidth = 17;
    g.lineCap = "round";
    for (let y = 10; y < H; y += 92) {
      g.beginPath();
      g.moveTo(16, y);
      g.quadraticCurveTo(70, y - 10, 48, y + 30);
      g.quadraticCurveTo(40, y + 60, 84, y + 58);
      g.moveTo(104, y + 4);
      g.lineTo(100, y + 46);
      g.stroke();
    }
    g.globalAlpha = 1;

    const label = (y: number) => {
      const w = S.company.toLowerCase().split(" ");
      g.save();
      g.translate(64, y);
      g.rotate(Math.PI / 2);
      g.textAlign = "center";
      text(g, w[0], 0, w[1] ? -4 : 9, 28, 150, ink, undefined, 700);
      text(g, w.slice(1).join(" "), 0, 26, 28, 150, ink);
      g.restore();
    };

    if (white) {
      label(90);
      emblem(g, 64, 250, 70, S.strap);
      label(415);
    } else {
      label(150);
      if (logo) {
        g.fillStyle = "#fff";
        g.beginPath();
        g.arc(64, 420, 42, 0, 7);
        g.fill();
      }
      emblem(g, 64, 420, logo ? 56 : 76, "#fff");
    }

    for (let y = 0; y < H; y += 4) {
      for (let x = ((y / 4) % 2) * 4; x < 128; x += 8) {
        g.fillStyle = "#0000001c";
        g.fillRect(x, y, 4, 2);
        g.fillStyle = "#ffffff18";
        g.fillRect(x, y + 2, 4, 2);
      }
    }

    const e = g.createLinearGradient(0, 0, 128, 0);
    const stops: [number, string][] = [
      [0, "#0007"],
      [0.12, "#0000"],
      [0.5, "#fff1"],
      [0.88, "#0000"],
      [1, "#0007"],
    ];
    stops.forEach(([pos, col]) => e.addColorStop(pos, col));
    g.fillStyle = e;
    g.fillRect(0, 0, 128, H);

    g.setLineDash([12, 7]);
    g.lineWidth = 2.5;
    g.strokeStyle = white ? "#868b94" : "#ffffffaa";
    [11, 117].forEach((x) => {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, H);
      g.stroke();
    });
    g.setLineDash([]);
    t.needsUpdate = true;
  }

  const photos: Record<string, { img: HTMLImageElement; cut?: boolean; ok?: boolean }> = {};
  function drawPhoto(g: CanvasRenderingContext2D, src?: string) {
    if (!src) return;
    let o = photos[src];
    if (!o) {
      o = photos[src] = { img: new Image() };
      o.img.onload = () => {
        const c = cv(o.img.width, o.img.height);
        const x = c.getContext("2d")!;
        x.drawImage(o.img, 0, 0);
        o.cut = x.getImageData(0, 0, 1, 1).data[3] < 20 || x.getImageData(c.width - 1, 0, 1, 1).data[3] < 20;
        o.ok = true;
        paintCard();
      };
      o.img.src = src;
    }
    if (!o.ok) return;
    const i = o.img;
    const k = o.cut ? Math.min(222 / i.width, 174 / i.height) : Math.max(222 / i.width, 183 / i.height);
    const w = i.width * k;
    const h = i.height * k;
    g.save();
    g.beginPath();
    g.rect(0, 0, 222, 183);
    g.clip();
    g.drawImage(i, 111 - w / 2, o.cut ? 183 - h : 0, w, h);
    g.restore();
  }

  function paintCard() {
    const p = S.people[S.sel];
    const w = p.name.trim().split(/\s+/);
    for (const c of [face, back]) {
      const g = c.getContext("2d")!;
      g.setTransform(3, 0, 0, 3, 0, 0);
      g.clearRect(0, 0, 222, 314);
      g.save();
      g.beginPath();
      g.moveTo(9, 0);
      const corners: [number, number, number, number][] = [
        [222, 0, 222, 314],
        [222, 314, 0, 314],
        [0, 314, 0, 0],
        [0, 0, 222, 0],
      ];
      corners.forEach(([x1, y1, x2, y2]) => g.arcTo(x1, y1, x2, y2, 9));
      g.clip();

      g.fillStyle = "#f7f6f2";
      g.fillRect(0, 0, 222, 314);
      g.fillStyle = S.accent;
      g.fillRect(0, 0, 222, c === face ? 183 : 314);
      g.strokeStyle = "#ffffffc0";
      g.lineWidth = 1;
      for (let k = 0; k < 17; k++) {
        const x = 15 + k * 12;
        const a = Math.abs(k - 8);
        const lines: [number, number][] = [
          [3, 15 + (k % 3) * 9],
          [27 + a * 11, Math.min(107 + a * 11, 125)],
          [135 + a * 5, 180],
        ];
        lines.forEach(([u, v]) => {
          g.beginPath();
          g.moveTo(x, u);
          g.lineTo(x, v);
          g.stroke();
        });
      }
      if (c === face) {
        drawPhoto(g, p.photo);
        text(g, w[0] || "", 15, 213, 27, 192, "#141414");
        text(g, w.slice(1).join(" "), 15, 242, 27, 192, "#141414");
        text(g, p.role.toUpperCase(), 15, 268, 10, 192, "#77746e", "'DM Mono'", 400);
        g.fillStyle = "#d4d1ca";
        g.fillRect(15, 281, 192, 1);
        emblem(g, 25, 298, 22, "#141414");
        g.textAlign = "right";
        text(g, S.company.toUpperCase(), 207, 302, 10, 140, "#141414", "'DM Mono'", 400);
      } else {
        emblem(g, 111, 140, 80, "#fff");
        g.textAlign = "center";
        text(g, S.company, 111, 220, 22, 190, "#fff");
      }
      g.restore();
    }
    ft.needsUpdate = true;
    bt.needsUpdate = true;
  }

  function build() {
    if (S.logo !== logoSrc) {
      logoSrc = S.logo;
      logo = null;
      if (S.logo) {
        const i = new Image();
        i.onload = () => {
          logo = i;
          build();
        };
        i.src = S.logo;
      }
    }
    plastic.color.set(S.strap);
    fold.color.copy(plastic.color);
    paintStrap(0);
    paintStrap(1);
    paintCard();
  }

  // Frame
  const V = (p: ChainNode, z = 0) => new T.Vector3(p.x - 200, 440 - p.y, z);
  let spin = 0;
  let sv = 0;
  let lastVx = 0;
  let lift = 0;

  function draw() {
    const c = P[9];
    const vx = c.x - c.px;
    const vy = c.y - c.py;
    sv += (vx - lastVx) * 0.014 - spin * 0.012;
    sv *= 0.965;
    spin += sv;
    lastVx = vx;
    lift += ((drag ? 45 : 0) - lift) * 0.1;

    straps.forEach(({ g, r, N: segs }, n) => {
      const curve = new T.CatmullRomCurve3(
        P.slice(r[0], r[1] + 1).map((p, i) => V(p, n ? (lift * i) / 3 : 0)),
      );
      const pos = g.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const p = curve.getPoint(u);
        const t = curve.getTangent(u);
        const a = spin * 0.7 * Math.sin(Math.PI * u);
        const w = 23 * Math.cos(a);
        const z = 23 * Math.sin(a);
        const sx = -t.y;
        const sy = t.x;
        pos.setXYZ(i * 2, p.x - sx * w, p.y - sy * w, p.z - z);
        pos.setXYZ(i * 2 + 1, p.x + sx * w, p.y + sy * w, p.z + z);
      }
      pos.needsUpdate = true;
      g.computeVertexNormals();
    });

    const parts: [THREE.Object3D, number, number][] = [
      [buckle, 3, 0],
      [clasp, 7, lift],
      [badge, 8, lift],
    ];
    parts.forEach(([o, i, z]) => {
      const a = P[i];
      const b = P[i + 1];
      o.position.copy(V(a, z));
      o.rotation.z = Math.atan2(b.x - a.x, b.y - a.y);
    });

    spinner.rotation.y = Math.max(-1, Math.min(1, spin));
    spinner.rotation.x = Math.max(-0.3, Math.min(0.3, vy * 0.012));
    R.render(scene, cam);
  }

  function size() {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    R.setSize(w, h);
    cam.aspect = w / h;
    cam.position.z = Math.max(440, 210 / cam.aspect) / Math.tan(Math.PI / 12);
    cam.updateProjectionMatrix();
  }

  const ro = new ResizeObserver(size);
  ro.observe(stage);

  const ray = new T.Raycaster();
  const el = R.domElement;
  const aim = (e: { clientX: number; clientY: number }) => {
    const b = el.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2),
      cam,
    );
    const v = ray.ray.intersectPlane(new T.Plane(new T.Vector3(0, 0, 1), 0), new T.Vector3());
    if (!v) return { x: 200, y: 200 };
    return { x: v.x + 200, y: 440 - v.y };
  };
  const hits = () => ray.intersectObjects(scene.children.filter((o) => o !== wall), true);

  el.addEventListener(
    "touchstart",
    (e) => {
      aim(e.touches[0]);
      if (hits().length) e.preventDefault();
    },
    { passive: false },
  );

  el.addEventListener("pointerdown", (e) => {
    const q = aim(e);
    const h = hits()[0];
    if (!h) return;
    let o: THREE.Object3D = h.object;
    while (o.parent && o.parent !== scene) o = o.parent;

    let best: Omit<DragState, "x" | "y"> | undefined;
    for (let i = 0; i < 9; i++) {
      const a = P[i];
      const b = P[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1;
      const t = Math.max(0.05, Math.min(1, ((q.x - a.x) * dx + (q.y - a.y) * dy) / d / d));
      const s = ((q.x - a.x) * -dy + (q.y - a.y) * dx) / d;
      const m = Math.hypot(q.x - a.x - dx * t, q.y - a.y - dy * t);
      if (o === badge ? i === 8 : !best || m < best.m) {
        best = { i, t, s, m };
      }
    }
    if (!best) return;
    drag = { ...best, x: q.x, y: q.y };
    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener("pointermove", (e) => {
    if (drag) Object.assign(drag, aim(e));
  });
  (["pointerup", "pointercancel", "lostpointercapture"] as const).forEach((n) =>
    el.addEventListener(n, () => {
      drag = null;
    }),
  );

  let last = 0;
  let acc = 0;
  drop();
  build();
  size();
  document.fonts
    .load("20px 'Inter Tight'")
    .then(() => document.fonts.load("20px 'DM Mono'"))
    .then(build);

  return {
    build,
    tick(now: number) {
      acc += Math.min(now - (last || now), 80);
      last = now;
      while (acc >= 16.67) {
        step();
        acc -= 16.67;
      }
      draw();
    },
    destroy() {
      ro.disconnect();
      R.dispose();
      R.forceContextLoss();
      el.remove();
    },
  };
}

export function LanyardIdCard({
  name = "Marcus Harrington",
  role = "Protocol & Growth Architect",
  company = "Your Company",
  logo = "",
  photo,
  strapColor = "#1f63ee",
  cardColor = "#f47322",
  backdrop,
  className = "",
}: LanyardIdCardProps) {
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<SceneController | null>(null);
  const data = useRef<LanyardData>({
    sel: 0,
    people: [{ name, role, photo }],
    company,
    logo,
    strap: strapColor,
    accent: cardColor,
  });

  useEffect(() => {
    Object.assign(data.current, { company, logo, strap: strapColor, accent: cardColor });
    data.current.people[0] = { name, role, photo };
    scene.current?.build();
  }, [name, role, company, logo, photo, strapColor, cardColor]);

  useEffect(() => {
    if (!stage.current) return;
    scene.current = createScene(stage.current, data.current);
    return () => {
      scene.current?.destroy();
      scene.current = null;
    };
  }, []);

  useAnimationFrame((time) => scene.current?.tick(time));

  return (
    <motion.div
      ref={stage}
      role="img"
      aria-label={`${name}, ${role}, ${company}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`h-[86vh] max-h-215 w-full cursor-grab select-none overflow-hidden rounded-b-2xl active:cursor-grabbing ${className}`}
      style={backdrop ? { background: BACKDROPS[backdrop] } : undefined}
    />
  );
}

export default LanyardIdCard;
