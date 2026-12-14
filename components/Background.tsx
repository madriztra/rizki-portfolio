"use client";

import { useEffect, useRef } from "react";

/** Subtle falling-code canvas + cursor spotlight, fixed behind the whole page. */
export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const chars = "01アイウエオカキクケコサシスセソ<>/{}[]$#&*ABCDEF0123456789";
    const size = 16;
    let cols = 0;
    let drops: number[] = [];
    let raf = 0;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(window.innerWidth / size);
      drops = Array.from({ length: cols }, () => Math.random() * -60);
    };

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 55) return;
      last = t;
      ctx.fillStyle = "rgba(5,7,13,0.12)";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.font = `${size - 2}px monospace`;
      for (let i = 0; i < cols; i++) {
        if (i % 2) continue; // sparse columns keep it subtle
        const ch = chars[(Math.random() * chars.length) | 0];
        const y = drops[i] * size;
        ctx.fillStyle = Math.random() > 0.97 ? "rgba(255,255,255,0.5)" : "rgba(0,255,156,0.22)";
        ctx.fillText(ch, i * size, y);
        if (y > window.innerHeight && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) raf = requestAnimationFrame(draw);

    const onMove = (e: PointerEvent) => {
      if (spotRef.current) {
        spotRef.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(0,255,156,0.07), transparent 40%)`;
      }
    };
    window.addEventListener("pointermove", onMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div aria-hidden className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 opacity-40" />
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-neon/10 blur-[120px]" />
      <div className="absolute top-1/3 -right-40 w-[520px] h-[520px] rounded-full bg-violet/10 blur-[120px]" />
      <div ref={spotRef} className="absolute inset-0" />
    </div>
  );
}
