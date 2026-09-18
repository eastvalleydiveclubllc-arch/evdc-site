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
import { Gallery } from "@/components/gallery";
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
            lib/content.ts before restoring. */}
        <Location />
        <PoolBand />
        {/* Join sits above Reviews at Laura's request, 2026-09-18. */}
        <Join />
        <Reviews />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
