"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const TEMPLATES: [string, string, string][] = [
  ["INFO", "subfinder", "enumerated {n} subdomains for target.go.id"],
  ["INFO", "httpx", "{n} live hosts · tech: nginx, php, laravel"],
  ["LOW", "nuclei", "exposed .git directory · /assets/.git/HEAD"],
  ["MED", "nuclei", "missing security headers (CSP, HSTS) on portal"],
  ["HIGH", "ffuf", "backup file found · /db_backup.sql.bak"],
  ["CRIT", "sqlmap", "boolean-based blind SQLi · param id (MySQL)"],
  ["HIGH", "burp", "LFI via ?page=../../../../etc/passwd"],
  ["CRIT", "manual", "unrestricted file upload → RCE (PoC only)"],
  ["INFO", "nmap", "{n} open ports · 22/ssh 80/http 443/https"],
  ["MED", "nikto", "outdated server banner discloses version"],
  ["OK", "report", "finding #{n} disclosed · status: patched ✓"],
];

const color: Record<string, string> = {
  INFO: "text-cyan",
  LOW: "text-white/60",
  MED: "text-[#febc2e]",
  HIGH: "text-[#ff9f43]",
  CRIT: "text-[#ff4d6d]",
  OK: "text-neon",
};

type Line = { id: number; time: string; lvl: string; tool: string; msg: string };

export default function ThreatFeed() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [lines, setLines] = useState<Line[]>([]);
  const [count, setCount] = useState({ scanned: 1284, vulns: 37 });
  const id = useRef(0);

  useEffect(() => {
    if (!inView) return;
    const push = () => {
      const t = TEMPLATES[(Math.random() * TEMPLATES.length) | 0];
      const now = new Date();
      const line: Line = {
        id: id.current++,
        time: now.toTimeString().slice(0, 8),
        lvl: t[0],
        tool: t[1],
        msg: t[2].replace("{n}", String(2 + ((Math.random() * 60) | 0))),
      };
      setLines((l) => [line, ...l].slice(0, 8));
      setCount((c) => ({ scanned: c.scanned + 1 + ((Math.random() * 9) | 0), vulns: c.vulns + (/CRIT|HIGH/.test(t[0]) ? 1 : 0) }));
    };
    push();
    const iv = setInterval(push, 1100);
    return () => clearInterval(iv);
  }, [inView]);

  return (
    <div ref={ref} className="glass spot rounded-2xl overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-line bg-black/30">
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4d6d] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff4d6d]" />
          </span>
          <span className="text-white">recon-pipeline</span>
          <span className="text-muted">· demo simulation</span>
        </div>
        <div className="flex gap-4 font-mono text-xs">
          <span className="text-muted">
            hosts <span className="text-cyan tabular-nums">{count.scanned}</span>
          </span>
          <span className="text-muted">
            findings <span className="text-[#ff4d6d] tabular-nums">{count.vulns}</span>
          </span>
        </div>
      </div>
      <div className="relative p-4 sm:p-5 font-mono text-[11px] sm:text-xs h-[260px] overflow-hidden">
        <div className="scanline" />
        <AnimatePresence initial={false}>
          {lines.map((l) => (
            <motion.div
              key={l.id}
              layout
              initial={{ opacity: 0, x: -20, backgroundColor: "rgba(0,255,156,0.12)" }}
              animate={{ opacity: 1, x: 0, backgroundColor: "rgba(0,255,156,0)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex gap-2 sm:gap-3 py-1 px-1 rounded whitespace-nowrap"
            >
              <span className="text-muted hidden sm:inline">{l.time}</span>
              <span className={`w-10 shrink-0 ${color[l.lvl]}`}>[{l.lvl}]</span>
              <span className="text-violet w-16 shrink-0">{l.tool}</span>
              <span className="text-white/80 truncate">{l.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#0a0f1e] to-transparent" />
      </div>
    </div>
  );
}
