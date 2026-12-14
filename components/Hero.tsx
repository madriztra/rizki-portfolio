"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./ui";
import { Magnetic, Scramble } from "./fx";
import Globe from "./Globe";

function useTypewriter(words: string[], speed = 70, pause = 1600) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          const next = word.slice(0, text.length + 1);
          setText(next);
          if (next === word) setTimeout(() => setDel(true), pause);
        } else {
          const next = word.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDel(false);
            setI((n) => n + 1);
          }
        }
      },
      del ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);
  return text;
}

const terminal = [
  { cmd: "whoami", out: ["rizki — security researcher & full stack dev"] },
  { cmd: "nuclei -l targets.txt -severity critical,high", out: ["[sqli] [critical] /search?q=", "[lfi]  [high]     /page?file=", "[rce]  [critical] /upload/handler"] },
  { cmd: "cat report.md | grep status", out: ["status: reported → BSSN ✓ patched"] },
];

function Terminal() {
  const [lines, setLines] = useState<{ type: "cmd" | "out"; text: string }[]>([]);
  useEffect(() => {
    const seq: { type: "cmd" | "out"; text: string }[] = [];
    terminal.forEach((t) => {
      seq.push({ type: "cmd", text: t.cmd });
      t.out.forEach((o) => seq.push({ type: "out", text: o }));
    });
    let idx = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (idx >= seq.length) {
        timer = setTimeout(() => {
          idx = 0;
          setLines([]);
          tick();
        }, 4000);
        return;
      }
      const cur = seq[idx];
      setLines((l) => [...l, cur]);
      idx++;
      timer = setTimeout(tick, cur.type === "cmd" ? 700 : 350);
    };
    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative glass rounded-2xl overflow-hidden shadow-[0_0_80px_-20px_rgba(0,255,156,0.35)]">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-black/30">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">rizki@kali: ~/engagements</span>
      </div>
      <div className="relative p-5 font-mono text-[12px] sm:text-[13px] leading-6 min-h-[260px]">
        <div className="scanline" />
        {lines.map((l, i) =>
          l.type === "cmd" ? (
            <div key={i} className="break-all">
              <span className="text-neon">┌──(rizki㉿kali)</span>
              <br />
              <span className="text-neon">└─$ </span>
              <span className="text-white">{l.text}</span>
            </div>
          ) : (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              className={
                l.text.includes("critical")
                  ? "text-[#ff5f7e]"
                  : l.text.includes("high")
                    ? "text-[#febc2e]"
                    : "text-cyan"
              }
            >
              {l.text}
            </motion.div>
          ),
        )}
        <span className="caret" />
      </div>
    </div>
  );
}

// intro animations wait for the boot preloader on first visit only
const B = typeof window !== "undefined" && sessionStorage.getItem("booted") ? 0.1 : 2.1;

export default function Hero() {
  const role = useTypewriter(profile.roles);
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 600], [0, -120]);
  const yVis = useTransform(scrollY, [0, 600], [0, 80]);
  const fade = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section id="top" className="relative min-h-[100svh] flex items-center pt-24 pb-16 overflow-hidden">
      <div className="mx-auto max-w-7xl w-full px-5 sm:px-8 grid lg:grid-cols-[1.05fr_1fr] gap-10 items-center">
        <motion.div style={{ y: yText, opacity: fade }} className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: B + 0.0 }}
            className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/5 px-3 py-1.5 text-xs font-mono text-neon mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
            </span>
            Open to new opportunities
          </motion.div>

          <h1 className="font-bold tracking-tighter leading-[0.92]">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: B + 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="block text-lg sm:text-xl font-mono font-normal text-muted tracking-normal mb-3"
            >
              Hi, I&apos;m {profile.name}. Ethical
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: B + 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[15vw] sm:text-8xl xl:text-[8.5rem] text-gradient glitch"
            >
              <Scramble text="HACKER" delay={B + 0.2} />
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: B + 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[11vw] sm:text-7xl xl:text-8xl text-outline"
            >
              <Scramble text="& BUILDER" delay={B + 0.35} />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: B + 0.5 }}
            className="mt-6 font-mono text-base sm:text-lg text-neon h-7"
          >
            &gt; {role}
            <span className="caret" />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: B + 0.6, duration: 0.7 }}
            className="mt-4 text-muted text-base sm:text-lg max-w-xl leading-relaxed"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: B + 0.7, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 rounded-xl bg-neon px-6 py-3.5 font-semibold text-black overflow-hidden shadow-[0_0_40px_-8px_#00ff9c]"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-white transition-transform duration-500" />
                <span className="relative">View projects</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#security"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-white/[0.02] backdrop-blur px-6 py-3.5 font-semibold hover:border-neon/50 hover:text-neon transition"
              >
                <ShieldCheck className="w-4 h-4" /> Security services
              </a>
            </Magnetic>
            <div className="flex items-center gap-2 ml-1">
              <Magnetic strength={0.5}>
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="block p-3.5 rounded-xl border border-line hover:border-neon/50 hover:text-neon transition">
                  <GithubIcon />
                </a>
              </Magnetic>
              <Magnetic strength={0.5}>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="block p-3.5 rounded-xl border border-line hover:border-neon/50 hover:text-neon transition">
                  <LinkedinIcon />
                </a>
              </Magnetic>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: B + 0.9 }}
            className="mt-6 flex items-center gap-2 text-sm text-muted"
          >
            <MapPin className="w-4 h-4 text-neon" /> {profile.location}
          </motion.p>
        </motion.div>

        <motion.div
          style={{ y: yVis }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: B + 0.0, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-square w-full max-w-[600px] mx-auto">
            <Globe className="absolute inset-0 w-full h-full" />
            {/* HUD corners */}
            {["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
              <span key={c} className={`absolute w-6 h-6 border-neon/60 ${c}`} />
            ))}
            <span className="absolute top-2 left-8 font-mono text-[10px] text-neon/70">THREAT-MAP // LIVE</span>
            <span className="absolute bottom-2 right-8 font-mono text-[10px] text-muted">LAT -0.51 · LON 101.44</span>
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative -mt-24 sm:-mt-40 lg:absolute lg:mt-0 lg:-bottom-6 lg:-left-16 w-full lg:w-[420px]"
          >
            <Terminal />
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        style={{ opacity: fade }}
        className="hidden md:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 text-muted hover:text-neon font-mono text-[10px] tracking-[0.3em]"
      >
        SCROLL
        <span className="relative w-px h-10 bg-line overflow-hidden">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-neon"
          />
        </span>
      </motion.a>
    </section>
  );
}
