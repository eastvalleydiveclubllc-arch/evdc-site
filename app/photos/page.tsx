import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { PhotoGrid } from "@/components/photo-grid";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

// The club's photos, on their own tab (Kayla's idea, with Laura's OK,
// 2026-09-18). The link-preview card (openGraph) is inherited from
// app/layout.tsx, so a shared /photos link shows the club logo too.
export const metadata: Metadata = {
  title: "Photos — East Valley Dive Club",
  description:
    "Photos of East Valley Dive Club, a springboard diving club in Mesa, Arizona.",
};

export default function Photos() {
  return (
    <>
      <Nav page="photos" />
      <main>
        <PhotoGrid />
        {/* Contact closes this page too, so the nav's Free trial button
            (#contact) lands here instead of sending people back home. */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
