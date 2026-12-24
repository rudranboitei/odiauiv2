"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { getAsset } from "@/lib/assets";
import { cn } from "@/lib/utils";

export type CurvedSlide = {
  /** Image URL. Remote images must allow CORS. */
  src: string;
  alt: string;
  /** Opened when the card is clicked. */
  href?: string;
};

export type CurvedCarouselProps = {
  slides?: CurvedSlide[];
  /** Card width divided by height. */
  aspect?: number;
  /** Card width divided by height below 640px. */
  mobileAspect?: number;
  autoPlay?: boolean;
  /** Time each card rests, in ms. */
  interval?: number;
  /** Length of one slide transition, in ms. */
  duration?: number;
  pauseOnHover?: boolean;
  /** Edge effect strength. 1 is the designed look, 0 turns that effect off. */
  flare?: number;
  smear?: number;
  chroma?: number;
  /** Label of the built-in next button. Pass null to hide it. */
  nextLabel?: ReactNode;
  onSlideChange?: (index: number) => void;
  className?: string;
};

/** Sample photos hosted on the OdiaUI CDN. Pass your own `slides` to replace them. */
const SAMPLE_SLIDES: CurvedSlide[] = [
  ["workspace", "A minimal workspace"],
  ["arches", "Arches in India"],
  ["ink", "Two-tone ink cloud"],
  ["lake", "Blue lake below rocky mountains"],
  ["desk", "Desk seen from above"],
  ["developer", "A developer leading a planning session"],
].map(([slug, alt]) => ({
  src: getAsset(`blocks/curved-carousel/images/${slug}.jpg`),
  alt,
}));
/** Plain colour fields shown until slides are passed in or while they load. */
const FILLS = [
  ["#3b4252", "#14171f"],
  ["#d6d3d1", "#8a847f"],
  ["#5b6ee1", "#1e2462"],
  ["#c2735a", "#4a2318"],
  ["#4f8a7a", "#13322b"],
];

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

const FRAG = `
precision highp float;
uniform sampler2D atlas;
uniform vec2 res, grid;
uniform float cardW, cardH, gap, scroll, count, speed, radius, flareK, smearK, chromaK, start;

vec4 strip(float x, float y){
  float step = cardW + gap;
  float u = x + scroll + step * .5;
  float i = mod(floor(u / step), count);
  float lx = mod(u, step) - step * .5;
  vec2 q = abs(vec2(lx, y)) - vec2(cardW, cardH) * .5 + radius;
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - radius;
  if (d > .5) return vec4(0.);
  vec2 uv = clamp(vec2(lx / cardW, y / cardH) + .5, .002, .998);
  vec2 cell = vec2(mod(i, grid.x), floor(i / grid.x));
  float a = 1. - smoothstep(-.5, .5, d);
  return vec4(texture2D(atlas, (cell + uv) / grid).rgb * a, a);
}

void main(){
  vec2 p = vec2(gl_FragCoord.x - res.x * .5, res.y * .5 - gl_FragCoord.y);
  float n = p.x / (res.x * .5);
  float e = clamp((abs(n) - start) / (1. - start), 0., 1.);
  float y = p.y / (1. + .62 * flareK * pow(e, 2.4));
  float x = p.x - sign(n) * pow(e, 2.2) * res.x * .085 * flareK;
  float blur = (pow(max(e, .0001), 1.6) * res.x * .05 + speed * e) * smearK;
  float ca = (pow(e, 2.) * res.x * .022 + speed * .12 * e) * chromaK * sign(n);
  vec4 col = vec4(0.);
  const int S = 14;
  for (int k = 0; k < S; k++){
    float sx = x + (float(k) / float(S - 1) - .5) * blur;
    vec4 r = strip(sx + ca, y), g = strip(sx, y), b = strip(sx - ca, y);
    col += vec4(r.r, g.g, b.b, max(r.a, max(g.a, b.a)));
  }
  col /= float(S);
  float rim = smoothstep(cardH * .40, cardH * .5, abs(y)) * pow(e, 1.5) * min(chromaK, 1.);
  col.rgb = mix(col.rgb, col.rgb * vec3(.25, .45, 1.6), rim);
  gl_FragColor = col;
}`;

export function CurvedCarousel({
  slides = SAMPLE_SLIDES,
  aspect = 1.6,
  mobileAspect = 0.8,
  autoPlay = true,
  interval = 900,
  duration = 650,
  pauseOnHover = false,
  flare = 1,
  smear = 1,
  chroma = 1,
  nextLabel = "Swipe \u203a",
  onSlideChange,
  className,
}: CurvedCarouselProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  const [active, setActive] = useState(0);
  const [narrow, setNarrow] = useState(false);
  const ratio = narrow ? mobileAspect : aspect;

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  // Read by the render loop, so changing these never rebuilds the WebGL scene.
  const live = useRef({ slides, autoPlay, interval, duration, pauseOnHover, flare, smear, chroma, onSlideChange });
  live.current = { slides, autoPlay, interval, duration, pauseOnHover, flare, smear, chroma, onSlideChange };
  // Position is measured in cards. `target` is the card being moved to.
  const state = useRef({ pos: 0, from: 0, target: 0, began: -1e9, rest: 0, hover: false, step: 1, cardH: 1, start: 0.48, flare: 1 });
  const drag = useRef<{ x: number; y: number; pos: number; moved: boolean; time: number } | null>(null);

  const count = slides.length || FILLS.length;
  const sources = slides.map((s) => s.src).join("\n");
  const wrap = (i: number) => ((i % count) + count) % count;

  function goTo(target: number) {
    const s = state.current;
    s.from = s.pos;
    s.target = target;
    s.began = s.rest = performance.now();
    const index = wrap(target);
    setActive(index);
    live.current.onSlideChange?.(index);
  }
  const api = useRef(goTo);
  api.current = goTo;

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const gl = el.getContext("webgl", { antialias: false });
    if (!gl) return setFallback(true);

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return setFallback(true);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    // All cards share one texture, sized to fit whatever the device supports.
    const urls = sources ? sources.split("\n") : [];
    const n = urls.length || FILLS.length;
    const cols = Math.ceil(Math.sqrt(n));
    const rows = Math.ceil(n / cols);
    const max = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE) as number, 4096);
    const cw = Math.floor(Math.min(1280, max / cols, (max / rows) * ratio));
    const ch = Math.floor(cw / ratio);
    const atlas = document.createElement("canvas");
    atlas.width = cw * cols;
    atlas.height = ch * rows;
    const g = atlas.getContext("2d")!;
    const upload = () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    let alive = true;

    for (let i = 0; i < n; i++) {
      const x = (i % cols) * cw;
      const y = Math.floor(i / cols) * ch;
      const [a, b] = FILLS[i % FILLS.length];
      const fill = g.createLinearGradient(x, y, x + cw, y + ch);
      fill.addColorStop(0, a);
      fill.addColorStop(1, b);
      g.fillStyle = fill;
      g.fillRect(x, y, cw, ch);
      if (!urls[i]) continue;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (!alive) return;
        const scale = Math.max(cw / img.width, ch / img.height);
        const sw = cw / scale;
        const sh = ch / scale;
        g.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, cw, ch);
        upload();
      };
      img.onerror = () => console.warn(`CurvedCarousel: could not load ${urls[i]}`);
      img.src = urls[i];
    }
    upload();

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const res = uniform("res");
    const names = ["cardW", "cardH", "gap", "scroll", "count", "speed", "radius", "flareK", "smearK", "chromaK", "start"];
    const uniforms = names.map(uniform);
    gl.uniform2f(uniform("grid"), cols, rows);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    const s = state.current;
    s.rest = performance.now();

    const draw = (now: number) => {
      const o = live.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(el.clientWidth * dpr);
      const h = Math.round(el.clientHeight * dpr);
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
        gl.viewport(0, 0, w, h);
      }
      const last = s.pos;
      if (!drag.current) {
        const length = reduced.matches ? 0 : o.duration;
        const t = length ? Math.min(Math.max((now - s.began) / length, 0), 1) : 1;
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        s.pos = s.from + (s.target - s.from) * eased;
        const idle = o.autoPlay && !reduced.matches && !(o.pauseOnHover && s.hover) && !document.hidden;
        if (!idle) s.rest = now;
        else if (now - s.rest >= o.interval + length) api.current(s.target + 1);
      }

      // Phones get a tall card with slim neighbours and a gentler flare.
      const cardH = h / (narrow ? 1.45 : 1.7);
      const cardW = Math.min(cardH * ratio, w * 0.8);
      const start = narrow ? 0.68 : 0.48;
      const flareK = o.flare * (narrow ? 0.6 : 1);
      const gap = cardW * 0.055;
      s.step = (cardW + gap) / dpr;
      s.cardH = cardH / dpr;
      s.start = start;
      s.flare = flareK;
      const speed = reduced.matches ? 0 : Math.min(Math.abs(s.pos - last) * (cardW + gap), w * 0.09);
      const values = [cardW, cardH, gap, (((s.pos % n) + n) % n) * (cardW + gap), n, speed, (narrow ? 0 : 6) * dpr, flareK, o.smear * (narrow ? 0.3 : 1), o.chroma * (narrow ? 0.45 : 1), start];
      gl.uniform2f(res, w, h);
      values.forEach((v, i) => gl.uniform1f(uniforms[i], v));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible) frame = requestAnimationFrame(draw);
    };

    // Render only while on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      visible = entry.isIntersecting;
      if (visible) frame = requestAnimationFrame(draw);
    });
    observer.observe(el);
    const lost = () => setFallback(true);
    el.addEventListener("webglcontextlost", lost);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      el.removeEventListener("webglcontextlost", lost);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    };
  }, [sources, ratio, narrow]);

  /** Card under a pointer, using the same edge mapping as the shader. */
  function hit(e: PointerEvent<HTMLCanvasElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const s = state.current;
    const px = e.clientX - box.left - box.width / 2;
    const edge = Math.min(Math.max((Math.abs(px / (box.width / 2)) - s.start) / (1 - s.start), 0), 1);
    const x = px - Math.sign(px) * Math.pow(edge, 2.2) * box.width * 0.085 * s.flare;
    const y = (e.clientY - box.top - box.height / 2) / (1 + 0.62 * s.flare * Math.pow(edge, 2.4));
    if (Math.abs(y) > s.cardH / 2) return null;
    return Math.round(s.pos + x / s.step);
  }

  function release(e: PointerEvent<HTMLCanvasElement>, cancelled = false) {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    if (d.moved || cancelled) {
      const delta = state.current.pos - d.pos;
      const flick = performance.now() - d.time < 300 && Math.abs(delta) > 0.08;
      goTo(flick ? Math.round(d.pos) + Math.sign(delta) : Math.round(state.current.pos));
      return;
    }
    const card = hit(e);
    if (card === null) return goTo(Math.round(state.current.pos));
    const href = slides[wrap(card)]?.href;
    if (card === Math.round(state.current.pos) && href) window.location.assign(href);
    goTo(card);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowRight") goTo(state.current.target + 1);
    else if (e.key === "ArrowLeft") goTo(state.current.target - 1);
    else if (e.key === "Enter" && slides[active]?.href) window.location.assign(slides[active].href!);
    else return;
    e.preventDefault();
  }

  return (
    <div className={cn("w-full overflow-hidden text-center", className)}>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Showcase"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="w-full outline-offset-[-2px] focus-visible:outline-2 focus-visible:outline-current"
      >
        {fallback ? (
          <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-6">
            {slides.map((slide) => (
              <li key={slide.src} className="w-[80%] max-w-xl shrink-0 snap-center">
                <a href={slide.href}>
                  <img src={slide.src} alt={slide.alt} style={{ aspectRatio: ratio }} className="w-full object-cover sm:rounded-md" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <canvas
            ref={canvas}
            aria-hidden="true"
            style={{ "--curved-h": `${(70 / mobileAspect) * 1.45}vw` } as CSSProperties}
            className="block h-(--curved-h) w-full sm:h-[min(50.5vw,560px)] cursor-grab touch-pan-y select-none active:cursor-grabbing"
            onPointerEnter={(e) => (state.current.hover = e.pointerType === "mouse")}
            onPointerLeave={() => (state.current.hover = false)}
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { x: e.clientX, y: e.clientY, pos: state.current.pos, moved: false, time: performance.now() };
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d) return;
              if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) d.moved = true;
              state.current.pos = d.pos - (e.clientX - d.x) / state.current.step;
            }}
            onPointerUp={(e) => release(e)}
            onPointerCancel={(e) => release(e, true)}
          />
        )}
        {!fallback && slides.length > 0 && (
          <div className="sr-only">
            <p aria-live={autoPlay ? "off" : "polite"}>
              Slide {active + 1} of {count}: {slides[active]?.alt}
            </p>
            {slides[active]?.href && <a href={slides[active].href}>Open {slides[active].alt}</a>}
          </div>
        )}
      </div>

      {!fallback && nextLabel !== null && (
        <button
          type="button"
          onClick={() => goTo(state.current.target + 1)}
          className="mt-8 rounded-full bg-current/10 px-5 py-2.5 text-sm font-medium"
        >
          {nextLabel}
        </button>
      )}
    </div>
  );
}

export default CurvedCarousel;
