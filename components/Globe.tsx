"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive wireframe globe: dotted sphere + animated "packet" arcs between nodes.
 * Drag / move the mouse to rotate. Pure canvas, no 3D library.
 */
export default function Globe({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = 520;
    const pts: [number, number, number][] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    // nodes = "targets"
    const nodes = Array.from({ length: 14 }, () => pts[(Math.random() * N) | 0]);
    type Arc = { a: number; b: number; t: number; speed: number };
    const arcs: Arc[] = Array.from({ length: 7 }, () => newArc());
    function newArc(): Arc {
      const a = (Math.random() * nodes.length) | 0;
      let b = (Math.random() * nodes.length) | 0;
      if (b === a) b = (b + 1) % nodes.length;
      return { a, b, t: Math.random(), speed: 0.004 + Math.random() * 0.006 };
    }

    let w = 0, h = 0, R = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(w, h) * 0.42;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rotY = 0, rotX = -0.35, targetX = -0.35, extraY = 0, targetExtra = 0;
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetExtra = nx * 1.2;
      targetX = -0.35 + ny * 0.6;
    };
    window.addEventListener("pointermove", onMove);

    const project = (p: [number, number, number]) => {
      const ry = rotY + extraY;
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rotX), sx = Math.sin(rotX);
      const x1 = p[0] * cy - p[2] * sy;
      const z1 = p[0] * sy + p[2] * cy;
      const y2 = p[1] * cx - z1 * sx;
      const z2 = p[1] * sx + z1 * cx;
      return { x: w / 2 + x1 * R, y: h / 2 + y2 * R, z: z2 };
    };

    // slerp-ish point along great arc lifted outward
    const along = (a: [number, number, number], b: [number, number, number], t: number): [number, number, number] => {
      const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t;
      const len = Math.hypot(x, y, z) || 1;
      const lift = 1 + Math.sin(Math.PI * t) * 0.35;
      return [(x / len) * lift, (y / len) * lift, (z / len) * lift];
    };

    let raf = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!reduce) rotY += 0.0025;
      extraY += (targetExtra - extraY) * 0.05;
      rotX += (targetX - rotX) * 0.05;
      ctx.clearRect(0, 0, w, h);

      // atmosphere
      const g = ctx.createRadialGradient(w / 2, h / 2, R * 0.6, w / 2, h / 2, R * 1.35);
      g.addColorStop(0, "rgba(0,255,156,0.08)");
      g.addColorStop(1, "rgba(0,255,156,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, R * 1.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(34,211,238,0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, R, 0, Math.PI * 2);
      ctx.stroke();

      for (const p of pts) {
        const s = project(p);
        const a = (s.z + 1) / 2; // 0 back → 1 front
        ctx.fillStyle = `rgba(0,255,156,${0.08 + a * 0.55})`;
        const size = 0.6 + a * 1.3;
        ctx.fillRect(s.x - size / 2, s.y - size / 2, size, size);
      }

      for (const arc of arcs) {
        arc.t += reduce ? 0 : arc.speed;
        if (arc.t > 1.25) Object.assign(arc, newArc(), { t: 0 });
        const A = nodes[arc.a], B = nodes[arc.b];
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= 40; i++) {
          const s = project(along(A, B, i / 40));
          if (!started) { ctx.moveTo(s.x, s.y); started = true; } else ctx.lineTo(s.x, s.y);
        }
        ctx.strokeStyle = "rgba(168,85,247,0.25)";
        ctx.stroke();
        const tt = Math.min(arc.t, 1);
        const head = project(along(A, B, tt));
        ctx.beginPath();
        ctx.arc(head.x, head.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = "#22d3ee";
        ctx.shadowColor = "#22d3ee";
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      for (const n of nodes) {
        const s = project(n);
        if (s.z < -0.1) continue;
        const pulse = (performance.now() / 1000) % 2;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#ff4d6d";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(s.x, s.y, 3 + pulse * 7, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,77,109,${0.6 - pulse * 0.3})`;
        ctx.stroke();
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
