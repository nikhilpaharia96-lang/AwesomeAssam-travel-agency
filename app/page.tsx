import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import ExploreEscape from "@/components/explore-escape";
import TravelHub from "@/components/travel-hub";
import BudgetTrips from "@/components/budget-trips";
import PopularDestinations from "@/components/popular-destinations";
import LetsDrive from "@/components/lets-drive";
import AdventuresGallery from "@/components/adventures-gallery";
import ParallaxGallery from "@/components/parallax-gallery";
import WhyChoose from "@/components/why-choose";
import PopularSpots from "@/components/popular-spots";
import Footer from "@/components/footer";
import AppNav from "@/components/app-nav";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TravelHub />
        <BudgetTrips />
        <ExploreEscape />
        <PopularDestinations />
        <LetsDrive />
        <AdventuresGallery />
        <ParallaxGallery />
        <WhyChoose />
        <PopularSpots />
      </main>
      <p className="bg-black py-2 text-center text-xs text-white">Demo: images are AI-generated. Private agency, not a government website.</p>
      <Footer />
      <div className="h-20 bg-black md:hidden" />
      <AppNav />
    </>
  );
}
