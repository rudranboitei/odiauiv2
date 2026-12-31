"use client";

import { useCallback, useEffect, useRef, type PointerEvent } from "react";

/** Body circle of the cat drawing, as fractions of its box. */
const CENTER_Y = 0.56;
const RADIUS = 0.43;
/** 120 small steps a second, so motion looks the same on 60 and 120 Hz screens. */
const STEP = 1 / 120;
const GRAVITY = 2200;
const BOUNCE = 0.3;

type Cat = {
  node: HTMLElement;
  size: number;
  r: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  wait: number;
  air: boolean;
};
type Held = { cat: Cat; x: number; y: number; startX: number; startY: number; moved: boolean };
type Options = { width: number; height: number; visible: boolean; onTap: (index: number) => void };

const between = (min: number, max: number) => min + Math.random() * (max - min);
const stillMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function draw(cat: Cat) {
  cat.node.style.transform = `translate3d(${cat.x - cat.size / 2}px, ${cat.y - cat.size * CENTER_Y}px, 0) rotate(${cat.angle}rad)`;
  cat.node.style.opacity = cat.wait > 0 ? "0" : "1";
}

function squash(cat: Cat, impact: number) {
  if (impact < 420 || stillMotion()) return;
  const s = Math.min(0.2, impact / 6000);
  cat.node.firstElementChild?.animate(
    [{ scale: "1 1" }, { scale: `${1 + s} ${1 - s}` }, { scale: `${1 - s / 4} ${1 + s / 3}` }, { scale: "1 1" }],
    { duration: 420, easing: "ease-out" },
  );
}

/** Circles under gravity: floor, two walls and each other. */
function simulate(cats: Cat[], held: Held | null, width: number, height: number) {
  for (const cat of cats) {
    if (cat.wait > 0) {
      cat.wait -= STEP;
      continue;
    }
    if (held?.cat === cat) {
      // Follow the finger, keeping the speed for the throw.
      cat.vx = (held.x - cat.x) * 14;
      cat.vy = (held.y - cat.y) * 14;
    } else {
      cat.vy += GRAVITY * STEP;
    }
    cat.vx *= 0.998;
    cat.x += cat.vx * STEP;
    cat.y += cat.vy * STEP;
  }

  // A few passes keep the pile from sinking into itself.
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < cats.length; i++) {
      const a = cats[i];
      if (a.wait > 0) continue;
      for (let j = i + 1; j < cats.length; j++) {
        const b = cats[j];
        if (b.wait > 0) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const min = a.r + b.r;
        const distance = dx * dx + dy * dy;
        if (distance >= min * min || distance === 0) continue;
        const d = Math.sqrt(distance);
        const nx = dx / d;
        const ny = dy / d;
        const push = (min - d) / 2;
        a.x -= nx * push;
        a.y -= ny * push;
        b.x += nx * push;
        b.y += ny * push;
        const closing = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (closing >= 0) continue;
        const impulse = (-(1 + (closing < -200 ? BOUNCE : 0)) * closing) / 2;
        a.vx -= impulse * nx;
        a.vy -= impulse * ny;
        b.vx += impulse * nx;
        b.vy += impulse * ny;
        if (pass === 0) {
          squash(a, -closing);
          squash(b, -closing);
        }
      }
      if (a.x < a.r || a.x > width - a.r) {
        a.x = a.x < a.r ? a.r : width - a.r;
        a.vx *= -BOUNCE;
      }
      if (a.y > height - a.r) {
        if (pass === 0) squash(a, a.vy);
        a.y = height - a.r;
        a.vy = a.vy > 200 ? -a.vy * BOUNCE : 0;
        a.vx *= 0.93;
      }
    }
  }

  // Lean into the direction of travel, then settle upright.
  for (const cat of cats) {
    cat.spin = (cat.spin + (cat.vx * 0.00012 - cat.angle * 0.2)) * 0.9;
    cat.angle += cat.spin * STEP * 8;
  }
}

export function useCatPhysics({ width, height, visible, onTap }: Options) {
  const nodes = useRef<(HTMLElement | null)[]>([]);
  const cats = useRef<Cat[]>([]);
  const held = useRef<Held>(null);
  const frame = useRef(0);
  const onScreen = useRef(visible);

  const stop = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
  }, []);

  /** Runs the loop until the pile is at rest, then stops using the CPU. */
  const wake = useCallback(() => {
    if (frame.current || !onScreen.current) return;
    let last = performance.now();
    let spare = 0;
    let quiet = 0;
    const loop = (now: number) => {
      const passed = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      spare += passed;
      while (spare >= STEP) {
        simulate(cats.current, held.current, width, height);
        spare -= STEP;
      }
      let moving = held.current !== null;
      for (const cat of cats.current) {
        const speed = Math.abs(cat.vx) + Math.abs(cat.vy);
        if (cat.wait > 0 || speed > 30 || Math.abs(cat.spin) > 0.02) moving = true;
        const air = held.current?.cat === cat || speed > 450;
        if (air !== cat.air) {
          cat.air = air;
          cat.node.toggleAttribute("data-air", air);
        }
        draw(cat);
      }
      quiet = moving ? 0 : quiet + passed;
      frame.current = quiet < 0.6 ? requestAnimationFrame(loop) : 0;
    };
    frame.current = requestAnimationFrame(loop);
  }, [width, height]);

  /** Puts every cat back above the stage, to fall one after another. */
  const reset = useCallback(() => {
    held.current = null;
    cats.current.forEach((cat, i) => {
      // Spread across the width so early cats don't stack in one column.
      cat.x = ((i * 0.618) % 1) * (width - cat.size) + cat.size / 2;
      cat.y = -cat.size;
      cat.vx = between(-90, 90);
      cat.vy = 0;
      cat.angle = between(-0.7, 0.7);
      cat.spin = 0;
      cat.wait = i * 0.12;
      draw(cat);
    });
    if (stillMotion()) {
      for (let i = 0; i < 900; i++) simulate(cats.current, null, width, height);
      cats.current.forEach(draw);
    }
    wake();
  }, [width, height, wake]);

  useEffect(() => {
    if (!width) return;
    cats.current = nodes.current.flatMap((node) => {
      if (!node) return [];
      const size = node.offsetWidth;
      return [{ node, size, r: size * RADIUS, x: 0, y: 0, vx: 0, vy: 0, angle: 0, spin: 0, wait: 0, air: false }];
    });
    reset();
    return stop;
  }, [width, reset, stop]);

  useEffect(() => {
    onScreen.current = visible;
    if (visible) wake();
    else stop();
  }, [visible, wake, stop]);

  const point = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.parentElement!.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(width, event.clientX - box.left)),
      y: Math.min(height, event.clientY - box.top),
    };
  };

  const find = (index: number) => cats.current.find((cat) => cat.node === nodes.current[index]);

  const hop = (index: number) => {
    const cat = find(index);
    if (cat && !stillMotion()) {
      cat.vx = between(-160, 160);
      cat.vy = -750;
      wake();
    }
    onTap(index);
  };

  const handlers = (index: number) => ({
    ref: (node: HTMLElement | null) => {
      nodes.current[index] = node;
    },
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      const cat = find(index);
      if (!cat || held.current) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      const { x, y } = point(event);
      held.current = { cat, x, y, startX: x, startY: y, moved: false };
      wake();
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const hold = held.current;
      if (!hold) return;
      Object.assign(hold, point(event));
      if (Math.hypot(hold.x - hold.startX, hold.y - hold.startY) > 8) hold.moved = true;
    },
    onPointerUp: () => {
      const hold = held.current;
      held.current = null;
      if (hold && !hold.moved) hop(index);
    },
    onPointerCancel: () => {
      held.current = null;
    },
    // Keyboard activation reports no pointer clicks.
    onClick: (event: { detail: number }) => {
      if (event.detail === 0) hop(index);
    },
  });

  return { handlers, reset };
}
