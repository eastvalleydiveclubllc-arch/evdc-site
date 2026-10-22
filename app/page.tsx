import { DiveIntro } from "@/components/dive-intro";
import { ScrollProgress } from "@/components/scroll-progress";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Programs } from "@/components/programs";
import { Coach } from "@/components/coach";
import { Location } from "@/components/location";
import { PoolBand } from "@/components/pool-band";
import { Reviews } from "@/components/reviews";
import { Join } from "@/components/join";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <DiveIntro />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Programs />
        <Coach />
        {/* The Path ("From first dive to Nationals") was here — off the page
            at Laura's request, 2026-09-18. See the note on `path` in
            lib/content.ts before restoring. If it comes back, it goes below
            Join — Join stays directly under the coaches (Laura, 2026-09-18). */}
        {/* Join sits right under the coaches at Laura's request (2026-09-18,
            her second move that day). PoolBand goes between Join (paper) and
            Location (bone) so the two light sections don't run together. */}
        <Join />
        <PoolBand />
        <Location />
        <Reviews />
        {/* The photos were here. They moved to their own tab and page,
            /photos (Kayla's idea, with Laura's OK, 2026-09-18; built
            2026-10-21). The old slideshow, components/gallery.tsx, is kept
            on disk, unrendered. */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
