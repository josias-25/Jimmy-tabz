import Hero from "@/components/Hero";
import GenreTicker from "@/components/GenreTicker";
import Explore from "@/components/Explore";
import Experience from "@/components/Experience";
import CTABand from "@/components/CTABand";

export default function Home() {
  return (
    // the hero carries its own inset; the sections after it are frames
    // stacked with an even gap
    <main className="flex flex-col gap-3 pb-3">
      <Hero />
      <GenreTicker />
      <Explore />
      <Experience />
      <CTABand />
    </main>
  );
}
