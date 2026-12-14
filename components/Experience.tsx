"use client";

import { motion, useScroll } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useRef } from "react";
import { education, experience, stack } from "@/data/site";
import { Reveal, SectionHeading } from "./ui";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          tag="experience"
          title={
            <>
              Where I&apos;ve <span className="text-gradient">worked</span>
            </>
          }
        />

        <div ref={ref} className="relative pl-8 md:pl-12">
          <div className="absolute left-2 md:left-4 top-0 bottom-0 w-px bg-line" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-2 md:left-4 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-neon via-cyan to-violet"
          />
          <div className="space-y-10">
            {experience.map((e, i) => (
              <Reveal key={e.role} delay={i * 0.1}>
                <div className="relative">
                  <span className="absolute -left-[30px] md:-left-[38px] top-2 w-3.5 h-3.5 rounded-full bg-neon shadow-[0_0_16px_#00ff9c]" />
                  <div className="glass spot rounded-2xl p-6 md:p-8">
                    <p className="font-mono text-xs text-neon">{e.period}</p>
                    <h3 className="text-xl md:text-2xl font-bold mt-1">{e.role}</h3>
                    <p className="text-muted">{e.org}</p>
                    <ul className="mt-4 space-y-2">
                      {e.points.map((p) => (
                        <li key={p} className="text-sm md:text-base text-white/75 flex gap-2">
                          <span className="text-neon font-mono shrink-0">▹</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {e.tags.map((t) => (
                        <span key={t} className="text-xs font-mono px-2 py-1 rounded border border-line text-white/70">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20 grid lg:grid-cols-[1fr_1.4fr] gap-6">
          <Reveal>
            <div className="glass spot rounded-2xl p-6 md:p-8 h-full">
              <h3 className="flex items-center gap-2 text-xl font-semibold mb-6">
                <GraduationCap className="w-5 h-5 text-neon" /> Education
              </h3>
              <div className="space-y-5">
                {education.map((ed) => (
                  <div key={ed.title} className="border-l-2 border-neon/40 pl-4">
                    <p className="font-mono text-xs text-muted">{ed.period}</p>
                    <p className="font-semibold">{ed.title}</p>
                    <p className="text-sm text-muted">{ed.org}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass spot rounded-2xl p-6 md:p-8 h-full">
              <h3 className="text-xl font-semibold mb-6">Development stack</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                {stack.map((g) => (
                  <div key={g.group}>
                    <p className="font-mono text-xs text-cyan mb-2">{g.group}</p>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map((it) => (
                        <motion.span
                          key={it}
                          whileHover={{ y: -3, borderColor: "#00ff9c80" }}
                          className="text-sm px-2.5 py-1 rounded-md border border-line bg-white/[0.02]"
                        >
                          {it}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
