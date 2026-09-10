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
    images: ["/images/springboard.jpg"],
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
