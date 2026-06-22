import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ExploreHero from "@/components/explore/ExploreHero";
import SpotGrid from "@/components/explore/SpotGrid";
import ExploreInfoSection from "@/components/explore/ExploreInfoSection";

export const metadata: Metadata = {
  title: "Explore",
  description:
    "Jelajahi spot terbaik di Gunung Merbabu — savana, puncak Kenteng Songo, sunrise point, camping area, hutan pinus, dan banyak lagi.",
};

export default function ExplorePage() {
  return (
    <>
      <Navbar />
      <main>
        <ExploreHero />
        <SpotGrid />
        <ExploreInfoSection />
      </main>
      <Footer />
    </>
  );
}
