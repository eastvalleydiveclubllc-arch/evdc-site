"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, type GalleryPhoto } from "@/lib/content";

/** The 800px copy phones load, plus the full file for big or sharp screens. */
function srcSet(p: GalleryPhoto) {
  const width = p.width ?? 1400;
  if (width < 800) return undefined; // too small to have an 800px copy
  return `${p.src.replace(/\.webp$/, "-800.webp")} 800w, ${p.src} ${width}w`;
}

// Phones say 60vw, under the real width, on purpose: at the true width
// a 3x phone screen skips the 800px copy and pulls every full-size file.
const FULL_ROW =
  "(min-width: 1280px) 1200px, (min-width: 640px) calc(100vw - 48px), 60vw";
const ONE_TILE =
  "(min-width: 1280px) 594px, (min-width: 640px) calc(50vw - 46px), 60vw";

const control =
  "grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-ink/70 text-bone transition-colors hover:border-white/60";

/**
 * The Photos page (Kayla's idea, with Laura's OK, 2026-09-18; built
 * 2026-10-21). Replaces the home-page slideshow, components/gallery.tsx, which
 * is kept on disk, unrendered. Tap a photo to enlarge it (2026-12-30).
 *
 * Every photo is pre-cropped to 3:2 (README "Photos page"), so the tiles are
 * all one shape; a `wide` one takes a full row instead. The first two load
 * eagerly; they top the page. The rest load as they near the screen.
 */
export function PhotoGrid() {
  const photos = gallery.photos;
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : photos[open];

  // Two columns from 640px. An odd count of normal tiles would strand the last
  // one alone on its row, so the first one spans both columns instead.
  const leadSpans = photos.filter((p) => !p.wide).length % 2 === 1;

  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  const step = (by: number) =>
    setOpen((i) =>
      i === null ? i : (i + by + photos.length) % photos.length,
    );

  return (
    // Top padding clears the fixed nav: 104px tall below 1024px (two rows),
    // 64px from there up.
    <section className="relative bg-charcoal pt-40 pb-28 sm:pt-48 sm:pb-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <p className="eyebrow">{gallery.eyebrow}</p>
        <h1 className="font-display mt-6 text-bone text-4xl sm:text-6xl md:text-7xl leading-[1.02] font-medium">
          {gallery.title}
        </h1>

        {photos.length > 0 && (
          <ul
            aria-label={gallery.label}
            className="mt-16 grid grid-flow-row-dense grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {photos.map((p, i) => {
              const spans = p.wide || (i === 0 && leadSpans);
              return (
                <li key={p.src} className={spans ? "sm:col-span-2" : undefined}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setOpen(i)}
                    className="block w-full cursor-zoom-in"
                  >
                    <img
                      src={p.src}
                      srcSet={srcSet(p)}
                      sizes={spans ? FULL_ROW : ONE_TILE}
                      alt={p.alt}
                      loading={i < 2 ? "eager" : "lazy"}
                      decoding="async"
                      className={`block w-full object-cover bg-ink ${p.wide ? "aspect-[1400/765]" : "aspect-[3/2]"}`}
                      style={{ objectPosition: p.focus ?? "center" }}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Native dialog: Escape closes it and focus goes back to the tile. */}
      <dialog
        ref={dialog}
        aria-label={gallery.label}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (!(e.target as HTMLElement).closest("button, img"))
            dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0"
      >
        {current && open !== null && (
          <div className="flex h-full flex-col items-center justify-center gap-5 p-3 sm:p-8">
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              className="max-h-[calc(100dvh-8rem)] max-w-full object-contain"
            />
            <div className="flex items-center gap-5">
              <button type="button" aria-label="Previous photo" className={control} onClick={() => step(-1)}>
                <ChevronLeft size={20} aria-hidden />
              </button>
              <span aria-live="polite" className="min-w-16 text-center text-sm text-stone-400">
                {open + 1} / {photos.length}
              </span>
              <button type="button" aria-label="Next photo" className={control} onClick={() => step(1)}>
                <ChevronRight size={20} aria-hidden />
              </button>
              <button type="button" aria-label="Close" className={control} onClick={() => dialog.current?.close()}>
                <X size={20} aria-hidden />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
