import { Hero } from "@/components/hero";
import { ServicesSection } from "@/components/services";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";
import { HeroVideo } from "@/components/hero-video";
import { HeroVideoMobile } from "@/components/hero-video-mobile";
import { Projects } from "@/components/projects";
import { preconnect, preload } from "react-dom";
import { MEDIA_URL, heroPoster } from "@/data/media";

export default function Home() {
  // Hero video streams from R2: open that connection early.
  preconnect(MEDIA_URL);
  // Frame 0 of the hero video, shown until it plays: likely the LCP element.
  preload(heroPoster, { as: "image", fetchPriority: "high" });

  return (
    <main className="font-geist tracking-[-0.03rem] radial px-6 md:px-0">
      {/* Progressive blur bars: disabled for now (styles kept in globals.css).
      <div className="fixed top-0 left-0 right-0 h-16 z-[100] pointer-events-none progressive-blur-top" />
      <div className="fixed bottom-0 left-0 right-0 h-16 z-[100] pointer-events-none progressive-blur-bottom" />
      */}

      <Hero />
      <HeroVideo />
      <HeroVideoMobile />
      <Projects />
      <ServicesSection />
      <CTA />
      <Footer />
    </main>
  );
}
