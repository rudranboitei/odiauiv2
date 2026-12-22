"use client";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import * as opentype from "opentype.js";

/** Font files are NOT bundled. Put your licensed copies in /public/fonts. */
export const SIGNATURE_FONTS = {
  signature: "/fonts/birmingham-signature.ttf",
  autograph: "/fonts/rutinitas.woff",
};

export interface SignatureProps {
  text: string;
  variant?: keyof typeof SIGNATURE_FONTS;
  /** Any .ttf, .otf or .woff URL. Overrides variant. */
  fontSrc?: string;
  size?: number;
  color?: string;
  /** Writing time in seconds. Defaults to a pace based on text length. */
  duration?: number;
  delay?: number;
  flourish?: boolean;
  trigger?: "view" | "mount";
  className?: string;
  style?: CSSProperties;
  onComplete?: () => void;
}

const cache = new Map<string, Promise<opentype.Font>>();
function loadFont(src: string) {
  let font = cache.get(src);
  if (!font) {
    font = fetch(src).then(r => { if (!r.ok) throw new Error(`${r.status} for ${src}`); return r.arrayBuffer(); }).then(b => opentype.parse(b));
    font.catch(() => cache.delete(src));
    cache.set(src, font);
  }
  return font;
}

function layout(font: opentype.Font, text: string, size: number) {
  let clock = 0;
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  const glyphs: { d: string; x: number; y: number; w: number; h: number; at: number; span: number }[] = [];
  for (const path of font.getPaths(text, 0, 0, size)) {
    const b = path.getBoundingBox();
    if (b.x2 - b.x1 <= 0) { clock += size * 0.45; continue; } // a space: the pen lifts
    left = Math.min(left, b.x1); top = Math.min(top, b.y1); right = Math.max(right, b.x2); bottom = Math.max(bottom, b.y2);
    const span = Math.max(b.x2 - b.x1, size * 0.2);
    glyphs.push({ d: path.toPathData(2), x: b.x1, y: b.y1, w: b.x2 - b.x1, h: b.y2 - b.y1, at: clock, span });
    clock += span * 0.82; // slight overlap keeps the hand moving
  }
  if (!glyphs.length) return null;
  const total = Math.max(...glyphs.map(g => g.at + g.span));
  return { glyphs, total, left, top, right, bottom };
}

export function Signature({ text, variant = "signature", fontSrc, size = 72, color = "currentColor", duration, delay = 0,
  flourish = true, trigger = "view", className, style, onComplete }: SignatureProps) {
  const src = fontSrc ?? SIGNATURE_FONTS[variant];
  const [art, setArt] = useState<ReturnType<typeof layout>>(null);
  const [failed, setFailed] = useState(false);
  const root = useRef<HTMLSpanElement>(null);
  const seen = useInView(root, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const uid = "sig" + useId().replace(/:/g, "");

  useEffect(() => {
    let live = true;
    setFailed(false); setArt(null);
    loadFont(src).then(f => { if (live) setArt(layout(f, text, size)); })
      .catch(e => { console.warn("Signature: font failed to load.", e); if (live) setFailed(true); });
    return () => { live = false; };
  }, [src, text, size]);

  const play = !!art && (trigger === "mount" || seen);
  const time = reduce ? 0 : duration ?? Math.min(4.5, 0.8 + text.length * 0.12);
  const wait = reduce ? 0 : delay;
  const pad = size * 0.35;

  let svg = null;
  if (art) {
    const { left, top, right, bottom, total } = art;
    const w = right - left, base = Math.max(bottom, size * 0.1);
    const vw = w + pad * 2, vh = base - top + pad * 2;
    const swoosh = `M ${left + w * 0.06} ${base + size * 0.14} C ${left + w * 0.3} ${base + size * 0.02}, ${left + w * 0.62} ${base + size * 0.26}, ${right + size * 0.12} ${base - size * 0.02}`;
    svg = (
      <svg aria-hidden="true" width={vw} height={vh} viewBox={`${left - pad} ${top - pad} ${vw} ${vh}`} style={{ maxWidth: "100%", height: "auto", overflow: "visible" }}>
        {art.glyphs.map((g, i) => {
          const lean = g.h * 0.3;
          return (<g key={i}>
            <clipPath id={`${uid}-${i}`}>
              <motion.rect x={g.x - lean} y={g.y - 4} height={g.h + 8} style={{ skewX: -14, originX: 0.5, originY: 0.5 }}
                initial={{ width: 0 }} animate={{ width: play ? g.w + lean * 2 : 0 }}
                transition={{ duration: (g.span / total) * time, delay: wait + (g.at / total) * time, ease: [0.35, 0.1, 0.55, 0.95] }}
                onAnimationComplete={() => { if (play && !flourish && g.at + g.span === total) onComplete?.(); }} />
            </clipPath>
            <path d={g.d} clipPath={`url(#${uid}-${i})`} fill={color} stroke={color} strokeWidth={size * 0.006} strokeLinejoin="round" />
          </g>);
        })}
        {flourish && (
          <motion.path d={swoosh} fill="none" stroke={color} strokeWidth={size * 0.022} strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }} animate={play ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ pathLength: { delay: wait + time + (reduce ? 0 : 0.15), duration: reduce ? 0 : 0.55, ease: [0.7, 0, 0.15, 1] }, opacity: { delay: wait + time + (reduce ? 0 : 0.15), duration: 0.01 } }}
            onAnimationComplete={() => { if (play) onComplete?.(); }} />
        )}
      </svg>
    );
  }

  return (
    <span ref={root} role="img" aria-label={text} className={className} style={{ display: "inline-block", maxWidth: "100%", minHeight: size * 1.6, minWidth: size, ...style }}>
      {failed ? <span style={{ fontFamily: "cursive", fontSize: size * 0.7 }}>{text}</span> : svg}
    </span>
  );
}
