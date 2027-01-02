/* InfiniteGallery engine: dependency-free WebGL2. One canvas, no DOM per card. */

export type GalleryItem = {
  src: string | HTMLCanvasElement | HTMLImageElement;
  alt?: string;
  /** height / width of the card. Pass it for links, so nothing jumps while loading. */
  ratio?: number;
  /** "video" plays muted and looped on the card */
  type?: "image" | "video";
  caption?: string;
  /** shown as a link in the opened view */
  href?: string;
};

export type Variant = "tilt" | "deck" | "depth" | "plain" | "skew" | "turn" | "sweep";

export type Preset = {
  rx: number; ry: number; rz: number; // degrees
  skew: number;   // degrees, leans the columns without bending them
  zoom: number;   // scale of the whole grid
  x: number;      // horizontal offset, fraction of viewport width
  persp: number;  // camera distance, smaller means stronger perspective
  side: number;   // 0..1, fade in the extra bleed columns
};

export const VARIANTS: Record<Variant, Preset> = {
  tilt:  { rx: 8,  ry: -14, rz: 0, skew: 12, zoom: 1.2,  x: 0,     persp: 1,   side: 0 },
  deck:  { rx: 52, ry: 0,   rz: 0, skew: 0,  zoom: 1.25, x: 0,     persp: .7,  side: 0 },
  depth: { rx: 0,  ry: 0,   rz: 0, skew: 0,  zoom: 1,    x: 0,     persp: 1,   side: 0 },
  plain: { rx: 0,  ry: 0,   rz: 0, skew: 0,  zoom: 1.27, x: 0,     persp: 1,   side: 0 },
  skew:  { rx: 0,  ry: 0,   rz: 9, skew: 0,  zoom: 1.24, x: 0,     persp: 1,   side: 1 },
  turn:  { rx: 0,  ry: 38,  rz: 0, skew: 0,  zoom: 1.35, x: -0.08, persp: 1,   side: 0 },
  sweep: { rx: 0,  ry: -38, rz: 0, skew: 0,  zoom: 1.35, x: 0.08,  persp: 1,   side: 0 },
};

export type EngineOptions = {
  items: GalleryItem[];
  /** a preset name, or your own values laid over the flat "depth" preset */
  variant?: Variant | Partial<Preset>;
  mode?: "infinite" | "masonry";
  /** "capture": the wheel and drag move the gallery. "page": it follows page scroll. */
  scrollMode?: "capture" | "page";
  columns?: number;
  gap?: number;
  radius?: number;
  /** auto-scroll in px per second. 0 turns it off */
  speed?: number;
  /** strength of the rainbow smear on the top and bottom edges, 0..1 */
  smear?: number;
  /** any CSS colour */
  background?: string;
  /** longest side of a texture in px; bigger images are scaled down */
  maxTextureSize?: number;
  onOpen?: (item: GalleryItem, index: number) => void;
  onClose?: () => void;
  onError?: (item: GalleryItem, index: number) => void;
};

type Tex = {
  tex: WebGLTexture;
  state: "idle" | "queued" | "loading" | "ready" | "error";
  ratio?: number;
  item: GalleryItem;
  video?: HTMLVideoElement;
  seen?: number;
};
type Card = { key: string; index: number; x: number; y: number; w: number; h: number; alpha: number };
type V3 = [number, number, number];

const CARD_VS = `#version 300 es
in vec2 aUv;
uniform vec4 uRect;      // centre x, centre y, w, h
uniform vec3 uRot;       // rx, ry, rz
uniform vec3 uShift;
uniform vec2 uView;
uniform float uCam, uSkew, uFlat;
uniform vec4 uQuad;      // lightbox target rect
out vec2 vUv;
void main(){
  vUv = aUv;
  vec3 p = vec3(uRect.xy + (aUv - .5) * uRect.zw, 0.);
  p.x -= p.y * tan(uSkew);
  float c = cos(uRot.z), s = sin(uRot.z);
  p.xy = mat2(c, s, -s, c) * p.xy;
  c = cos(uRot.y); s = sin(uRot.y);
  p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  c = cos(uRot.x); s = sin(uRot.x);
  p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
  p += uShift;
  // lightbox: blend from the projected position to a flat centred rect
  float w = uCam - p.z;
  vec2 scr = p.xy * uCam / max(w, 1.);
  if (uFlat > 0.) {
    scr = mix(scr, uQuad.xy + (aUv - .5) * uQuad.zw, uFlat);
    w = mix(w, uCam, uFlat);
    p.xy = scr * w / uCam;
  }
  float n = uCam * .05, f = uCam * 30.;
  gl_Position = vec4(p.x * uCam / (uView.x * .5), -p.y * uCam / (uView.y * .5),
                     w * (f + n) / (f - n) - 2. * f * n / (f - n), w);
}`;

const CARD_FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uSize, uCover;
uniform float uRadius, uAlpha;
out vec4 o;
void main(){
  vec2 q = abs((vUv - .5) * uSize) - uSize * .5 + uRadius;
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uRadius;
  float aa = max(fwidth(d), .5);
  float mask = 1. - smoothstep(-aa, aa * .3, d);
  vec3 col = texture(uTex, (vUv - .5) * uCover + .5).rgb;
  float a = mask * uAlpha;
  o = vec4(col * a, a);
}`;

const POST_VS = `#version 300 es
in vec2 aUv;
out vec2 vUv;
void main(){ vUv = aUv; gl_Position = vec4(aUv * 2. - 1., 0., 1.); }`;

/* Near the top and bottom the picture is stretched from the band edge and the
   colour channels are pulled apart, which gives the liquid rainbow smear. */
const POST_FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uSmear, uDark;
out vec4 o;
void main(){
  float band = .1;
  float top = smoothstep(1. - band, 1., vUv.y), bot = smoothstep(band, 0., vUv.y);
  float e = max(top, bot) * step(.001, uSmear);
  if (e <= 0.) { o = vec4(texture(uTex, vUv).rgb * (1. - uDark), 1.); return; }
  float edge = top > bot ? 1. - band : band;
  float y = mix(vUv.y, edge + (vUv.y - edge) * .12, uSmear);
  float k = e * e * .008 * uSmear;
  vec3 col = vec3(0.);
  for (int i = -3; i <= 3; i++) {
    float t = float(i) / 3.;
    vec2 p = vec2(vUv.x + t * e * .006, y + t * e * .004);
    col.r += texture(uTex, p + vec2(k, k * .5)).r;
    col.g += texture(uTex, p).g;
    col.b += texture(uTex, p - vec2(k, k * .5)).b;
  }
  col /= 7.;
  col = (col - .5) * (1. + e * .08 * uSmear) + .5;
  o = vec4(mix(col, vec3(1.), e * e * .22) * (1. - uDark), 1.);
}`;

type Mesh = { vao: WebGLVertexArrayObject; buffer: WebGLBuffer; count: number };
type Options = Required<Omit<EngineOptions, "onOpen" | "onClose" | "onError">> &
  Pick<EngineOptions, "onOpen" | "onClose" | "onError">;
const phaseOf = (col: number) => [0.1, 0.62, 0.35, 0.8][((col % 4) + 4) % 4];
/** lets the browser turn any CSS colour into rgb */
const parseColor = (css: string) => {
  const g = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  g.fillStyle = "#fff";
  g.fillStyle = css;
  g.fillRect(0, 0, 1, 1);
  return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => v / 255);
};
const mod = (a: number, n: number) => ((a % n) + n) % n;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** frame-rate independent exponential easing */
const damp = (a: number, b: number, rate: number, dt: number) => a + (b - a) * (1 - Math.exp(-rate * dt));
/** same seed, same order: each column gets its own stable shuffle */
const shuffled = (n: number, seed: number) => {
  const a = Array.from({ length: n }, (_, i) => i);
  let s = (seed * 7919 + 104729) % 2147483647;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 48271) % 2147483647;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const resolve = (v: Variant | Partial<Preset>): Preset =>
  typeof v === "string" ? VARIANTS[v] ?? VARIANTS.depth : { ...VARIANTS.depth, ...v };
const MAX_LOADS = 6;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export class GalleryEngine {
  private gl: WebGL2RenderingContext;
  private card!: WebGLProgram;
  private post!: WebGLProgram;
  private grid!: Mesh;
  private quad!: Mesh;
  private fbo!: WebGLFramebuffer;
  private fboTex!: WebGLTexture;
  private opts: Options;
  private cache = new Map<unknown, Tex>();
  private queue: Tex[] = [];
  private loading = 0;
  private uniforms = new Map<WebGLProgram, Map<string, WebGLUniformLocation | null>>();

  private w = 1; private h = 1; private dpr = 1;
  private cur: Preset;
  private scroll = 0; private target = 0;
  private raf = 0; private last = 0; private intro = 0; private frameNo = 0;
  private dirty = true; private onScreen = true; private paused = false; private lost = false; private dead = false;
  private drag: { y: number; x: number; moved: number; t: number; v: number } | null = null;
  private drawn: { card: Card; quad: number[][] }[] = [];
  private opened: { card: Card; t: number; closing: boolean } | null = null;
  private masonryMax = 0;
  private reduced: boolean;
  private bg: number[] = [1, 1, 1];
  private cleanup: (() => void)[] = [];

  constructor(private canvas: HTMLCanvasElement, options: EngineOptions) {
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: false });
    if (!gl) throw new Error("WebGL2 is not available");
    this.gl = gl;
    this.opts = {
      variant: "depth", mode: "infinite", scrollMode: "capture", columns: 4, gap: 16, radius: 10,
      speed: 15, smear: 1, background: "#ffffff", maxTextureSize: 1024, ...options,
    };
    this.cur = { ...resolve(this.opts.variant) };
    this.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.bg = parseColor(this.opts.background);
    this.initGL();
    this.bind();
    this.resize();
    this.wake();
  }

  /* ---------- public API ---------- */

  set(patch: Partial<EngineOptions>) {
    const modeChanged = patch.mode && patch.mode !== this.opts.mode;
    const itemsChanged = patch.items && patch.items !== this.opts.items;
    Object.assign(this.opts, patch);
    if (patch.background) this.bg = parseColor(patch.background);
    if (patch.scrollMode) this.applyScrollMode();
    if (itemsChanged) this.prune();
    if (modeChanged) { this.scroll = this.target = 0; this.intro = 0; this.closeNow(); }
    this.invalidate();
  }

  /** stops auto-scroll and video playback; scrolling by hand still works */
  pause() {
    this.paused = true;
    this.cache.forEach((t) => t.video?.pause());
    this.invalidate();
  }

  play() { this.paused = false; this.invalidate(); }

  /** bring an item to the middle of the gallery */
  scrollTo(index: number) {
    const n = this.opts.items.length;
    if (!n) return;
    index = mod(index, n);
    const { cols, cw, gap } = this.metrics();
    if (this.opts.mode === "masonry") {
      const card = this.layout().find((c) => c.index === index);
      if (card) this.target = clamp(this.scroll + card.y, 0, this.masonryMax);
    } else {
      for (let col = 0; col < cols; col++) {
        const { list, len } = this.column(col, cw, gap);
        const it = list.find((i) => i.index === index);
        if (!it) continue;
        const at = it.top + it.h / 2 - phaseOf(col) * cw;
        this.target = at + Math.round((this.scroll - at) / len) * len;
        break;
      }
    }
    this.invalidate();
  }

  open(index: number) {
    const n = this.opts.items.length;
    if (!n) return;
    index = mod(index, n);
    const seen = this.drawn.find((d) => d.card.index === index)?.card;
    const { cw } = this.metrics();
    const card = seen ?? { key: "api" + index, index, x: 0, y: 0, w: cw, h: cw * this.ratio(index), alpha: 1 };
    this.opened = { card, t: 0, closing: false };
    this.opts.onOpen?.(this.opts.items[index], index);
    this.invalidate();
  }

  close() { if (this.opened) { this.opened.closing = true; this.invalidate(); } }

  step(dir: 1 | -1) {
    if (!this.opened) return;
    const index = mod(this.opened.card.index + dir, this.opts.items.length);
    this.opened = { card: { ...this.opened.card, index, key: "step" + index }, t: 1, closing: false };
    this.opts.onOpen?.(this.opts.items[index], index);
    this.invalidate();
  }

  destroy() {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    this.cleanup.forEach((f) => f());
    const gl = this.gl;
    this.cache.forEach((t) => this.release(t));
    this.cache.clear();
    this.queue = [];
    gl.deleteTexture(this.fboTex);
    gl.deleteFramebuffer(this.fbo);
    gl.deleteProgram(this.card);
    gl.deleteProgram(this.post);
    for (const m of [this.grid, this.quad]) { gl.deleteVertexArray(m.vao); gl.deleteBuffer(m.buffer); }
  }

  /* ---------- setup ---------- */

  private initGL() {
    const gl = this.gl;
    this.uniforms.clear();
    this.card = this.program(CARD_VS, CARD_FS);
    this.post = this.program(POST_VS, POST_FS);
    this.grid = this.mesh(1); // cards are flat, two triangles are enough
    this.quad = this.mesh(1);
    this.fbo = gl.createFramebuffer()!;
    this.fboTex = gl.createTexture()!;
  }

  private program(vs: string, fs: string) {
    const gl = this.gl, p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
      gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, "aUv");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "link");
    return p;
  }

  private mesh(n: number): Mesh {
    const gl = this.gl, v: number[] = [];
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const a = i / n, b = j / n, c = (i + 1) / n, d = (j + 1) / n;
        v.push(a, b, c, b, a, d, a, d, c, b, c, d);
      }
    const vao = gl.createVertexArray()!, buffer = gl.createBuffer()!;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    return { vao, buffer, count: v.length / 2 };
  }

  /* ---------- textures: created on demand, cached by source ---------- */

  private texture(index: number): Tex {
    const item = this.opts.items[index];
    let t = this.cache.get(item.src);
    if (!t) {
      const gl = this.gl;
      t = { tex: gl.createTexture()!, state: "idle", item };
      const el = item.src;
      if (typeof el !== "string" && el.width) t.ratio = el.height / el.width;
      gl.bindTexture(gl.TEXTURE_2D, t.tex);
      this.solid([225, 228, 232, 255]);
      this.cache.set(item.src, t);
    }
    return t;
  }

  private ratio(index: number) {
    return this.opts.items[index].ratio ?? this.cache.get(this.opts.items[index].src)?.ratio ?? 1.25;
  }

  private solid(rgba: number[]) {
    const gl = this.gl;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(rgba));
    this.sampling(gl.LINEAR);
  }

  private sampling(min: number) {
    const gl = this.gl;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  private request(t: Tex) {
    if (t.state !== "idle") return;
    t.state = "queued";
    this.queue.push(t);
    this.pump();
  }

  private pump() {
    while (!this.dead && this.loading < MAX_LOADS && this.queue.length) this.load(this.queue.shift()!);
  }

  private load(t: Tex) {
    const { src } = t.item;
    t.state = "loading";
    this.loading++;
    const alive = () => !this.dead && this.cache.get(src) === t;
    let settled = false;
    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      this.loading--;
      if (alive()) {
        t.state = ok ? "ready" : "error";
        if (!ok) {
          this.gl.bindTexture(this.gl.TEXTURE_2D, t.tex);
          this.solid([190, 192, 198, 255]);
          const index = this.opts.items.findIndex((i) => i.src === src);
          this.opts.onError?.(t.item, index);
        }
        this.invalidate();
      }
      this.pump();
    };

    if (t.item.type === "video" && typeof src === "string") {
      const v = document.createElement("video");
      Object.assign(v, { crossOrigin: "anonymous", muted: true, loop: true, playsInline: true, preload: "auto" });
      v.onloadeddata = () => {
        if (alive()) { t.video = v; t.ratio = v.videoHeight / v.videoWidth; this.upload(t, v, false); }
        done(true);
      };
      v.onerror = () => done(false);
      v.src = src;
      return;
    }
    const ready = (el: HTMLImageElement | HTMLCanvasElement) => {
      if (!alive()) return done(false);
      try {
        const w = el.width, h = el.height;
        t.ratio = h / w;
        const max = Math.min(this.opts.maxTextureSize, this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE));
        let source: HTMLImageElement | HTMLCanvasElement = el;
        if (Math.max(w, h) > max) {
          const k = max / Math.max(w, h);
          source = document.createElement("canvas");
          source.width = Math.round(w * k);
          source.height = Math.round(h * k);
          source.getContext("2d")!.drawImage(el, 0, 0, source.width, source.height);
        }
        this.upload(t, source, true);
        done(true);
      } catch {
        done(false); // usually a host without CORS headers
      }
    };
    if (typeof src === "string" || (src instanceof HTMLImageElement && !src.complete)) {
      const img = typeof src === "string" ? new Image() : src;
      if (typeof src === "string") img.crossOrigin = "anonymous";
      img.addEventListener("load", () => ready(img), { once: true });
      img.addEventListener("error", () => done(false), { once: true });
      if (typeof src === "string") img.src = src;
    } else ready(src);
  }

  private upload(t: Tex, el: TexImageSource, mipmaps: boolean) {
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, t.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el);
    if (mipmaps) {
      gl.generateMipmap(gl.TEXTURE_2D);
      const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    }
    this.sampling(mipmaps ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  }

  private release(t: Tex) {
    t.video?.pause();
    t.video?.removeAttribute("src");
    t.video?.load();
    this.gl.deleteTexture(t.tex);
  }

  /** drop textures that the new item list no longer uses; keep the rest */
  private prune() {
    const keep = new Set<unknown>(this.opts.items.map((i) => i.src));
    this.cache.forEach((t, key) => {
      if (keep.has(key)) return;
      this.release(t);
      this.cache.delete(key);
    });
    this.queue = this.queue.filter((t) => keep.has(t.item.src));
    if (this.opened) this.closeNow();
  }

  private closeNow() {
    if (!this.opened) return;
    this.opened = null;
    this.opts.onClose?.();
  }

  /* ---------- loop control ---------- */

  private invalidate() { this.dirty = true; this.wake(); }

  private wake() {
    if (this.raf || this.dead || this.lost || !this.onScreen) return;
    this.last = 0;
    this.raf = requestAnimationFrame(this.frame);
  }

  private sleep() { cancelAnimationFrame(this.raf); this.raf = 0; }

  /* ---------- input ---------- */

  private applyScrollMode() {
    // in page mode a vertical swipe must keep scrolling the page
    this.canvas.style.touchAction = this.opts.scrollMode === "page" ? "pan-y" : "none";
  }

  private bind() {
    const c = this.canvas;
    const on = (el: EventTarget, type: string, fn: (e: any) => void, opt?: AddEventListenerOptions) => {
      el.addEventListener(type, fn, opt);
      this.cleanup.push(() => el.removeEventListener(type, fn, opt));
    };
    const local = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
    };
    const move = (delta: number) => { this.target += delta; this.wake(); };
    this.applyScrollMode();

    on(c, "wheel", (e: WheelEvent) => {
      if (this.opened) return e.preventDefault();
      if (this.opts.scrollMode === "page") return;
      e.preventDefault();
      move(e.deltaY * (e.deltaMode === 1 ? 32 : 1));
    }, { passive: false });

    let pageY = window.scrollY;
    on(window, "scroll", () => {
      const dy = window.scrollY - pageY;
      pageY = window.scrollY;
      if (this.opts.scrollMode === "page" && !this.opened && this.onScreen) move(dy);
    }, { passive: true });

    on(c, "pointerdown", (e: PointerEvent) => {
      c.setPointerCapture(e.pointerId);
      this.drag = { x: e.clientX, y: e.clientY, moved: 0, t: performance.now(), v: 0 };
      this.target = this.scroll;
      this.wake();
    });
    on(c, "pointermove", (e: PointerEvent) => {
      const d = this.drag;
      if (!d) {
        c.style.cursor = this.opened ? "zoom-out" : this.hit(local(e)) ? "zoom-in" : "default";
        return;
      }
      if (this.opened) return;
      const dy = e.clientY - d.y, now = performance.now();
      d.moved += Math.abs(dy) + Math.abs(e.clientX - d.x);
      d.v = (-dy / Math.max(8, now - d.t)) * 1000;
      d.x = e.clientX; d.y = e.clientY; d.t = now;
      if (this.opts.scrollMode === "page") return;
      c.style.cursor = "grabbing";
      move(-dy * 1.15);
    });
    on(c, "pointerup", (e: PointerEvent) => {
      const d = this.drag;
      this.drag = null;
      if (!d) return;
      if (this.opened) { this.close(); return; }
      if (d.moved > 6) {
        if (this.opts.scrollMode !== "page" && performance.now() - d.t < 90) move(clamp(d.v * 0.28, -1800, 1800));
        return;
      }
      const hit = this.hit(local(e));
      if (hit) this.open(hit.index);
    });
    on(c, "pointercancel", () => { this.drag = null; });
    on(c, "keydown", (e: KeyboardEvent) => {
      if (this.opened || this.opts.scrollMode === "page") return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        move(e.key === "ArrowDown" ? 240 : -240);
      }
    });

    on(c, "webglcontextlost", (e: Event) => { e.preventDefault(); this.lost = true; this.sleep(); });
    on(c, "webglcontextrestored", () => {
      this.lost = false;
      this.cache.forEach((t) => t.video?.pause());
      this.cache.clear();
      this.queue = [];
      this.initGL();
      this.resize();
    });

    on(document, "visibilitychange", () => (document.hidden ? this.sleep() : this.invalidate()));

    const io = new IntersectionObserver(([entry]) => {
      this.onScreen = entry.isIntersecting;
      if (this.onScreen) this.invalidate();
      else { this.sleep(); this.cache.forEach((t) => t.video?.pause()); }
    });
    io.observe(c);
    const ro = new ResizeObserver(() => this.resize());
    ro.observe(c);
    this.cleanup.push(() => io.disconnect(), () => ro.disconnect());
  }

  private resize() {
    const gl = this.gl, c = this.canvas;
    this.dpr = Math.min(devicePixelRatio || 1, 2);
    this.w = c.clientWidth || 1;
    this.h = c.clientHeight || 1;
    c.width = Math.round(this.w * this.dpr);
    c.height = Math.round(this.h * this.dpr);
    gl.bindTexture(gl.TEXTURE_2D, this.fboTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, c.width, c.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    this.sampling(gl.LINEAR);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.fboTex, 0);
    this.invalidate();
  }

  /* ---------- geometry (mirrors the vertex shader) ---------- */

  private get camera() { return Math.max(this.h, this.w * 0.6) * 1.6 * this.cur.persp; }

  private project(x: number, y: number): V3 {
    const { rx, ry, rz, skew, x: shift } = this.cur, rad = Math.PI / 180;
    let px = x - y * Math.tan(skew * rad), py = y, pz = 0;
    let c = Math.cos(rz * rad), s = Math.sin(rz * rad);
    [px, py] = [px * c - py * s, px * s + py * c];
    c = Math.cos(ry * rad); s = Math.sin(ry * rad);
    [px, pz] = [px * c + pz * s, -px * s + pz * c];
    c = Math.cos(rx * rad); s = Math.sin(rx * rad);
    [py, pz] = [py * c - pz * s, py * s + pz * c];
    px += shift * this.w;
    const w = this.camera - pz, k = this.camera / Math.max(w, 1);
    return [px * k, py * k, w];
  }

  private hit(p: { x: number; y: number }): Card | null {
    for (let i = this.drawn.length - 1; i >= 0; i--) {
      const { card, quad } = this.drawn[i];
      let inside = false;
      for (let a = 0, b = quad.length - 1; a < quad.length; b = a++) {
        const [xa, ya] = quad[a], [xb, yb] = quad[b];
        if (ya > p.y !== yb > p.y && p.x < ((xb - xa) * (p.y - ya)) / (yb - ya) + xa) inside = !inside;
      }
      if (inside && card.alpha > 0.5) return card;
    }
    return null;
  }

  private metrics() {
    const masonry = this.opts.mode === "masonry";
    const cols = this.w < 520 ? 2 : this.w < 820 ? Math.min(3, this.opts.columns) : this.opts.columns;
    const zoom = masonry ? 1 : this.cur.zoom;
    const gap = this.opts.gap * zoom;
    const total = (this.w < 820 ? this.w * 0.94 : this.w * 0.77) * zoom;
    return { masonry, cols, gap, total, cw: (total - gap * (cols - 1)) / cols };
  }

  private column(col: number, cw: number, gap: number) {
    const n = this.opts.items.length;
    const order = shuffled(n, col + 11);
    const list: { index: number; top: number; h: number }[] = [];
    let len = 0;
    for (let i = 0; len < this.h * 6 || i < n; i++) {
      const index = order[i % n];
      const h = cw * this.ratio(index);
      list.push({ index, top: len, h });
      len += h + gap;
    }
    return { list, len };
  }

  private layout(): Card[] {
    const items = this.opts.items;
    if (!items.length) return [];
    const { masonry, cols, gap, total, cw } = this.metrics();
    const out: Card[] = [];
    const left = -total / 2 + cw / 2;

    if (masonry) {
      const heights = new Array(cols).fill(96);
      items.forEach((_, index) => {
        const k = heights.indexOf(Math.min(...heights));
        const h = cw * this.ratio(index);
        const y = -this.h / 2 + heights[k] + h / 2 - this.scroll;
        out.push({ key: "m" + index, index, x: left + k * (cw + gap), y, w: cw, h, alpha: 1 });
        heights[k] += h + gap;
      });
      this.masonryMax = Math.max(0, Math.max(...heights) + 24 - this.h);
      return out;
    }

    for (let col = -2; col < cols + 2; col++) {
      const alpha = col < 0 || col >= cols ? this.cur.side : 1;
      if (alpha < 0.01) continue;
      const { list, len } = this.column(col, cw, gap);
      list.forEach((it, i) => {
        const y = mod(it.top + it.h / 2 - this.scroll - phaseOf(col) * cw + len / 2, len) - len / 2;
        if (Math.abs(y) - it.h / 2 > this.h * 2.6) return;
        out.push({ key: `${col}:${i}`, index: it.index, x: left + col * (cw + gap), y, w: cw, h: it.h, alpha });
      });
    }
    return out;
  }

  /* ---------- render ---------- */

  private u(p: WebGLProgram, name: string) {
    let m = this.uniforms.get(p);
    if (!m) this.uniforms.set(p, (m = new Map()));
    if (!m.has(name)) m.set(name, this.gl.getUniformLocation(p, name));
    return m.get(name)!;
  }

  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
    this.last = now;
    const masonry = this.opts.mode === "masonry";
    const goal = masonry ? VARIANTS.depth : resolve(this.opts.variant);
    const quick = this.reduced;

    let morphing = false;
    for (const k of Object.keys(goal) as (keyof Preset)[]) {
      if (Math.abs(this.cur[k] - goal[k]) < 0.001) this.cur[k] = goal[k];
      else { this.cur[k] = quick ? goal[k] : damp(this.cur[k], goal[k], 4.6, dt); morphing = true; }
    }
    const auto = !masonry && !this.drag && !this.opened && !this.paused && !quick &&
      this.opts.scrollMode === "capture" && this.opts.speed !== 0;
    if (auto) this.target += this.opts.speed * dt;
    if (masonry) this.target = clamp(this.target, 0, this.masonryMax);

    const gliding = Math.abs(this.target - this.scroll) > 0.05;
    this.scroll = gliding ? damp(this.scroll, this.target, this.drag ? 22 : 7, dt) : this.target;

    const opening = !!this.opened && (this.opened.closing || this.opened.t < 1);
    const appearing = this.intro < 0.9;
    this.intro = quick ? 1 : Math.min(1, this.intro + dt);
    const video = !this.paused && !quick && [...this.cache.values()].some((t) => t.video && t.seen === this.frameNo);

    // nothing changed: leave the last picture on screen and stop the loop
    if (!(this.dirty || morphing || auto || gliding || opening || appearing || video || this.drag)) {
      this.sleep();
      return;
    }
    this.dirty = false;
    this.render(dt, masonry);
  };

  private render(dt: number, masonry: boolean) {
    const gl = this.gl, { w, h } = this;
    this.frameNo++;

    if (this.opened) {
      this.opened.t = clamp(this.opened.t + (this.opened.closing ? -dt : dt) / (this.reduced ? 0.001 : 0.55), 0, 1);
      if (this.reduced) this.opened.t = this.opened.closing ? 0 : 1;
      if (this.opened.closing && this.opened.t === 0) this.closeNow();
    }
    const lift = this.opened ? ease(this.opened.t) : 0;

    const cards = this.layout();
    const visible = cards
      .map((card) => {
        const { x, y, w: cw, h: ch } = card;
        const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => this.project(x + (a * cw) / 2, y + (b * ch) / 2));
        return { card, pts, depth: this.project(x, y)[2] };
      })
      .filter(({ pts }) => {
        if (pts.every((p) => p[2] < this.camera * 0.08)) return false;
        const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
        return Math.max(...xs) > -w / 2 && Math.min(...xs) < w / 2 && Math.max(...ys) > -h / 2 && Math.min(...ys) < h / 2;
      })
      .sort((a, b) => b.depth - a.depth);
    this.drawn = visible.map((v) => ({ card: v.card, quad: v.pts.map((p) => [p[0], p[1]]) }));

    // load and animate only what is on screen
    const onScreen = visible.map((v) => v.card.index);
    if (this.opened) onScreen.push(this.opened.card.index);
    for (const index of new Set(onScreen)) {
      const t = this.texture(index);
      this.request(t);
      t.seen = this.frameNo;
      const v = t.video;
      if (v && v.readyState >= 2) {
        if (!this.paused && !this.reduced && v.paused) v.play().catch(() => {});
        this.upload(t, v, false);
      }
    }
    this.cache.forEach((t) => { if (t.video && t.seen !== this.frameNo) t.video.pause(); });

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(this.bg[0], this.bg[1], this.bg[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.useCards();
    const born = ease(clamp(this.intro / 0.9, 0, 1));
    for (const { card } of visible) this.drawCard(card, { alpha: card.alpha * born });

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.disable(gl.BLEND);
    gl.useProgram(this.post);
    gl.bindVertexArray(this.quad.vao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.fboTex);
    gl.uniform1f(this.u(this.post, "uSmear"), masonry ? 0 : this.opts.smear);
    gl.uniform1f(this.u(this.post, "uDark"), lift * 0.86);
    gl.drawArrays(gl.TRIANGLES, 0, this.quad.count);

    if (this.opened) {
      // drawn after the post pass so the opened picture stays crisp
      gl.enable(gl.BLEND);
      this.useCards();
      const { card } = this.opened;
      const ratio = this.ratio(card.index);
      const th = Math.min(h * 0.8, w * 0.86 * ratio), tw = th / ratio;
      const now = cards.find((c) => c.key === card.key) ?? card;
      this.drawCard({ ...now, index: card.index, h: now.w * ratio }, {
        alpha: card.key.startsWith("step") ? lift : Math.max(0.001, Math.min(1, lift * 4)),
        flat: lift, quad: [0, 0, tw, th],
      });
    }
  }

  private useCards() {
    const gl = this.gl, p = this.card, c = this.cur, rad = Math.PI / 180;
    gl.useProgram(p);
    gl.bindVertexArray(this.grid.vao);
    gl.uniform3f(this.u(p, "uRot"), c.rx * rad, c.ry * rad, c.rz * rad);
    gl.uniform2f(this.u(p, "uView"), this.w, this.h);
    gl.uniform1f(this.u(p, "uCam"), this.camera);
    gl.uniform1f(this.u(p, "uSkew"), c.skew * rad);
  }

  private drawCard(card: Card, o: { alpha: number; flat?: number; quad?: number[] }) {
    const gl = this.gl, p = this.card, t = this.texture(card.index);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, t.tex);
    const box = card.h / card.w, ratio = t.ratio ?? box;
    gl.uniform2f(this.u(p, "uCover"), ratio < box ? ratio / box : 1, ratio > box ? box / ratio : 1);
    gl.uniform4f(this.u(p, "uRect"), card.x, card.y, card.w, card.h);
    const q = o.quad ?? [0, 0, card.w, card.h];
    gl.uniform4f(this.u(p, "uQuad"), q[0], q[1], q[2], q[3]);
    gl.uniform2f(this.u(p, "uSize"), q[2] * (o.flat ?? 0) + card.w * (1 - (o.flat ?? 0)), q[3] * (o.flat ?? 0) + card.h * (1 - (o.flat ?? 0)));
    gl.uniform1f(this.u(p, "uFlat"), o.flat ?? 0);
    gl.uniform3f(this.u(p, "uShift"), this.cur.x * this.w, 0, 0);
    gl.uniform1f(this.u(p, "uRadius"), this.opts.radius);
    gl.uniform1f(this.u(p, "uAlpha"), o.alpha);
    gl.drawArrays(gl.TRIANGLES, 0, this.grid.count);
  }
}
