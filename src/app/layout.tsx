import type { Metadata } from "next";
import { Archivo_Black, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import Cursor from "@/components/Cursor";
import Grain from "@/components/Grain";
import SmoothScroll from "@/components/SmoothScroll";
import CurtainProvider from "@/components/Curtain";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { profile } from "@/data/resume";

const display = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-var",
  display: "swap",
});

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans-var",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-var",
  display: "swap",
});

const SITE = "https://harshitdevia.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Harshit Devia — Design. Build. Measure.",
    template: "%s — Harshit Devia",
  },
  description:
    "Freelance product designer and front-end engineer who also reads the analytics. I design the interface, build it in React, and instrument what happens next.",
  openGraph: {
    type: "website",
    siteName: "Harshit Devia",
    title: "Harshit Devia — Design. Build. Measure.",
    description:
      "Freelance product designer and front-end engineer who also reads the analytics.",
    url: SITE,
  },
  twitter: { card: "summary_large_image" },
};

/** Applied before paint so a light-theme visitor never sees a dark flash. */
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  url: SITE,
  sameAs: profile.links.map((l) => l.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        {/* Without JS the preloader would never lift and the reveal
            animations would never run, so unhide everything up front. */}
        <noscript>
          <style>{`.preload{display:none!important}.hero__ch{transform:none!important}.reveal{opacity:1!important;translate:none!important}.slab__meta{opacity:1!important;translate:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <SmoothScroll />
        <Cursor />
        <Grain />
        <CurtainProvider>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </CurtainProvider>
      </body>
    </html>
  );
}
