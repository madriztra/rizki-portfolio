import About from "@/components/About";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Security from "@/components/Security";
import { profile } from "@/data/site";
import { Cursor, Preloader, SmoothScroll, VelocityMarquee } from "@/components/fx";

export default function Home() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Cursor />
      <div aria-hidden className="grain" />
      <Background />
      <Navbar />
      <main>
        <Hero />
        <VelocityMarquee items={["Penetration Testing", "Full Stack", "Bug Hunting", "Secure by Design"]} />
        <About />
        <Security />
        <Projects />
        <VelocityMarquee baseVelocity={2} items={["Next.js", "Kali Linux", "Node.js", "Burp Suite", "MongoDB", "Nuclei"]} />
        <Experience />
        <Contact />
      </main>
      <footer className="border-t border-line py-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="font-mono">
            <span className="text-neon">$</span> built with Next.js · secured by design
          </p>
        </div>
      </footer>
    </>
  );
}
