import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactFAQ from "@/components/contact/ContactFAQ";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hubungi Merbabu Explore — informasi basecamp, jam pelayanan, FAQ pendakian, dan kontak WhatsApp untuk informasi lebih lanjut.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <ContactHero />
        <ContactInfo />
        <ContactFAQ />
      </main>
      <Footer />
    </>
  );
}
