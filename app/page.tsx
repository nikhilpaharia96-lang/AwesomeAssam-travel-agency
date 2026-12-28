import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import ExploreEscape from "@/components/explore-escape";
import Explorer from "@/components/explorer";
import PopularDestinations from "@/components/popular-destinations";
import LetsDrive from "@/components/lets-drive";
import AdventuresGallery from "@/components/adventures-gallery";
import ParallaxGallery from "@/components/parallax-gallery";
import WhyChoose from "@/components/why-choose";
import PopularSpots from "@/components/popular-spots";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Explorer />
        <ExploreEscape />
        <PopularDestinations />
        <LetsDrive />
        <AdventuresGallery />
        <ParallaxGallery />
        <WhyChoose />
        <PopularSpots />
      </main>
      <p className="bg-black px-4 py-2 text-center text-xs text-white">Demo: images are AI-generated and listings are examples.</p>
      <Footer />
    </>
  );
}
