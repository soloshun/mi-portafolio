"use client";

import { useEffect, useRef } from "react";

/**
 * A patch of sky that looks empty until you look at it.
 *
 * Faint galaxies sit behind the words. A soft light drifts across by itself and
 * follows the pointer when there is one, and the galaxies under it come up.
 * It pauses off-screen and holds still for prefers-reduced-motion.
 */

type Galaxy = { x: number; y: number; r: number; flat: number; turn: number; warm: boolean; rest: number };

const CREAM = "242, 238, 230";
const TERRACOTTA = "229, 138, 90";
const REACH = 210;

/** Repeatable randomness, so the sky is the same on every visit. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One galaxy, drawn once and stamped many times: a bright core in a soft disc. */
function stamp(rgb: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, `rgba(${rgb}, 1)`);
  g.addColorStop(0.18, `rgba(${rgb}, 0.7)`);
  g.addColorStop(0.45, `rgba(${rgb}, 0.18)`);
  g.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return c;
}

/** `bright` lifts the whole sky, for places with little else to look at. */
export function DeepField({ bright = false }: { bright?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cream = stamp(CREAM);
    const terracotta = stamp(TERRACOTTA);
    const light = { x: 0, y: 0 };
    let pointer: { x: number; y: number } | null = null;
    let sky: Galaxy[] = [];
    let w = 0;
    let h = 0;
    let frame = 0;

    const drift = (ms: number) => ({
      x: w * (0.5 + 0.42 * Math.sin(ms / 9000 + 0.6)),
      y: h * (0.45 + 0.34 * Math.sin(ms / 6100 + 1.2)),
    });

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const g of sky) {
        const d = Math.hypot(g.x - light.x, g.y - light.y) / REACH;
        const alpha = Math.min(0.95, g.rest + Math.exp(-d * d) * 0.85);
        if (alpha < 0.02) continue;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(g.x, g.y);
        ctx.rotate(g.turn);
        ctx.scale(1, g.flat);
        ctx.drawImage(g.warm ? terracotta : cream, -g.r, -g.r, g.r * 2, g.r * 2);
        ctx.restore();
      }
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const random = seeded(1995);
      sky = Array.from({ length: Math.round((w * h) / (bright ? 1000 : 1500)) }, () => {
        const size = random();
        return {
          x: random() * w,
          y: random() * h,
          r: 1.6 + size ** 7 * 13 + random() * 1.6,
          flat: size > 0.6 ? 0.3 + random() * 0.6 : 1,
          turn: random() * Math.PI,
          warm: random() > 0.9,
          rest: bright ? 0.08 + random() ** 3 * 0.6 : random() ** 5 * 0.3,
        };
      });
      Object.assign(light, drift(0));
      draw();
    };

    const loop = (ms: number) => {
      const to = pointer ?? drift(ms);
      const ease = pointer ? 0.12 : 0.03;
      light.x += (to.x - light.x) * ease;
      light.y += (to.y - light.y) * ease;
      draw();
      frame = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      pointer = x >= 0 && y >= 0 && x <= box.width && y <= box.height ? { x, y } : null;
    };

    const sized = new ResizeObserver(resize);
    sized.observe(canvas);
    if (still) return () => sized.disconnect();

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    seen.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [bright]);

  return <canvas ref={ref} className="deep-field" aria-hidden />;
}
