import Hero from "@/components/Hero";
import Services from "@/components/Services";
// BookingForm and LocationMap are now used inside BookAndMap
import TrustTech from "@/components/TrustTech";
import ComparisonSlider from "@/components/ComparisonSlider";
import Reviews from "@/components/Reviews";

import FAQ from "@/components/FAQ";
import BookAndMap from "@/components/BookAndMap";

import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050510] text-white overflow-hidden scroll-smooth">
      <Hero />
      <Reveal>
        <TrustTech />
      </Reveal>

      <Reveal>
        <Services />
      </Reveal>

      <Reveal>
        <ComparisonSlider />
      </Reveal>

      <Reveal>
        <Reviews />
      </Reveal>

      <Reveal>
        <BookAndMap />
      </Reveal>

      <Reveal>
        <FAQ />
      </Reveal>
    </main>
  );
}
