"use client";

import { motion } from "framer-motion";
import { Bug, Radar, ScanLine, Search, ShieldCheck, SquareTerminal } from "lucide-react";
import { security } from "@/data/site";
import { Reveal, SectionHeading } from "./ui";
import ThreatFeed from "./ThreatFeed";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  radar: Radar,
  scan: ScanLine,
  search: Search,
  bug: Bug,
  shield: ShieldCheck,
  terminal: SquareTerminal,
};

const sevColor: Record<string, string> = {
  Critical: "#ff4d6d",
  High: "#ff9f43",
  Medium: "#febc2e",
};

export default function Security() {
  return (
    <section id="security" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          tag="cyber-security"
          title={
            <>
              Offensive security, <span className="text-gradient">done responsibly</span>.
            </>
          }
          desc="Penetration testing and vulnerability research across school, university and government web infrastructure, with every finding disclosed responsibly and backed by a fix."
        />

        {/* services */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {security.services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="glass glow-border spot rounded-2xl p-6 h-full group"
                >
                  <div className="w-12 h-12 rounded-xl bg-neon/10 border border-neon/20 grid place-items-center mb-5 group-hover:bg-neon/20 transition">
                    <Icon className="w-6 h-6 text-neon" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        {/* findings + methodology */}
        <div className="mt-16 grid lg:grid-cols-2 gap-6">
          <Reveal>
            <div className="glass spot rounded-2xl p-6 md:p-8 h-full">
              <p className="font-mono text-xs text-muted mb-1">$ cat findings.log</p>
              <h3 className="text-xl font-semibold mb-6">Vulnerability classes I&apos;ve reported</h3>
              <div className="space-y-5">
                {security.findings.map((f, i) => (
                  <div key={f.code}>
                    <div className="flex items-center justify-between gap-3 mb-2 text-sm">
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-xs px-2 py-0.5 rounded border border-line text-cyan shrink-0">{f.code}</span>
                        <span className="truncate">{f.name}</span>
                      </span>
                      <span className="font-mono text-xs shrink-0" style={{ color: sevColor[f.severity] }}>
                        {f.severity}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${f.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.15 * i, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${sevColor[f.severity]}, #a855f7)` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-xs text-muted">
                Bar length shows severity impact. All findings were disclosed to BSSN (Badan Siber dan Sandi Negara).
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass spot rounded-2xl p-6 md:p-8 h-full">
              <p className="font-mono text-xs text-muted mb-1">$ ./methodology.sh</p>
              <h3 className="text-xl font-semibold mb-6">How I run an engagement</h3>
              <ol className="relative border-l border-line ml-3 space-y-6">
                {security.methodology.map((m, i) => (
                  <motion.li
                    key={m.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.12 * i }}
                    className="pl-6 relative"
                  >
                    <span className="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-bg border border-neon text-[10px] font-mono text-neon grid place-items-center">
                      {m.step}
                    </span>
                    <p className="font-semibold">{m.title}</p>
                    <p className="text-sm text-muted font-mono">{m.desc}</p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6">
          <ThreatFeed />
        </Reveal>
      </div>

      {/* tools marquee */}
      <div className="mt-16 relative overflow-hidden py-4 border-y border-line bg-black/20 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee flex w-max gap-3">
          {[...security.tools, ...security.tools].map((t, i) => (
            <span key={i} className="font-mono text-sm px-4 py-2 rounded-lg border border-line text-white/80 whitespace-nowrap">
              <span className="text-neon">#</span> {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
