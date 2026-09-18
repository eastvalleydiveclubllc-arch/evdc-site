import type { Metadata } from "next";
import { Geist, Fraunces } from "next/font/google";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // Shared with robots.txt and sitemap.xml — see lib/site-url.ts.
  metadataBase: new URL(SITE_URL),
  title: "East Valley Dive Club — Mesa, Arizona",
  description:
    "Year-round springboard diving club in Mesa, Arizona. Rec classes and competition team. AAU and USA Diving sanctioned.",
  openGraph: {
    title: "East Valley Dive Club — Mesa, Arizona",
    description:
      "Year-round springboard diving in Mesa, Arizona. Built for the ones who go higher.",
    type: "website",
    // The club's logo (Laura, 2026-09-18) — this is the picture on the link
    // preview card when the site is shared in Messages, Safari, etc.
    images: [
      {
        url: "/images/og-logo.jpg",
        width: 1200,
        height: 630,
        alt: "East Valley Dive Club logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-ink text-bone antialiased">
        {children}
      </body>
    </html>
  );
}
