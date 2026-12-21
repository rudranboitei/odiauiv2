"use client";

import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useCallback, useEffect, useImperativeHandle, useRef, type PointerEvent as RPE, type ReactNode, type Ref } from "react";

export type EraserWrapHandle = { reset(): void; erase(): void; blowCrumbs(): void };
export type EraserWrapProps = {
  children: ReactNode; className?: string; ref?: Ref<EraserWrapHandle>;
  strength?: number; size?: number; sound?: boolean;
  /** URL of a looping rubber-on-paper recording. Synthetic noise if omitted. */
  soundSrc?: string;
  crumbs?: boolean; ghost?: boolean; disabled?: boolean;
  /** true: every touch drag erases. false: vertical swipes still scroll. */
  lockScroll?: boolean;
  renderEraser?: (size: number) => ReactNode;
  onErase?: (progress: number) => void;
  onComplete?: () => void;
};

type Pt = { x: number; y: number };
type Crumb = Pt & { vx: number; vy: number; r: number; l: number; w: number };
type Word = { x: number; y: number; w: number; h: number };
const B = 32;
const SKIP = "a,button,input,textarea,select,label,[data-no-erase]";
const rand = (n = 1) => Math.random() * n;
const ctx2d = (c: HTMLCanvasElement) => c.getContext("2d", { willReadFrequently: true })!;

function makeStamp() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d")!;
  for (let i = 0; i < 1100; i++) {
    const u = rand(64), v = rand(64), d = Math.hypot(u - 32, v - 32) / 31;
    if (d >= 1) continue;
    x.globalAlpha = (1 - d * d) * 0.85;
    x.fillRect(u, v, 1 + rand(3), 1 + rand(3));
  }
  return c;
}

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="80" height="80" filter="url(#n)"/></svg>')}")`;
const Grain = ({ className }: { className: string }) => <div className={`absolute mix-blend-soft-light ${className}`} style={{ backgroundImage: GRAIN }} />;

function StudioEraser({ size }: { size: number }) {
  const d = size * 0.22;
  const sleeve = "absolute inset-y-0 right-0 w-[68%] rounded-r-[5px]";
  return (
    <div className="h-full w-full" style={{ perspective: size * 6 }}>
      <div className="relative h-full w-full [transform-style:preserve-3d]" style={{ transform: "rotateX(26deg) rotateY(18deg)" }}>
        {/* end face: the rubbing side, stained with graphite */}
        <div className="absolute right-full top-0 h-full origin-right rounded-l-[6px] bg-[radial-gradient(ellipse_at_40%_80%,#8f8a86,#cbc4b6_45%,#e4ddcf)]" style={{ width: d, transform: `translateZ(${d / 2}px) rotateY(-90deg)` }}>
          <Grain className="inset-0 rounded-l-[6px]" />
        </div>
        {/* long side */}
        <div className="absolute left-0 top-full w-full origin-top rounded-b-[5px] bg-linear-to-b from-[#d8d1c2] to-[#b9b1a2]" style={{ height: d, transform: `translateZ(${d / 2}px) rotateX(-90deg)` }}>
          <Grain className="inset-0" />
          <div className={`${sleeve} bg-linear-to-b from-[#202124] to-[#101113]`}><Grain className="inset-0 opacity-60" /></div>
        </div>
        {/* top */}
        <div className="absolute inset-0 rounded-[5px] bg-linear-to-br from-[#fffdf8] to-[#e9e2d4] shadow-[inset_2px_2px_2px_white,inset_-1px_-2px_3px_rgb(120_105_80/0.3)]" style={{ transform: `translateZ(${d / 2}px)` }}>
          <Grain className="inset-0 rounded-[5px]" />
          <div className="absolute bottom-0 left-0 h-3/4 w-1/4 bg-[radial-gradient(ellipse_at_0%_90%,rgb(55_52_55/0.5),transparent_70%)]" />
          <div className={`${sleeve} flex items-center justify-center bg-[linear-gradient(165deg,#4a4c51,#2a2b2f_45%,#202124)] shadow-[-2px_0_3px_rgb(0_0_0/0.3),inset_0_1px_0_rgb(255_255_255/0.22)]`}>
            <Grain className="inset-0 opacity-60" />
            <div className="absolute inset-y-0 left-1.5 w-0.5 bg-linear-to-b from-[#f7e3a6] to-[#9c7a3e]" />
            <span className="font-semibold tracking-[0.2em] text-[#e9e4d8]" style={{ fontSize: size * 0.11 }}>STUDIO</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EraserWrap({
  children, className = "", ref, strength = 0.45, size = 80, sound = true, soundSrc,
  crumbs = true, ghost = true, disabled = false, lockScroll = false, renderEraser, onErase, onComplete,
}: EraserWrapProps) {
  const root = useRef<HTMLDivElement>(null), content = useRef<HTMLDivElement>(null);
  const ink = useRef<HTMLCanvasElement>(null), under = useRef<HTMLCanvasElement>(null), dust = useRef<HTMLCanvasElement>(null);
  const stamp = useRef<HTMLCanvasElement | null>(null);
  const words = useRef<Word[]>([]), bits = useRef<Crumb[]>([]);
  const last = useRef<(Pt & { t: number }) | null>(null);
  const raf = useRef(0), total = useRef(1), done = useRef(false), worn = useRef(0);
  const sweep = useRef<{ stop(): void } | null>(null);
  const audio = useRef<{ ctx: AudioContext; gain: GainNode; src: AudioBufferSourceNode } | null>(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0), y = useMotionValue(0), show = useMotionValue(0);
  const tilt = useMotionValue(-20), press = useMotionValue(1), wear = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 1200, damping: 60, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 1200, damping: 60, mass: 0.4 });
  const sTilt = useSpring(tilt, { stiffness: 320, damping: 15 });
  const sPress = useSpring(press, { stiffness: 500, damping: 28 });
  const radius = useTransform(wear, [0, 1], [8, 18]);
  const stretch = useTransform(wear, [0, 1], [1, 0.88]);

  /** Alpha coverage of one word box, or of the whole layer */
  const cover = (w?: Word) => {
    const c = ink.current!, k = c.width / (c.offsetWidth || 1);
    const d = ctx2d(c).getImageData(w ? w.x * k : 0, w ? w.y * k : 0, Math.max(1, w ? w.w * k : c.width), Math.max(1, w ? w.h * k : c.height)).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 16) n += d[i];
    return n;
  };

  const paint = useCallback((keep: boolean) => {
    const el = content.current, r = root.current, c = ink.current, u = under.current, f = dust.current;
    if (!el || !r || !c || !u || !f || !r.offsetWidth) return;
    // remember how much of each word is left, so reflow does not bring text back
    const before = keep ? words.current.map((w) => ({ now: cover(w), full: (w as Word & { full: number }).full })) : [];
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = r.offsetWidth + B * 2, H = r.offsetHeight + B * 2;
    for (const k of [c, u, f]) {
      k.width = W * dpr; k.height = H * dpr;
      k.style.width = `${W}px`; k.style.height = `${H}px`;
      ctx2d(k).setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    words.current = [];
    el.style.webkitTextFillColor = "";
    if (disabled) return;
    const a = ctx2d(c), g = ctx2d(u), o = c.getBoundingClientRect(), range = document.createRange();
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const seg = new Intl.Segmenter();
    for (let n = walk.nextNode() as Text | null; n; n = walk.nextNode() as Text | null) {
      const p = n.parentElement!;
      if (p.closest(SKIP)) continue;
      const s = getComputedStyle(p);
      for (const k of [a, g]) {
        k.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
        k.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing;
        k.fillStyle = s.color; k.textBaseline = "middle";
      }
      for (const m of n.data.matchAll(/\S+/g)) {
        range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
        // a word split across lines is drawn letter by letter
        const parts = range.getClientRects().length > 1
          ? Array.from(seg.segment(m[0]), (q) => [q.segment, m.index + q.index] as const)
          : [[m[0], m.index] as const];
        for (const [text, at] of parts) {
          range.setStart(n, at); range.setEnd(n, at + text.length);
          const b = range.getBoundingClientRect();
          const str = s.textTransform === "uppercase" ? text.toUpperCase() : text;
          const box = { x: b.left - o.left, y: b.top - o.top, w: b.width, h: b.height, full: 0 };
          const old = before[words.current.length];
          a.globalAlpha = old?.full ? Math.min(1, old.now / old.full) : 1;
          a.fillText(str, box.x, box.y + box.h / 2);
          a.globalAlpha = 1;
          box.full = old?.full || cover(box);
          if (ghost) { g.globalAlpha = 0.08; g.fillText(str, box.x + 0.6, box.y + box.h / 2 + 0.6); g.globalAlpha = 1; }
          words.current.push(box);
        }
      }
    }
    el.style.webkitTextFillColor = "transparent";
    total.current = words.current.reduce((n, w) => n + (w as Word & { full: number }).full, 0) || 1;
  }, [disabled, ghost]);

  const reset = useCallback(() => {
    sweep.current?.stop();
    bits.current = []; done.current = false; worn.current = 0; wear.set(0);
    paint(false);
  }, [paint, wear]);

  useEffect(() => {
    let frame = 0;
    const redo = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => paint(true)); };
    const size = new ResizeObserver(redo);
    size.observe(root.current!);
    const text = new MutationObserver(() => { words.current = []; redo(); });
    text.observe(content.current!, { subtree: true, childList: true, characterData: true });
    const theme = new MutationObserver(redo);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", redo);
    document.fonts.ready.then(redo);
    return () => {
      size.disconnect(); text.disconnect(); theme.disconnect(); scheme.removeEventListener("change", redo);
      cancelAnimationFrame(frame); cancelAnimationFrame(raf.current); sweep.current?.stop();
      audio.current?.ctx.close(); audio.current = null;
    };
  }, [paint]);

  const tick = () => {
    cancelAnimationFrame(raf.current);
    const f = dust.current!, c = ctx2d(f);
    c.clearRect(0, 0, f.width, f.height);
    let moving = false;
    for (const p of bits.current) {
      p.x += p.vx; p.y += p.vy; p.vx *= 0.86; p.vy *= 0.86; p.r += p.vx * 0.06;
      if (Math.abs(p.vx) + Math.abs(p.vy) > 0.1) moving = true;
      c.save(); c.translate(p.x, p.y); c.rotate(p.r);
      c.lineCap = "round";
      const k = Math.sin(p.l * 7.3), n = 6;
      const at = (i: number) => [-p.l / 2 + (p.l * i) / n, Math.sin(i * 1.4 + k * 3) * p.w * 0.55 * k] as const;
      // contact shadow, rubber body, rolled-in graphite, highlight
      for (const [color, scale, dx, dy] of [["rgba(0,0,0,.2)", 1, 1, 1.8], ["#c9c2b6", 1, 0, 0], ["rgba(60,58,62,.6)", 0.5, 0.2, 0.3], ["rgba(255,255,255,.55)", 0.22, -0.3, -0.7]] as const) {
        c.strokeStyle = color;
        for (let i = 0; i < n; i++) {
          c.lineWidth = Math.max(0.5, p.w * scale * (0.45 + Math.sin((Math.PI * (i + 0.5)) / n)));
          c.beginPath(); c.moveTo(at(i)[0] + dx, at(i)[1] + dy); c.lineTo(at(i + 1)[0] + dx, at(i + 1)[1] + dy); c.stroke();
        }
      }
      c.restore();
    }
    if (moving) raf.current = requestAnimationFrame(tick);
  };

  const rub = (a: Pt, b: Pt) => {
    const c = ctx2d(ink.current!), st = (stamp.current ??= makeStamp());
    const len = Math.hypot(b.x - a.x, b.y - a.y), w = size * 0.7, h = size * 0.52;
    const hit = words.current.some((q) => b.x + B > q.x - w / 2 && b.x + B < q.x + q.w + w / 2 && b.y + B > q.y - h / 2 && b.y + B < q.y + q.h + h / 2);
    c.globalCompositeOperation = "destination-out";
    c.globalAlpha = strength;
    const steps = Math.max(1, Math.ceil(len / 5));
    for (let i = 0; i <= steps; i++)
      c.drawImage(st, a.x + ((b.x - a.x) * i) / steps + B - w / 2 + rand(3), a.y + ((b.y - a.y) * i) / steps + B - h / 2 + rand(3), w, h);
    c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
    worn.current += len; wear.set(Math.min(1, worn.current / 30000));
    if (hit && ghost) {
      const g = ctx2d(under.current!);
      g.globalAlpha = 0.025; g.drawImage(st, b.x + B - w / 2, b.y + B - h / 4, w, h / 2); g.globalAlpha = 1;
    }
    if (!crumbs || len < 2) return;
    for (const p of bits.current)
      if (Math.hypot(p.x - b.x - B, p.y - b.y - B) < w / 2) { p.vx += (b.x - a.x) * 0.08; p.vy += (b.y - a.y) * 0.08; }
    if (hit && rand() < 0.7) {
      const near = bits.current.find((p) => p.l < 24 && Math.hypot(p.x - b.x - B, p.y - b.y - B) < 24);
      if (near && rand() < 0.5) { near.l += 2; near.w = Math.min(4.5, near.w + 0.2); }
      else bits.current.push({ x: b.x + B + rand(30) - 15, y: b.y + B + rand(20), vx: reduced ? 0 : rand(6) - 3, vy: reduced ? 0 : rand(4) - 1, r: rand(6), l: 3 + rand(7), w: 1.5 + rand(2) });
      // loose specks around the stroke
      if (rand() < 0.6) bits.current.push({ x: b.x + B + rand(50) - 25, y: b.y + B + rand(36) - 6, vx: 0, vy: 0, r: rand(6), l: 0.6 + rand(1.4), w: 0.6 + rand(0.8) });
      while (bits.current.length > 320) bits.current.shift();
    }
    tick();
  };

  const voice = (speed: number) => {
    const s = audio.current;
    if (!s || !sound) return;
    const now = s.ctx.currentTime, g = s.gain.gain;
    g.cancelScheduledValues(now);
    g.setTargetAtTime(Math.min(speed, 1.4) * (0.8 + rand(0.4)), now, 0.015);
    g.setTargetAtTime(0, now + 0.06, 0.035);
    s.src.playbackRate.setTargetAtTime(0.85 + Math.min(speed, 2) * 0.2, now, 0.04);
  };

  const startAudio = async () => {
    if (!sound) return;
    if (audio.current) return void audio.current.ctx.resume();
    const ctx = new AudioContext(), gain = ctx.createGain(), src = ctx.createBufferSource(), filter = ctx.createBiquadFilter();
    gain.gain.value = 0;
    filter.type = "lowpass"; filter.frequency.value = soundSrc ? 12000 : 2200;
    src.connect(filter).connect(gain).connect(ctx.destination);
    audio.current = { ctx, gain, src };
    let buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let v = 0;
    for (let i = 0; i < d.length; i++) d[i] = v = v * 0.7 + (rand(2) - 1) * 0.3;
    if (soundSrc) {
      try { buf = await ctx.decodeAudioData(await (await fetch(soundSrc)).arrayBuffer()); } catch { /* keep synthetic */ }
    }
    if (ctx.state === "closed") return;
    src.buffer = buf; src.loop = true; src.start();
  };

  const report = () => {
    if (!onErase && !onComplete) return;
    const p = Math.max(0, Math.min(1, 1 - cover() / total.current));
    onErase?.(p);
    if (p > 0.9 && !done.current) { done.current = true; onComplete?.(); }
  };

  const step = (p: Pt & { t: number }) => {
    x.set(p.x); y.set(p.y);
    const a = last.current;
    if (!a) return;
    if (!reduced) tilt.set(-20 + Math.max(-14, Math.min(14, (p.x - a.x) * 0.8)));
    rub(a, p);
    voice(Math.hypot(p.x - a.x, p.y - a.y) / Math.max(p.t - a.t, 8));
    last.current = p;
  };

  const place = (p: Pt) => { x.jump(p.x); y.jump(p.y); sx.jump(p.x); sy.jump(p.y); show.set(1); };
  const rest = () => { last.current = null; press.set(1); tilt.set(-20); };

  useImperativeHandle(ref, () => ({
    reset,
    erase() {
      if (disabled || !words.current.length) return;
      sweep.current?.stop();
      const list = words.current;
      let prev = -1;
      sweep.current = animate(0, list.length - 0.001, {
        duration: reduced ? 0.3 : Math.min(8, list.length * 0.22), ease: "linear",
        onUpdate(v) {
          const i = Math.floor(v), q = list[i], f = v - i;
          const p = { x: q.x - B + q.w * f, y: q.y - B + q.h / 2 + Math.sin(v * 25) * q.h * 0.2, t: performance.now() };
          if (i !== prev) { prev = i; last.current = p; place(p); }
          for (let k = 0; k < 3; k++) rub({ x: q.x - B, y: p.y }, p);
          step(p);
        },
        onComplete() { rest(); show.set(0); report(); },
      });
    },
    blowCrumbs() {
      bits.current.forEach((p) => { p.vx = 30 + rand(40); p.vy = rand(14) - 7; });
      tick();
      setTimeout(() => { bits.current = []; if (dust.current) tick(); }, 500);
    },
  }));

  const point = (e: RPE) => {
    const r = root.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top - (e.pointerType === "touch" ? 30 : 0), t: e.timeStamp };
  };
  const up = (e: RPE) => {
    if (e.pointerType !== "mouse") show.set(0);
    if (!last.current) return;
    rest(); report();
  };
  const h = size * 0.46;

  return (
    <div
      ref={root}
      className={`relative select-none ${disabled ? "" : `cursor-none ${lockScroll ? "touch-none" : "touch-pan-y"}`} ${className}`}
      onPointerDown={(e) => {
        if (disabled || e.button !== 0 || (e.target as Element).closest(SKIP)) return;
        sweep.current?.stop();
        e.currentTarget.setPointerCapture(e.pointerId);
        startAudio();
        const p = point(e);
        place(p); if (!reduced) press.set(0.93);
        last.current = p;
      }}
      onPointerMove={(e) => {
        if (disabled) return;
        const p = point(e);
        if (e.pointerType === "mouse") show.set((e.target as Element).closest(SKIP) ? 0 : 1);
        step(p);
      }}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerLeave={() => !last.current && show.set(0)}
    >
      <canvas ref={under} aria-hidden className="pointer-events-none absolute -left-8 -top-8" />
      <div ref={content} className="relative [&_:is(a,button,input,textarea,select,label,[data-no-erase])]:cursor-auto [&_:is(a,button,input,textarea,select,label,[data-no-erase])]:[-webkit-text-fill-color:currentColor]">
        {children}
      </div>
      <canvas ref={ink} aria-hidden className="pointer-events-none absolute -left-8 -top-8" />
      <canvas ref={dust} aria-hidden className="pointer-events-none absolute -left-8 -top-8" />
      {!disabled && (
        <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 z-10" style={{ x: reduced ? x : sx, y: reduced ? y : sy, opacity: show }}>
          <motion.div
            className="relative overflow-visible drop-shadow-[5px_12px_9px_rgb(0_0_0/0.28)]"
            style={{ width: size, height: h, marginLeft: -size * 0.15, marginTop: -h / 2, rotate: sTilt, scale: sPress, scaleX: stretch, borderRadius: radius, originX: 0.15 }}
          >
            {renderEraser ? renderEraser(size) : <StudioEraser size={size} />}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
