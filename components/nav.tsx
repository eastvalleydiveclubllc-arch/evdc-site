"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { site, freeTrial, portalLogin } from "@/lib/content";

const links = [
  { href: "#about", label: "The Club" },
  { href: "#programs", label: "Programs" },
  { href: "#coach", label: "Coaches" },
  { href: "#location", label: "Location" },
  { href: "#join", label: "Join" },
  { href: "#reviews", label: "Reviews" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 sm:px-10 h-16 flex items-center justify-between">
        <a href="#top" aria-label={site.name} className="flex items-center gap-3">
          {/* The club's real logo (Laura, 2026-09-18) — the grey-letters /
              red-diver version, which reads on the dark nav. Her
              black-letters version disappears on it. The old stand-in
              public/logo.svg is kept on disk, unused. */}
          <Image
            src="/images/evdc-logo.png"
            alt={`${site.name} logo`}
            width={222}
            height={144}
            className="h-9 w-auto"
            priority
          />
          <span className="sr-only">{site.name}</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-stone-300">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="hover:text-bone transition-colors tracking-wide"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={portalLogin.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full border border-white/20 hover:border-white/50 hover:bg-white/5 text-bone px-4 py-2 text-sm font-medium transition-colors"
          >
            {portalLogin.label}
          </a>
          <a
            href={freeTrial.href}
            className="inline-flex items-center gap-2 rounded-full bg-crimson hover:bg-crimson-deep text-bone px-5 py-2 text-sm font-medium transition-colors"
          >
            {freeTrial.label}
            <span aria-hidden>→</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
