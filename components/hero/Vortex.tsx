"use client";

import { useEffect, useRef } from "react";

/*
 * Glowing vortex ring adapted from the MotionSites "Verra Events" hero:
 * fins of light run from the inner rim, curl along it, then stream out to
 * the outer rim, coloured deep magenta through red to ember orange. The
 * ring's centre sits above the frame, so only its lower arc shows.
 *
 * Units are in u, where the design frame is 1052u × 754u (phones: 600u wide).
 */

const RI = 435;
const RO = 652;

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

type Quality = { strands: number; samples: number; bloom: boolean };
const HIGH: Quality = { strands: 196, samples: 41, bloom: true };
const LOW: Quality = { strands: 120, samples: 25, bloom: false };

export default function Vortex({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const bloom = document.createElement("canvas");
    const bctx = bloom.getContext("2d");
    if (!ctx || !bctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canFilter = "filter" in ctx;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let u = 1;
    let mobile = false;
    let q: Quality = HIGH;
    let raf = 0;
    let visible = true;
    let running = false;
    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };

    // reusable point buffers
    let lx = new Float32Array(0), ly = new Float32Array(0);
    let rx = new Float32Array(0), ry = new Float32Array(0);
    let px = new Float32Array(0), py = new Float32Array(0);

    const allocate = () => {
      const n = q.samples;
      lx = new Float32Array(n); ly = new Float32Array(n);
      rx = new Float32Array(n); ry = new Float32Array(n);
      px = new Float32Array(n); py = new Float32Array(n);
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      mobile = window.innerWidth < 768;
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      u = mobile ? W / 600 : Math.min(W / 1052, H / 754);
      bloom.width = Math.max(1, Math.round(W * 0.32));
      bloom.height = Math.max(1, Math.round(H * 0.32));
      if (mobile && q === HIGH) q = LOW;
      allocate();
      if (!running) draw(performance.now() / 1000);
    };

    const draw = (t: number) => {
      const spin = reduced ? 0.6 : 0.06 * t;
      const k = 0.42 * (1 + 0.12 * Math.sin(0.55 * t));
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      const cx = W / 2 + 34 * u + pointer.x * 14 * u;
      // raised from the original's −212u so the taller copy block below
      // never sits on the fins
      const cy = (mobile ? -150 : -350) * u + pointer.y * 10 * u;
      const vs = 1.03 * (1 + pointer.y * 0.035);
      const ri = RI * u;
      const ro = RO * u;
      const N = q.strands;
      const S = q.samples;
      // fewer strands need wider fins to keep the surface closed
      const widen = Math.pow(196 / N, 0.85);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);

      const radial = (r0: number, r1: number, stops: [number, string][]) => {
        const g = ctx.createRadialGradient(cx, cy, r0, cx, cy, r1);
        stops.forEach(([o, c]) => g.addColorStop(o, c));
        return g;
      };

      // deep-red ambient fill in the annulus
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, vs);
      ctx.translate(-cx, -cy);
      ctx.beginPath();
      ctx.arc(cx, cy, ro, 0, Math.PI * 2);
      ctx.arc(cx, cy, ri, 0, Math.PI * 2, true);
      ctx.fillStyle = radial(ri, ro, [
        [0, "rgba(170,14,50,.35)"],
        [0.5, "rgba(120,8,14,.45)"],
        [1, "rgba(170,40,6,.4)"],
      ]);
      ctx.fill("evenodd");
      ctx.restore();

      const body = radial(ri, ro, [
        [0, "#b01e50"], [0.12, "#9c1236"], [0.4, "#860c18"],
        [0.7, "#9c1a0a"], [0.9, "#c63c0e"], [1, "#e85a18"],
      ]);
      const edge = radial(ri, ro, [
        [0, "rgba(255,130,185,.85)"], [0.08, "rgba(255,84,138,.95)"], [0.28, "rgba(255,56,80,.95)"],
        [0.55, "rgba(255,58,44,.95)"], [0.8, "rgb(255,92,36)"], [0.94, "rgb(255,122,44)"], [1, "rgb(255,150,70)"],
      ]);

      if (q.bloom) {
        bctx.setTransform(0.32, 0, 0, 0.32, 0, 0);
        bctx.globalCompositeOperation = "source-over";
        bctx.clearRect(0, 0, W, H);
        bctx.globalCompositeOperation = "lighter";
        bctx.globalAlpha = 0.7;
        bctx.lineWidth = 5.3 * u;
        bctx.strokeStyle = edge;
      }

      // draw in angular order from the top of the ring (off-screen), so
      // the overlapping fins never show a seam
      const step = (Math.PI * 2) / N;
      const startAngle = -Math.PI / 2 - spin;
      const start = Math.ceil((((startAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) / step);

      for (let n = 0; n < N; n++) {
        const i = (start + n) % N;
        const ui = i * step + spin;
        let maxY = -Infinity;
        let minX = Infinity;
        let maxX = -Infinity;

        for (let j = 0; j < S; j++) {
          const qq = j / (S - 1);
          const theta =
            ui + k * Math.pow(1 - qq, 4.2) + 0.05 * k * qq * qq + 0.02 * Math.sin(Math.PI * qq) * Math.sin(3 * ui + 0.4 * t);
          const r = ri + (ro - ri) * qq;
          px[j] = cx + r * Math.cos(theta);
          py[j] = cy + r * Math.sin(theta) * vs;
          if (py[j] > maxY) maxY = py[j];
          if (px[j] < minX) minX = px[j];
          if (px[j] > maxX) maxX = px[j];
        }
        // skip fins that are entirely above or beside the frame
        if (maxY < -8 * u || maxX < -20 || minX > W + 20) continue;

        for (let j = 0; j < S; j++) {
          const a = Math.max(0, j - 1);
          const b = Math.min(S - 1, j + 1);
          let tx = px[b] - px[a];
          let ty = py[b] - py[a];
          const len = Math.hypot(tx, ty) || 1;
          tx /= len;
          ty /= len;
          const qq = j / (S - 1);
          const hw = (0.15 + 3.3 * smoothstep(0, 0.28, qq) * (1 - 0.25 * qq)) * u * widen;
          lx[j] = px[j] - ty * hw;
          ly[j] = py[j] + tx * hw;
          rx[j] = px[j] + ty * hw;
          ry[j] = py[j] - tx * hw;
        }

        // opaque body
        ctx.globalCompositeOperation = "source-over";
        ctx.beginPath();
        ctx.moveTo(lx[0], ly[0]);
        for (let j = 1; j < S; j++) ctx.lineTo(lx[j], ly[j]);
        for (let j = S - 1; j >= 0; j--) ctx.lineTo(rx[j], ry[j]);
        ctx.closePath();
        ctx.fillStyle = body;
        ctx.fill();

        // glowing leading edge; the next body covers part of it
        ctx.globalCompositeOperation = "lighter";
        ctx.beginPath();
        ctx.moveTo(lx[0], ly[0]);
        for (let j = 1; j < S; j++) ctx.lineTo(lx[j], ly[j]);
        ctx.lineWidth = 1.45 * u;
        ctx.strokeStyle = edge;
        ctx.stroke();

        if (q.bloom) {
          bctx.beginPath();
          bctx.moveTo(lx[0], ly[0]);
          for (let j = 1; j < S; j++) bctx.lineTo(lx[j], ly[j]);
          bctx.stroke();
        }
      }

      ctx.globalCompositeOperation = "lighter";
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, vs);
      ctx.translate(-cx, -cy);
      // orange halo beyond the outer rim
      ctx.beginPath();
      ctx.arc(cx, cy, ro + 70 * u, 0, Math.PI * 2);
      ctx.arc(cx, cy, ro - 16 * u, 0, Math.PI * 2, true);
      ctx.fillStyle = radial(ro - 16 * u, ro + 70 * u, [
        [0, "rgba(255,110,40,0)"],
        [0.22, "rgba(255,110,40,.42)"],
        [1, "rgba(255,110,40,0)"],
      ]);
      ctx.fill("evenodd");
      // faint pink inner halo
      ctx.beginPath();
      ctx.arc(cx, cy, ri, 0, Math.PI * 2);
      ctx.fillStyle = radial(ri - 90 * u, ri, [
        [0, "rgba(255,90,150,0)"],
        [1, "rgba(255,90,150,.09)"],
      ]);
      ctx.fill();
      // thin orange outer-rim line
      ctx.beginPath();
      ctx.arc(cx, cy, ro, 0, Math.PI * 2);
      ctx.lineWidth = 1.6 * u;
      ctx.strokeStyle = "rgba(255,130,60,.8)";
      ctx.stroke();
      ctx.restore();

      if (q.bloom) {
        bctx.save();
        bctx.translate(cx, cy);
        bctx.scale(1, vs);
        bctx.translate(-cx, -cy);
        bctx.globalAlpha = 1;
        bctx.lineWidth = 9 * u;
        bctx.strokeStyle = "rgba(255,120,40,.9)";
        bctx.beginPath();
        bctx.arc(cx, cy, ro, 0, Math.PI * 2);
        bctx.stroke();
        bctx.lineWidth = 5 * u;
        bctx.strokeStyle = "rgba(255,90,150,.7)";
        bctx.beginPath();
        bctx.arc(cx, cy, ri, 0, Math.PI * 2);
        bctx.stroke();
        bctx.restore();

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        if (canFilter) ctx.filter = `blur(${8 * u}px)`;
        ctx.drawImage(bloom, 0, 0, W, H);
        ctx.restore();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    // Adaptive quality: if frames run slow, switch to the lighter ring.
    let last = performance.now();
    let slow = 0;
    const loop = (now: number) => {
      const dt = now - last;
      last = now;
      if (q === HIGH) {
        slow = dt > 26 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 45) {
          q = LOW;
          allocate();
        }
      }
      draw(now / 1000);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    const ro = new ResizeObserver(resize);

    resize();
    io.observe(canvas);
    ro.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
