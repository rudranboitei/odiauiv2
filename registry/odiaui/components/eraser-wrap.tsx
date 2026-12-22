"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import {
  useCallback, useEffect, useImperativeHandle, useRef,
  type PointerEvent, type ReactNode, type Ref,
} from "react";

export type EraserWrapHandle = { reset: () => void; blowCrumbs: () => void };

export type EraserWrapProps = {
  children: ReactNode;
  className?: string;
  ref?: Ref<EraserWrapHandle>;
  /** Lift per pass, 0.05 to 1 */
  strength?: number;
  /** Eraser width in px */
  size?: number;
  sound?: boolean;
  crumbs?: boolean;
  disabled?: boolean;
  label?: string;
  /** Called after each stroke with the erased share, 0 to 1 */
  onErase?: (progress: number) => void;
};

type Crumb = { x: number; y: number; vx: number; vy: number; r: number; l: number; w: number };

const BLEED = 32;
const SKIP = "a,button,input,textarea,select,label,[data-no-erase]";
const rand = (n = 1) => Math.random() * n;

export function EraserWrap({
  children, className = "", ref, strength = 0.4, size = 76,
  sound = true, crumbs = true, disabled = false, label = "Eraser", onErase,
}: EraserWrapProps) {
  const root = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const ink = useRef<HTMLCanvasElement>(null);
  const dust = useRef<HTMLCanvasElement>(null);
  const bits = useRef<Crumb[]>([]);
  const last = useRef<{ x: number; y: number; t: number } | null>(null);
  const total = useRef(1);
  const raf = useRef(0);
  const audio = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const tilt = useMotionValue(-22);
  const press = useMotionValue(1);
  const show = useMotionValue(0);
  const spring = reduced ? { duration: 0 } : { stiffness: 900, damping: 45, mass: 0.5 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const sTilt = useSpring(tilt, { stiffness: 300, damping: 14 });
  const sPress = useSpring(press, { stiffness: 500, damping: 25 });

  const inked = () => {
    const c = ink.current!;
    if (!c.width || !c.height) return 0;
    const d = c.getContext("2d", { willReadFrequently: true })!.getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 64) if (d[i] > 40) n++;
    return n;
  };

  const paint = useCallback(() => {
    const el = content.current, c = ink.current, f = dust.current;
    if (!el || !c || !f) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = el.offsetWidth + BLEED * 2, h = el.offsetHeight + BLEED * 2;
    for (const k of [c, f]) {
      k.width = w * dpr; k.height = h * dpr;
      k.style.width = `${w}px`; k.style.height = `${h}px`;
      k.getContext("2d", { willReadFrequently: true })!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    bits.current = [];
    el.style.webkitTextFillColor = "";
    if (disabled) return;
    const ctx = c.getContext("2d")!;
    const o = c.getBoundingClientRect();
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let n = walk.nextNode() as Text | null; n; n = walk.nextNode() as Text | null) {
      const p = n.parentElement!;
      if (p.closest(SKIP)) continue;
      const s = getComputedStyle(p);
      ctx.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      ctx.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing;
      ctx.fillStyle = s.color;
      ctx.textBaseline = "middle";
      for (const m of n.data.matchAll(/\S+/g)) {
        range.setStart(n, m.index);
        range.setEnd(n, m.index + m[0].length);
        const b = range.getBoundingClientRect();
        const word = s.textTransform === "uppercase" ? m[0].toUpperCase() : m[0];
        ctx.fillText(word, b.left - o.left, b.top - o.top + b.height / 2);
      }
    }
    el.style.webkitTextFillColor = "transparent";
    total.current = inked() || 1;
  }, [disabled]);

  useEffect(() => {
    let width = 0;
    const ro = new ResizeObserver(([e]) => {
      if (e.contentRect.width !== width) { width = e.contentRect.width; paint(); }
    });
    ro.observe(content.current!);
    document.fonts.ready.then(paint);
    return () => ro.disconnect();
  }, [paint]);

  useEffect(() => () => {
    cancelAnimationFrame(raf.current);
    audio.current?.ctx.close();
    audio.current = null;
  }, []);

  const animate = () => {
    cancelAnimationFrame(raf.current);
    const f = dust.current!, ctx = f.getContext("2d")!;
    ctx.clearRect(0, 0, f.width, f.height);
    let moving = false;
    for (const p of bits.current) {
      p.x += p.vx; p.y += p.vy; p.vx *= 0.86; p.vy *= 0.86;
      if (Math.abs(p.vx) + Math.abs(p.vy) > 0.1) moving = true;
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.lineCap = "round"; ctx.lineWidth = p.w; ctx.strokeStyle = "#8b938b";
      ctx.shadowColor = "#0004"; ctx.shadowOffsetY = 2;
      ctx.beginPath(); ctx.moveTo(-p.l / 2, 0); ctx.quadraticCurveTo(0, p.w, p.l / 2, 0); ctx.stroke();
      ctx.restore();
    }
    if (moving) raf.current = requestAnimationFrame(animate);
  };

  useImperativeHandle(ref, () => ({
    reset: paint,
    blowCrumbs: () => {
      bits.current.forEach((p) => { p.vx = 30 + rand(40); p.vy = rand(14) - 7; });
      animate();
      setTimeout(() => { bits.current = []; animate(); }, 500);
    },
  }));

  const startAudio = () => {
    if (!sound) return;
    if (audio.current) return void audio.current.ctx.resume();
    const ctx = new AudioContext();
    const buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let v = 0;
    for (let i = 0; i < d.length; i++) d[i] = v = v * 0.75 + (rand(2) - 1) * 0.3;
    const src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass"; filter.frequency.value = 1100; filter.Q.value = 0.7;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start();
    audio.current = { ctx, gain };
  };

  const point = (e: PointerEvent) => {
    const r = root.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top - (e.pointerType === "touch" ? 36 : 0), t: e.timeStamp };
  };

  const rub = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const ctx = ink.current!.getContext("2d")!;
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    const half = size * 0.32;
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    for (let i = 0, steps = Math.ceil(len / 4); i <= steps; i++) {
      const px = a.x + ((b.x - a.x) * i) / (steps || 1) + BLEED;
      const py = a.y + ((b.y - a.y) * i) / (steps || 1) + BLEED;
      // speckles give an uneven, paper-grain lift
      for (let j = 0; j < 45; j++) {
        ctx.globalAlpha = strength * (0.3 + rand(0.7));
        ctx.fillRect(px + rand(half * 2) - half, py + rand(half * 1.4) - half * 0.7, 2 + rand(4), 2 + rand(4));
      }
    }
    ctx.restore();
    if (crumbs && len > 2 && rand() < 0.7) {
      bits.current.push({ x: b.x + BLEED + rand(30) - 15, y: b.y + BLEED + rand(20) - 5, vx: rand(8) - 4, vy: rand(6) - 2, r: rand(6), l: 3 + rand(9), w: 1.5 + rand(2.5) });
      if (bits.current.length > 350) bits.current.shift();
      animate();
    }
  };

  const move = (e: PointerEvent) => {
    const p = point(e);
    x.set(p.x); y.set(p.y);
    if (e.pointerType === "mouse") show.set(1);
    const a = last.current;
    if (!a) return;
    const speed = Math.hypot(p.x - a.x, p.y - a.y) / Math.max(p.t - a.t, 1);
    tilt.set(-22 + Math.max(-14, Math.min(14, (p.x - a.x) * 0.8)));
    rub(a, p);
    const s = audio.current;
    if (s && sound) {
      const now = s.ctx.currentTime;
      s.gain.gain.cancelScheduledValues(now);
      s.gain.gain.setTargetAtTime(Math.min(speed, 1.2), now, 0.02);
      s.gain.gain.setTargetAtTime(0, now + 0.07, 0.03);
    }
    last.current = p;
  };

  const down = (e: PointerEvent) => {
    if (disabled || (e.target as Element).closest(SKIP)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startAudio();
    const p = point(e);
    x.jump(p.x); y.jump(p.y); sx.jump(p.x); sy.jump(p.y);
    show.set(1); press.set(0.92);
    last.current = p;
  };

  const up = (e: PointerEvent) => {
    if (!last.current) return;
    last.current = null;
    press.set(1); tilt.set(-22);
    if (e.pointerType !== "mouse") show.set(0);
    onErase?.(Math.max(0, Math.min(1, 1 - inked() / total.current)));
  };

  const h = size * 0.46;

  return (
    <div
      ref={root}
      className={`relative select-none ${disabled ? "" : "cursor-none touch-none"} ${className}`}
      onPointerDown={down}
      onPointerMove={disabled ? undefined : move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerLeave={() => !last.current && show.set(0)}
    >
      <div ref={content} className="[&_:is(a,button,input,textarea,select,label,[data-no-erase])]:cursor-auto [&_:is(a,button,input,textarea,select,label,[data-no-erase])]:[-webkit-text-fill-color:currentColor]">
        {children}
      </div>
      <canvas ref={ink} aria-hidden className="pointer-events-none absolute -left-8 -top-8" />
      <canvas ref={dust} aria-hidden className="pointer-events-none absolute -left-8 -top-8" />
      {!disabled && (
        <motion.div aria-hidden className="pointer-events-none absolute left-0 top-0 z-10" style={{ x: sx, y: sy, opacity: show }}>
          <motion.div
            className="relative drop-shadow-[6px_12px_8px_rgb(0_0_0/0.25)]"
            style={{ width: size, height: h, marginLeft: -size * 0.15, marginTop: -h / 2, rotate: sTilt, scale: sPress, originX: 0.15 }}
          >
            {/* side face */}
            <div className="absolute inset-x-0 top-full h-2 rounded-b-[5px] bg-[#8fc79a]" />
            {/* mint rubber */}
            <div className="absolute inset-0 rounded-[5px] bg-linear-to-br from-[#d9f7de] to-[#aee3b8]" />
            {/* kraft sleeve */}
            <div className="absolute -top-px bottom-[-9px] right-0 flex w-[70%] flex-col items-center justify-center rounded-r-[4px] bg-linear-to-b from-[#c6a57c] to-[#a98a63] leading-none text-[#1d1a16]">
              <span className="font-serif italic" style={{ fontSize: size * 0.17 }}>{label}</span>
              <span className="mt-0.5 font-bold tracking-wide" style={{ fontSize: size * 0.07 }}>SOFT RUB</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default EraserWrap;
