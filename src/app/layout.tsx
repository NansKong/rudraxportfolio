import type { Metadata, Viewport } from "next";
import "./globals.css";
import Preloader from "./Preloader";

export const viewport: Viewport = {
  themeColor: "#C4161C",
  colorScheme: "light",
};

export const metadata: Metadata = {
  title: "Rudrax Kongbrailatpam — AI/ML Engineer · Full-Stack · UI/UX",
  description:
    "Explore Rudrax Kongbrailatpam’s work in AI, full-stack web development, and UI/UX design, including ManipuriGPT, Virtual Photobooth Retro, and GeoAtlas.",
  keywords: [
    "Rudrax Kongbrailatpam",
    "NansKong",
    "AI/ML Engineer",
    "ManipuriGPT",
    "GeoAtlas",
    "SPECTRA-EO",
    "Saarthi",
    "Full-Stack Web Developer",
    "UI/UX Designer",
  ],
  authors: [{ name: "Rudrax Kongbrailatpam", url: "https://github.com/NansKong" }],
  openGraph: {
    title: "Rudrax Kongbrailatpam — AI/ML Engineer · Full-Stack · UI/UX",
    description:
      "Explore Rudrax Kongbrailatpam’s work in AI, full-stack web development, and UI/UX design, including ManipuriGPT, Virtual Photobooth Retro, and GeoAtlas.",
    url: "https://rudraxkongbrailatpam.vercel.app/",
    siteName: "Rudrax Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rudrax Kongbrailatpam — AI/ML Engineer · Full-Stack · UI/UX",
    description:
      "Explore Rudrax Kongbrailatpam’s work in AI, full-stack web development, and UI/UX design, including ManipuriGPT, Virtual Photobooth Retro, and GeoAtlas.",
  },
};

const PRELOADER_INIT = `try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.preloader='active';}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_INIT }} />
      </head>
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
