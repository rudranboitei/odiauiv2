"use client";

import { useEffect, useId, useRef, type RefObject } from "react";
import { InkCharacter, InkDefs, type InkVariant } from "./ink-character";
import { DROP_COUNT, InkPhysics, SPRITE_ANCHOR, type InkMode, type Pt } from "./ink-physics";

export interface InkRunnerProps {
  /**
   * "thinking": stands at the target, no tail.
   * "writing": runs after the target with the liquid tail.
   * "leaving": speeds off to the right, then calls `onGone`.
   */
  mode: InkMode;
  /**
   * Where the character should be, in the coordinates of the positioned parent element.
   * Read every frame, so write to it from effects and never trigger a React render per frame.
   */
  targetRef: RefObject<Pt | null>;
  variant?: InkVariant;
  /** Sprite size in px. Everything (tail, drops, speeds) scales with it. */
  size?: number;
  /** Snap to the target without running, and draw no tail. */
  reducedMotion?: boolean;
  onGone?: () => void;
  className?: string;
}

/**
 * The ink character and its liquid tail.
 *
 * Place it inside a `position: relative` element. It fills that element with a
 * non-interactive overlay and moves with transforms only. The animation loop lives in one
 * `requestAnimationFrame` and never causes a React render.
 */
export function InkRunner({
  mode,
  targetRef,
  variant = "knife",
  size = 40,
  reducedMotion = false,
  onGone,
  className,
}: InkRunnerProps) {
  const uid = "inky" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const charRef = useRef<HTMLDivElement>(null);
  const tailRef = useRef<SVGPathElement>(null);
  const hiRef = useRef<SVGPathElement>(null);
  const dropRefs = useRef<(SVGGElement | null)[]>([]);
  const modeRef = useRef(mode);
  const goneRef = useRef(onGone);

  useEffect(() => {
    modeRef.current = mode;
    goneRef.current = onGone;
  });

  useEffect(() => {
    const root = rootRef.current;
    const charEl = charRef.current;
    const tailEl = tailRef.current;
    const hiEl = hiRef.current;
    if (!root || !charEl || !tailEl || !hiEl) return;

    const scale = size / 40;
    const start = targetRef.current ?? { x: 24 * scale, y: 13 * scale };
    const phys = new InkPhysics(start, scale);

    const apply = (time: number) => {
      charEl.style.transform = `translate3d(${phys.x - size * SPRITE_ANCHOR.x}px,${phys.y - size * SPRITE_ANCHOR.y}px,0) scaleX(${phys.dir})`;
      charEl.style.opacity = "1";
      const shape = phys.shape(time);
      tailEl.setAttribute("d", shape.d);
      hiEl.setAttribute("d", shape.hi);
      hiEl.setAttribute("stroke-opacity", shape.hiOpacity.toFixed(2));
      for (let i = 0; i < DROP_COUNT; i++) {
        const g = dropRefs.current[i];
        const o = phys.drops[i];
        if (!g) continue;
        if (o.on) {
          g.setAttribute("transform", `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) scale(${o.r.toFixed(2)})`);
          g.setAttribute("opacity", Math.min(1, o.life / 0.25).toFixed(2));
        } else {
          g.setAttribute("opacity", "0");
        }
      }
    };

    let raf = 0;
    let last = performance.now();
    let finished = false;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      phys.mode = modeRef.current;
      const done = phys.step(dt, targetRef.current, root.clientWidth, reducedMotion);
      apply(now / 1000);
      if (done && !finished) {
        finished = true;
        goneRef.current?.();
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    apply(last / 1000);
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [size, reducedMotion, targetRef]);

  const pose = mode === "thinking" || reducedMotion ? "stand" : "run";

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={className}
      style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none", zIndex: 10 }}
    >
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
        <InkDefs uid={uid} />
        <path ref={tailRef} fill={`url(#${uid}-tail)`} stroke="var(--inky-edge, transparent)" strokeWidth={0.6} />
        <path ref={hiRef} fill="none" stroke="#fff" strokeLinecap="round" strokeWidth={1.5} strokeOpacity={0} />
        {Array.from({ length: DROP_COUNT }, (_, i) => (
          <g key={i} opacity={0} ref={(el) => void (dropRefs.current[i] = el)}>
            <circle r={1} fill={`url(#${uid}-drop)`} />
            <circle cx={-0.35} cy={-0.4} r={0.3} fill="#fff" fillOpacity={0.85} />
          </g>
        ))}
      </svg>
      <div
        ref={charRef}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: size,
          height: size,
          opacity: 0,
          willChange: "transform",
          filter: "drop-shadow(0 0 .6px var(--inky-edge, transparent))",
        }}
      >
        <InkCharacter uid={uid} variant={variant} pose={pose} />
      </div>
    </div>
  );
}

export default InkRunner;
