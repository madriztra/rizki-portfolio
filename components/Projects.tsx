"use client";

import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Lock, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/site";
import { SectionHeading } from "./ui";

function useDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setD(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return d;
}

function StackCard({
  project,
  index,
  total,
  progress,
  onOpen,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const target = 1 - (total - index - 1) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, target]);
  const dim = useTransform(progress, [index / total, 1], [0, (total - index - 1) * 0.18]);

  return (
    <div ref={ref} className="md:h-[100vh] md:sticky md:top-0 flex items-center justify-center py-4 md:py-0">
      <motion.div
        style={desktop ? { scale, top: `calc(-4vh + ${index * 28}px)` } : undefined}
        className="relative w-full origin-top"
      >
        <button
          type="button"
          onClick={onOpen}
          className="group relative text-left w-full rounded-3xl overflow-hidden border border-line bg-panel grid md:grid-cols-[1.35fr_1fr] md:h-[72vh] md:max-h-[640px] spot"
          style={{ boxShadow: `0 30px 120px -40px ${project.accent}66` }}
        >
          {/* image side */}
          <div className="relative overflow-hidden bg-black aspect-[16/10] md:aspect-auto">
            <div className="absolute top-0 inset-x-0 z-10 flex items-center gap-1.5 px-4 py-2.5 bg-black/60 backdrop-blur border-b border-white/5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[10px] text-muted truncate">https://{project.slug}.app</span>
            </div>
            <motion.div style={{ scale: imgScale }} className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.images[0].src}
                alt={`${project.title} screenshot`}
                loading="lazy"
                className="w-full h-full object-cover object-top pt-8 transition-transform duration-[1.2s] group-hover:scale-[1.04]"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-panel/80 pointer-events-none" />
          </div>

          {/* info side */}
          <div className="relative p-6 md:p-10 flex flex-col">
            <span
              aria-hidden
              className="absolute -top-4 right-4 text-[7rem] md:text-[10rem] font-bold leading-none text-transparent select-none"
              style={{ WebkitTextStroke: `1px ${project.accent}55` }}
            >
              0{index + 1}
            </span>
            <span
              className="self-start text-xs font-mono px-2.5 py-1 rounded-md border"
              style={{ borderColor: project.accent + "66", color: project.accent, background: project.accent + "14" }}
            >
              {project.category}
            </span>
            <h3 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight">{project.title}</h3>
            <p className="text-neon mt-2">{project.tagline}</p>
            <p className="text-muted text-sm md:text-base mt-4 leading-relaxed line-clamp-4">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="text-xs font-mono px-2 py-1 rounded border border-line text-white/70">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-auto pt-6 flex items-center justify-between gap-4">
              <div className="flex -space-x-3">
                {project.images.slice(0, 4).map((im) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={im.src} src={im.src} alt="" className="w-14 h-9 md:w-16 md:h-10 rounded-md object-cover object-top border-2 border-panel" />
                ))}
              </div>
              <span className="inline-flex items-center gap-2 font-mono text-sm text-neon group-hover:gap-3 transition-all">
                case study <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
          {desktop && <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-black pointer-events-none" />}
        </button>
      </motion.div>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const n = project.images.length;
  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIdx((i) => (i + d + n) % n);
    },
    [n],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [go, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        data-lenis-prevent
        aria-modal="true"
        aria-label={project.title}
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: "spring", damping: 26, stiffness: 260 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-panel border border-line"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/60 backdrop-blur grid place-items-center hover:text-neon"
        >
          <X className="w-5 h-5" />
        </button>

        {/* gallery */}
        <div className="relative aspect-[16/10] bg-black overflow-hidden">
          <AnimatePresence initial={false} custom={dir}>
            <motion.img
              key={idx}
              src={project.images[idx].src}
              alt={project.images[idx].caption}
              custom={dir}
              initial={{ x: `${dir * 100}%`, opacity: 0.4 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: `${-dir * 100}%`, opacity: 0.4 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              drag={n > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
              className="absolute inset-0 w-full h-full object-cover object-top select-none"
              draggable={false}
            />
          </AnimatePresence>
          {n > 1 && (
            <>
              <button onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur grid place-items-center hover:text-neon">
                <ChevronLeft />
              </button>
              <button onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur grid place-items-center hover:text-neon">
                <ChevronRight />
              </button>
            </>
          )}
          <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between">
            <span className="text-sm font-mono text-white/80">{project.images[idx].caption}</span>
            <div className="flex gap-1.5">
              {project.images.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Image ${i + 1}`}
                  onClick={() => {
                    setDir(i > idx ? 1 : -1);
                    setIdx(i);
                  }}
                  className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-neon" : "w-1.5 bg-white/40"}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* thumbnails */}
        {n > 1 && (
          <div className="flex gap-2 p-3 overflow-x-auto border-b border-line">
            {project.images.map((im, i) => (
              <button
                key={im.src}
                onClick={() => {
                  setDir(i > idx ? 1 : -1);
                  setIdx(i);
                }}
                className={`shrink-0 w-28 aspect-[16/10] rounded-lg overflow-hidden border-2 transition ${i === idx ? "border-neon" : "border-transparent opacity-60 hover:opacity-100"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={im.src} alt="" className="w-full h-full object-cover object-top" />
              </button>
            ))}
          </div>
        )}

        <div className="p-6 md:p-8">
          <p className="font-mono text-xs text-neon">{project.category}</p>
          <h3 className="text-3xl md:text-4xl font-bold mt-1">{project.title}</h3>
          <p className="text-muted mt-1">{project.tagline}</p>
          <p className="mt-5 text-white/80 leading-relaxed">{project.description}</p>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="flex items-center gap-2 font-semibold mb-3">
                <Sparkles className="w-4 h-4 text-cyan" /> Key features
              </h4>
              <ul className="space-y-2">
                {project.features.map((f) => (
                  <li key={f} className="text-sm text-white/75 flex gap-2">
                    <span className="text-cyan font-mono">▹</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-neon/20 bg-neon/[0.03] p-5">
              <h4 className="flex items-center gap-2 font-semibold mb-3">
                <Lock className="w-4 h-4 text-neon" /> Security built in
              </h4>
              <ul className="space-y-2">
                {project.security.map((f) => (
                  <li key={f} className="text-sm text-white/75 flex gap-2">
                    <span className="text-neon font-mono">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="text-xs font-mono px-2.5 py-1 rounded-md border border-line text-white/80">
                {s}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });
  return (
    <section id="projects" className="relative pt-24 md:pt-32 pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          tag="projects"
          title={
            <>
              Selected <span className="text-gradient">work</span>
            </>
          }
          desc="Production apps I designed and built end to end, each with security considered from the first line of code. Open a project to see screenshots and the full case study."
        />
        <div ref={container} className="relative">
          {projects.map((p, i) => (
            <StackCard
              key={p.slug}
              project={p}
              index={i}
              total={projects.length}
              progress={scrollYProgress}
              onOpen={() => setOpen(p)}
            />
          ))}
        </div>
      </div>
      <AnimatePresence>{open && <ProjectModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
