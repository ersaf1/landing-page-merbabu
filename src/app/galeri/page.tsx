import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GaleriHero from "@/components/galeri/GaleriHero";
import GaleriGrid from "@/components/galeri/GaleriGrid";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Galeri foto Gunung Merbabu — sunrise, savana, lautan awan, jalur trekking, camping, dan landscape pegunungan yang memukau.",
};

export default function GaleriPage() {
  return (
    <>
      <Navbar />
      <main>
        <GaleriHero />
        <GaleriGrid />
      </main>
      <Footer />
    </>
  );
}
