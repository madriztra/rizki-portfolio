import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Not Found | Rizki",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="relative min-h-[100svh] flex items-center justify-center px-6 overflow-hidden">
      <div aria-hidden className="absolute inset-0 grid-bg" />
      <div aria-hidden className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-neon/10 blur-[120px]" />
      <div className="relative w-full max-w-xl">
        <p className="text-[28vw] sm:text-[11rem] font-bold leading-none tracking-tighter text-gradient glitch select-none">
          404
        </p>
        <div className="glass rounded-2xl overflow-hidden mt-4">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-black/30">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-muted">rizki@kali: ~</span>
          </div>
          <div className="relative p-5 font-mono text-xs sm:text-sm leading-7">
            <div className="scanline" />
            <p>
              <span className="text-neon">└─$ </span>curl -I this-page
            </p>
            <p className="text-[#ff4d6d]">HTTP/2 404 — resource not found</p>
            <p className="text-muted"># nothing to exploit here, the page does not exist.</p>
            <p>
              <span className="text-neon">└─$ </span>cd ~ <span className="caret" />
            </p>
          </div>
        </div>
        <a
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-neon px-6 py-3 font-semibold text-black hover:bg-white transition"
        >
          ← Back to home
        </a>
      </div>
    </main>
  );
}
