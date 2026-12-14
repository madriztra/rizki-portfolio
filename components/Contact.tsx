"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/site";
import { GithubIcon, LinkedinIcon, Reveal, SectionHeading } from "./ui";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // Static hosting friendly: opens the visitor's email app with the message filled in.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const input =
    "w-full rounded-xl bg-black/30 border border-line px-4 py-3 text-sm outline-none transition focus:border-neon/60 focus:ring-4 focus:ring-neon/10 placeholder:text-muted/60";

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          tag="contact"
          title={
            <>
              Need a <span className="text-gradient">security check</span> or a new app?
            </>
          }
          desc="Tell me about your website, API or product idea. I usually reply within a day."
        />
        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-6">
          <Reveal>
            <div className="glass spot rounded-2xl p-6 md:p-8 h-full flex flex-col gap-4">
              {[
                { icon: <Mail className="w-5 h-5" />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                { icon: <LinkedinIcon />, label: "LinkedIn", value: "in/madriztra", href: profile.linkedin },
                { icon: <GithubIcon />, label: "GitHub", value: "madriztra", href: profile.github },
                { icon: <MapPin className="w-5 h-5" />, label: "Location", value: profile.location },
              ].map((c) => {
                const inner = (
                  <>
                    <span className="w-11 h-11 shrink-0 rounded-xl bg-neon/10 border border-neon/20 grid place-items-center text-neon">
                      {c.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted">{c.label}</span>
                      <span className="block font-medium truncate">{c.value}</span>
                    </span>
                  </>
                );
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-4 p-3 -m-1 rounded-xl hover:bg-white/[0.03] transition"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={c.label} className="flex items-center gap-4 p-3 -m-1">
                    {inner}
                  </div>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <form onSubmit={submit} className="glass spot rounded-2xl p-6 md:p-8 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs font-mono text-muted">name</span>
                  <input required className={input + " mt-1"} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </label>
                <label className="block">
                  <span className="text-xs font-mono text-muted">email</span>
                  <input required type="email" className={input + " mt-1"} placeholder="you@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </label>
              </div>
              <label className="block">
                <span className="text-xs font-mono text-muted">message</span>
                <textarea required rows={5} className={input + " mt-1 resize-none"} placeholder="Tell me about your project or the scope you want tested..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </label>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-neon px-6 py-3 font-semibold text-black"
              >
                <Send className="w-4 h-4" /> Send message
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
