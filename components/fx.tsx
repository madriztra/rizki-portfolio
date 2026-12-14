"use client";

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";
import Lenis from "lenis";
import { useEffect, useRef, useState } from "react";

/* ---------------------------------------------------------------- smooth scroll */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -72 }, lerp: 0.1 });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => lenis.destroy();
  }, []);
  return null;
}

/* ---------------------------------------------------------------- text scramble */
const GLYPHS = "!<>-_\\/[]{}=+*^?#$%&01ABCDEFX";

export function Scramble({
  text,
  className,
  delay = 0,
  speed = 1,
}: {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [out, setOut] = useState(text);
  const run = useRef<() => void>(() => {});

  useEffect(() => {
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    run.current = () => {
      cancelAnimationFrame(raf);
      const start = performance.now();
      const dur = (500 + text.length * 35) / speed;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const revealed = Math.floor(p * text.length);
        let s = "";
        for (let i = 0; i < text.length; i++) {
          const c = text[i];
          if (i < revealed || c === " ") s += c;
          else s += GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        setOut(s);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (inView) timer = setTimeout(() => run.current(), delay * 1000);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [inView, text, delay, speed]);

  return (
    <span ref={ref} className={className} onMouseEnter={() => run.current()} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}

/* ---------------------------------------------------------------- magnetic wrapper */
export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });
  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className="inline-block"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------------- velocity marquee */
export function VelocityMarquee({ items, baseVelocity = -2 }: { items: string[]; baseVelocity?: number }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const v = useVelocity(scrollY);
  const smooth = useSpring(v, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(smooth, [-2000, 2000], [8, -8]);
  const x = useTransform(baseX, (val) => `${wrap(-50, 0, val)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const row = (
    <>
      {items.map((t, i) => (
        <span key={i} className="flex items-center gap-8 pr-8">
          <span className={i % 2 ? "text-outline" : "text-white"}>{t}</span>
          <span className="text-neon text-[0.6em]">✦</span>
        </span>
      ))}
    </>
  );

  return (
    <div className="relative overflow-hidden py-6 md:py-10 select-none">
      <motion.div
        style={{ x, skewX: skew }}
        className="flex w-max whitespace-nowrap text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter uppercase"
      >
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </motion.div>
    </div>
  );
}

/* ---------------------------------------------------------------- custom cursor + card spotlight */
export function Cursor() {
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 350, damping: 30, mass: 0.5 });
  const ringY = useSpring(dotY, { stiffness: 350, damping: 30, mass: 0.5 });
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setEnabled(fine);
    const move = (e: PointerEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      const t = e.target as HTMLElement;
      setHover(!!t.closest?.("a,button,[role=button],input,textarea,label"));
      const card = t.closest?.(".spot") as HTMLElement | null;
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", d);
    window.addEventListener("pointerup", u);
    if (fine) document.documentElement.classList.add("custom-cursor");
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", d);
      window.removeEventListener("pointerup", u);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [dotX, dotY]);

  if (!enabled) return null;
  return (
    <>
      <motion.div
        aria-hidden
        style={{ x: dotX, y: dotY }}
        className="fixed top-0 left-0 z-[100] pointer-events-none -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-neon"
      />
      <motion.div
        aria-hidden
        style={{ x: ringX, y: ringY }}
        animate={{ width: hover ? 56 : 32, height: hover ? 56 : 32, opacity: down ? 0.5 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="fixed top-0 left-0 z-[100] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full border border-neon/70 mix-blend-difference grid place-items-center"
      >
        <span className={`absolute w-[140%] h-px bg-neon/40 transition-opacity ${hover ? "opacity-100" : "opacity-0"}`} />
        <span className={`absolute h-[140%] w-px bg-neon/40 transition-opacity ${hover ? "opacity-100" : "opacity-0"}`} />
      </motion.div>
    </>
  );
}

/* ---------------------------------------------------------------- boot preloader */
const BOOT = [
  "[ OK ] Loading kernel modules ...",
  "[ OK ] Mounting /dev/portfolio",
  "[ OK ] Starting recon daemon",
  "[ OK ] Establishing encrypted tunnel (AES-256)",
  "[ OK ] Verifying integrity checksums",
  "[ .. ] Access granted. Welcome.",
];

export function Preloader() {
  const [show, setShow] = useState(true);
  const [lines, setLines] = useState(0);
  const [pct, setPct] = useState(0);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("booted")) {
      setInstant(true);
      setShow(false);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const total = 1900;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total);
      setPct(Math.round(p * 100));
      setLines(Math.min(BOOT.length, Math.floor(p * (BOOT.length + 1))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          sessionStorage.setItem("booted", "1");
          document.documentElement.style.overflow = "";
          setShow(false);
        }, 300);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <motion.div
      initial={false}
      animate={show ? { clipPath: "inset(0 0 0% 0)" } : { clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: instant ? 0 : 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[200] bg-bg flex items-center justify-center px-6"
      style={{ pointerEvents: show ? "auto" : "none" }}
      aria-hidden={!show}
    >
      <div className="w-full max-w-lg font-mono text-xs sm:text-sm">
        <p className="text-neon mb-4 text-base sm:text-lg font-bold">root@rizki:~# ./boot --secure</p>
        <div className="space-y-1 min-h-[9rem]">
          {BOOT.slice(0, lines).map((l) => (
            <p key={l} className={l.includes("granted") ? "text-cyan" : "text-white/70"}>
              <span className="text-neon">{l.slice(0, 6)}</span>
              {l.slice(6)}
            </p>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3">
          <div className="flex-1 h-1 bg-white/10 rounded overflow-hidden">
            <div className="h-full bg-gradient-to-r from-neon via-cyan to-violet" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-neon w-10 text-right">{pct}%</span>
        </div>
      </div>
    </motion.div>
  );
}
