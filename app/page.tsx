import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import ExploreEscape from "@/components/explore-escape";
import PopularDestinations from "@/components/popular-destinations";
import LetsDrive from "@/components/lets-drive";
import AdventuresGallery from "@/components/adventures-gallery";
import ParallaxGallery from "@/components/parallax-gallery";
import WhyChoose from "@/components/why-choose";
import PopularSpots from "@/components/popular-spots";
import { GamosaBorder, RiverBand, CultureShowcase, TeaBand } from "@/components/decor";
import BudgetPlanner from "@/components/budget-planner";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BudgetPlanner />
        <GamosaBorder />
        <RiverBand />
        <ExploreEscape />
        <PopularDestinations />
        <LetsDrive />
        <AdventuresGallery />
        <ParallaxGallery />
        <WhyChoose />
        <PopularSpots />
        <CultureShowcase />
        <TeaBand />
        <GamosaBorder />
      </main>
      <p className="bg-black py-2 text-center text-xs text-white">Demo: images are AI-generated. Private agency, not a government website.</p>
      <Footer />
    </>
  );
}
