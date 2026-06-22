import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JalurHero from "@/components/jalur/JalurHero";
import JalurList from "@/components/jalur/JalurList";
import BookingForm from "@/components/jalur/BookingForm";

export const metadata: Metadata = {
  title: "Jalur Pendakian",
  description:
    "Informasi lengkap 6 jalur resmi pendakian Gunung Merbabu: Selo, Wekas, Suwanting, Cuntel, Thekelan, dan Sipit Urang. Tingkat kesulitan, estimasi waktu, dan booking SIMAKSI.",
};

export default function JalurPage() {
  return (
    <>
      <Navbar />
      <main>
        <JalurHero />
        <JalurList />
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}
