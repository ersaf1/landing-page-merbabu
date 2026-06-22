import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import SearchCard from "@/components/home/SearchCard";
import HighlightsSection from "@/components/home/HighlightsSection";
import FeaturedSpotsSection from "@/components/home/FeaturedSpotsSection";
import StatsSection from "@/components/home/StatsSection";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <SearchCard />
        <HighlightsSection />
        <FeaturedSpotsSection />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
