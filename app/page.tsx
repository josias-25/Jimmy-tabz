import IntroLoader from "@/components/IntroLoader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GenreTicker from "@/components/GenreTicker";
import About from "@/components/About";
import Venues from "@/components/Venues";
import Services from "@/components/Services";
import Genres from "@/components/Genres";
import Gallery from "@/components/Gallery";
import Experience from "@/components/Experience";
import Booking from "@/components/Booking";
import Coverage from "@/components/Coverage";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  return (
    <>
      <IntroLoader />
      <Navbar />
      {/* the hero carries its own inset; the sections after it are frames
          stacked with an even gap */}
      <main className="flex flex-col gap-3 pb-3">
        <Hero />
        <GenreTicker />
        <About />
        <Venues />
        <Services />
        <Genres />
        <Gallery />
        <Experience />
        <Coverage />
        <Testimonials />
        <FAQ />
        <Booking />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
