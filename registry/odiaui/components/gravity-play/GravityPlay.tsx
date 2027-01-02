"use client";

import Matter from "matter-js";
import { motion, useAnimationFrame, useReducedMotion } from "motion/react";
import { useEffect, useRef, type PointerEvent } from "react";
import { FLOWER_NAMES, paintFlower, type FlowerName } from "./flowers";

const { Bodies, Body, Composite, Constraint, Engine } = Matter;

const VARIANTS = {
  gravity: { g: 1, bounce: 0.4, air: 0.012 },
  flip: { g: -1, bounce: 0.4, air: 0.012 },
  zero: { g: 0, bounce: 0.95, air: 0 },
  bouncy: { g: 1, bounce: 0.95, air: 0.002 },
} as const;

export type GravityVariant = keyof typeof VARIANTS;

export type GravityItem = {
  id: string;
  /** Built-in flower. Ignored when `src` is set. */
  flower?: FlowerName;
  /** Your own image or icon. */
  src?: string;
  label?: string;
  href?: string;
  /** Size multiplier. */
  scale?: number;
};

const DEFAULT_ITEMS: GravityItem[] = Array.from({ length: 18 }, (_, i) => ({
  id: `flower-${i}`,
  flower: FLOWER_NAMES[i % FLOWER_NAMES.length],
  scale: [1, 1.22, 0.82][i % 3],
}));

export type GravityPlayProps = {
  variant?: GravityVariant;
  tone?: "color" | "mono";
  /** Keep this array stable (define it outside your component or memoize it). */
  items?: GravityItem[];
  className?: string;
};

export function GravityPlay({ variant = "gravity", tone = "color", items = DEFAULT_ITEMS, className = "" }: GravityPlayProps) {
  const stage = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const engine = useRef<Matter.Engine | null>(null);
  const bodies = useRef<Matter.Body[]>([]);
  const drag = useRef<{ joint: Matter.Constraint; x: number; y: number } | null>(null);
  const clock = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const world = Engine.create({ positionIterations: 10, velocityIterations: 8 });
    engine.current = world;
    let width = el.clientWidth;
    let height = el.clientHeight;
    const unit = Math.max(76, Math.min(164, Math.sqrt(width * height) / 5.6));

    bodies.current = items.map((item, i) => {
      const size = unit * (item.scale ?? 1);
      const node = nodes.current[i]!;
      node.style.width = node.style.height = `${size}px`;
      node.querySelector("img")!.src = item.src ?? paintFlower(item.flower ?? "daisy");
      const x = size / 2 + Math.random() * Math.max(1, width - size);
      const y = size / 2 + Math.random() * height * 0.5;
      return Bodies.circle(x, y, size * 0.43, { friction: 0.3 });
    });
    Composite.add(world.world, bodies.current);

    let walls: Matter.Body[] = [];
    const observer = new ResizeObserver(() => {
      width = el.clientWidth;
      height = el.clientHeight;
      const t = 400;
      const wall = (x: number, y: number, w: number, h: number) => Bodies.rectangle(x, y, w, h, { isStatic: true });
      Composite.remove(world.world, walls);
      walls = [
        wall(width / 2, height + t / 2, width + t * 2, t),
        wall(width / 2, -t / 2, width + t * 2, t),
        wall(-t / 2, height / 2, t, height + t * 2),
        wall(width + t / 2, height / 2, t, height + t * 2),
      ];
      Composite.add(world.world, walls);
      for (const body of bodies.current) {
        Body.setPosition(body, { x: Math.min(body.position.x, width - 40), y: Math.min(body.position.y, height - 40) });
      }
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      Engine.clear(world);
      engine.current = null;
      drag.current = null;
    };
  }, [items]);

  useEffect(() => {
    const world = engine.current;
    if (!world) return;
    const { g, bounce, air } = VARIANTS[variant];
    world.gravity.y = g;
    for (const body of bodies.current) {
      body.restitution = bounce;
      body.frictionAir = air;
      if (reduced) continue;
      if (variant === "zero") Body.setVelocity(body, { x: (Math.random() - 0.5) * 7, y: (Math.random() - 0.5) * 7 });
      if (variant === "bouncy") Body.setVelocity(body, { x: (Math.random() - 0.5) * 14, y: -8 - Math.random() * 8 });
    }
  }, [variant, items, reduced]);

  useAnimationFrame((_, delta) => {
    const world = engine.current;
    if (!world) return;
    clock.current += Math.min(delta, 50);
    while (clock.current >= 16.6) {
      Engine.update(world, 16.6);
      clock.current -= 16.6;
    }
    bodies.current.forEach((body, i) => {
      const node = nodes.current[i];
      if (!node) return;
      const speed = Math.hypot(body.velocity.x, body.velocity.y);
      if (speed > 35) Body.setVelocity(body, { x: (body.velocity.x * 35) / speed, y: (body.velocity.y * 35) / speed });
      const half = node.offsetWidth / 2;
      node.style.transform = `translate(${body.position.x - half}px, ${body.position.y - half}px) rotate(${body.angle}rad)`;
    });
  });

  const point = (e: PointerEvent) => {
    const r = stage.current!.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(r.width, e.clientX - r.left)),
      y: Math.max(0, Math.min(r.height, e.clientY - r.top)),
    };
  };

  const release = (e: PointerEvent, href?: string) => {
    const held = drag.current;
    if (!held || !engine.current) return;
    Composite.remove(engine.current.world, held.joint);
    drag.current = null;
    const tapped = e.type === "pointerup" && Math.hypot(e.clientX - held.x, e.clientY - held.y) < 6;
    if (tapped && href) window.open(href, "_blank", "noopener");
  };

  return (
    <div ref={stage} className={`relative h-full min-h-96 w-full touch-none select-none overflow-hidden ${className}`}>
      {items.map((item, i) => (
        <div
          key={item.id}
          ref={(node) => {
            nodes.current[i] = node;
          }}
          role={item.href ? "link" : undefined}
          tabIndex={item.href ? 0 : undefined}
          aria-label={item.label}
          onKeyDown={(e) => e.key === "Enter" && item.href && window.open(item.href, "_blank", "noopener")}
          onPointerDown={(e) => {
            const body = bodies.current[i];
            if (!engine.current || !body) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            const at = point(e);
            const joint = Constraint.create({
              pointA: at,
              bodyB: body,
              pointB: { x: at.x - body.position.x, y: at.y - body.position.y },
              stiffness: 0.12,
              damping: 0.1,
              length: 0,
            });
            drag.current = { joint, x: e.clientX, y: e.clientY };
            Composite.add(engine.current.world, joint);
          }}
          onPointerMove={(e) => {
            if (drag.current) drag.current.joint.pointA = point(e);
          }}
          onPointerUp={(e) => release(e, item.href)}
          onPointerCancel={(e) => release(e)}
          className="absolute left-0 top-0 cursor-grab rounded-full outline-offset-2 active:cursor-grabbing"
        >
          <motion.img
            alt=""
            draggable={false}
            initial={reduced ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 1.12 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className={`size-full ${tone === "mono" ? "grayscale" : ""}`}
          />
        </div>
      ))}
    </div>
  );
}

export default GravityPlay;
