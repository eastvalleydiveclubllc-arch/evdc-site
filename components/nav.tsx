"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { site, freeTrial, portalLogin, teamStore } from "@/lib/content";

// Sections of the home page, as bare fragments so the home page scrolls in
// place. Other pages put "/" in front to reach them (see `Nav` below).
const sections = [
  { href: "#about", label: "The Club" },
  { href: "#programs", label: "Programs" },
  { href: "#coach", label: "Coaches" },
  { href: "#join", label: "Join" },
  { href: "#location", label: "Location" },
  { href: "#reviews", label: "Reviews" },
];

type NavLink = {
  href: string;
  label: string;
  /** A home-page section — left off the phone row (phones scroll instead). */
  section?: boolean;
  /** The page being viewed. */
  current?: boolean;
};

function NavItem({ link }: { link: NavLink }) {
  return (
    <a
      href={link.href}
      aria-current={link.current ? "page" : undefined}
      // py-[11px] on an inline link grows its tap area to the 40px second row
      // (the text alone is 18px tall) without moving the text.
      className={`py-[11px] hover:text-bone transition-colors tracking-wide ${
        link.current
          ? "text-bone underline decoration-crimson decoration-2 underline-offset-8"
          : ""
      }`}
    >
      {link.label}
    </a>
  );
}

// The club's merch store (Laura, 2026-10-21), opening in a new tab like Login.
// A button rather than a tab so it stands out (Nate, same day): red outline and
// a bag icon. Solid red stays Free trial's, the site's main ask. `className`
// says where it shows and how big it is.
function StoreButton({ className }: { className: string }) {
  return (
    <a
      href={teamStore.href}
      target="_blank"
      rel="noreferrer"
      className={`items-center gap-2 rounded-full border border-crimson hover:bg-crimson/20 text-bone text-sm font-medium transition-colors ${className}`}
    >
      <ShoppingBag className="h-4 w-4" />
      {teamStore.label}
    </a>
  );
}

export function Nav({ page = "home" }: { page?: "home" | "photos" }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the home page the section links stay bare fragments, so they scroll in
  // place even when the URL carries a query string (?fbclid= from Facebook and
  // Instagram). Prefixing "/" there would reload the page instead.
  const home = page === "home";
  const links: NavLink[] = [
    ...sections.map((s) => ({
      ...s,
      href: home ? s.href : `/${s.href}`,
      section: true,
    })),
    // Kayla's idea, with Laura's OK (2026-09-18): the photos get their own tab
    // and page instead of sitting at the bottom of the home page.
    { href: "/photos", label: "Photos", current: page === "photos" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/85 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <nav>
        <div className="mx-auto max-w-7xl px-6 sm:px-10 h-16 flex items-center justify-between">
          <a
            href={home ? "#top" : "/"}
            aria-label={site.name}
            className="flex items-center gap-3"
          >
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

          {/* The seven tabs fit on this row beside the three buttons from
              1024px, with a 20px gap there (32px from 1280px). Below that
              they would crush the logo, so they move to the second row. */}
          <ul className="hidden lg:flex items-center gap-5 xl:gap-8 text-sm text-stone-300">
            {links.map((l) => (
              <li key={l.label}>
                <NavItem link={l} />
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <StoreButton className="hidden md:inline-flex px-4 py-2" />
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
        </div>

        {/* Second row, below 1024px. Phones never had tabs, so this row is how
            Photos and the Team Store button show up there. From 768px
            (tablets) the store button moves up beside Login, and the
            home-page sections join Photos on this row. */}
        <div className="lg:hidden mx-auto max-w-7xl px-6 sm:px-10 h-10 flex items-center gap-6">
          <ul className="flex items-center gap-6 text-sm text-stone-300">
            {links.map((l) => (
              <li key={l.label} className={l.section ? "hidden md:block" : undefined}>
                <NavItem link={l} />
              </li>
            ))}
          </ul>
          <StoreButton className="inline-flex md:hidden px-3.5 py-1.5" />
        </div>
      </nav>
    </header>
  );
}
