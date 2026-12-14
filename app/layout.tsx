import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  metadataBase: new URL("https://me.madzeee.com"),
  title: "Muhammad Rizki Syahputra — Cyber Security & Full Stack Developer",
  description:
    "Portfolio of Muhammad Rizki Syahputra: cyber security specialist (penetration testing, vulnerability assessment, bug hunting) and full stack web developer based in Pekanbaru, Indonesia.",
  keywords: ["cyber security", "penetration testing", "bug hunter", "full stack developer", "Next.js", "Pekanbaru"],
  authors: [{ name: "Muhammad Rizki Syahputra" }],
  openGraph: {
    title: "Muhammad Rizki Syahputra — Cyber Security & Full Stack Developer",
    description: "Penetration testing, vulnerability assessment and secure web development.",
    type: "website",
    images: ["/projects/madstore.webp"],
  },
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image" },
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhammad Rizki Syahputra",
  url: "https://me.madzeee.com",
  jobTitle: "Cyber Security Specialist & Full Stack Developer",
  address: { "@type": "PostalAddress", addressLocality: "Pekanbaru", addressCountry: "ID" },
  alumniOf: "Islamic University of Riau",
  knowsAbout: ["Penetration Testing", "Vulnerability Assessment", "Bug Hunting", "Next.js", "Node.js", "React"],
  sameAs: ["https://github.com/madriztra", "https://www.linkedin.com/in/madriztra/"],
};

export const viewport: Viewport = { themeColor: "#05070d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${jetbrains.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        {children}
      </body>
    </html>
  );
}
