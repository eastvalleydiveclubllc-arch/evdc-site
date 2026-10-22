import { gallery } from "@/lib/content";

/**
 * The Photos page (Kayla's idea, with Laura's OK, 2026-09-18; built
 * 2026-10-21). Replaces the home-page slideshow, components/gallery.tsx, which
 * is kept on disk, unrendered.
 *
 * Every photo is pre-cropped to 3:2 (README "Photos page"), so the tiles are
 * all one shape. The first two load eagerly; they top the page. The rest are
 * lazy, but browsers fetch lazy images well before they scroll in, so on a
 * laptop all of them load with the page — the README's size budget for the
 * whole set still applies.
 */
export function PhotoGrid() {
  const photos = gallery.photos;

  // Two columns from 640px. An odd count would strand the last photo alone
  // on its row, so the first one spans both columns instead.
  const leadSpans = photos.length % 2 === 1;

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
            className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {photos.map((p, i) => (
              <li
                key={p.src}
                className={i === 0 && leadSpans ? "sm:col-span-2" : undefined}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading={i < 2 ? "eager" : "lazy"}
                  decoding="async"
                  className="block aspect-[3/2] w-full object-cover bg-ink"
                  style={{ objectPosition: p.focus ?? "center" }}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
