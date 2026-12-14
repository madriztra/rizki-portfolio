"use client";

import { profile } from "@/data/site";
import { Counter, Reveal, SectionHeading } from "./ui";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          tag="about"
          title={
            <>
              Thinking like an <span className="text-gradient">attacker</span>,
              <br className="hidden sm:block" /> building like an engineer.
            </>
          }
        />
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16">
          <div className="space-y-5 text-base md:text-lg text-white/80 leading-relaxed">
            {profile.about.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 self-start">
            {profile.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="glass glow-border spot rounded-2xl p-5 sm:p-6 h-full">
                  <p className="text-3xl sm:text-4xl font-bold text-gradient">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-muted">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
