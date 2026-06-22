import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const spots = [
  {
    name: "Savana Merbabu",
    location: "Ketinggian 2.800 mdpl",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=600&q=80",
    alt: "Padang savana luas Gunung Merbabu yang hijau",
    tag: "Wajib Dikunjungi",
    href: "/explore#savana",
  },
  {
    name: "Puncak Kenteng Songo",
    location: "3.145 mdpl",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1536257104079-aa99c6460a5a?w=600&q=80",
    alt: "Pemandangan dari puncak tertinggi Gunung Merbabu, Kenteng Songo",
    tag: "Puncak Tertinggi",
    href: "/explore#puncak",
  },
  {
    name: "Jalur Selo",
    location: "Basecamp Selo, Boyolali",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=600&q=80",
    alt: "Jalur pendakian Selo menuju puncak Gunung Merbabu melewati hutan",
    tag: "Jalur Favorit",
    href: "/jalur#selo",
  },
  {
    name: "Sunrise Point",
    location: "Sabuk Awan, 3.000 mdpl",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    alt: "Golden hour sunrise di Gunung Merbabu dengan siluet pendaki",
    tag: "Foto Terbaik",
    href: "/explore#sunrise",
  },
];

export default function FeaturedSpotsSection() {
  return (
    <section className="py-24" style={{ backgroundColor: "oklch(0.97 0.01 148)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-3">
                Spot Terbaik
              </h2>
              <p className="text-muted-foreground text-lg">
                Destinasi paling populer dan paling dicari di Gunung Merbabu.
              </p>
            </div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all duration-300"
            >
              Lihat Semua
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {spots.map((spot, i) => (
            <ScrollReveal key={spot.name} delay={i * 0.08}>
              <Link href={spot.href} className="group block">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={spot.image}
                      alt={spot.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    />
                    <div className="absolute inset-0 photo-overlay" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-sm border border-white/30 text-white">
                        {spot.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-1 mb-1">
                        <Star className="w-3.5 h-3.5 fill-current text-yellow-400" />
                        <span className="text-xs font-semibold text-white">{spot.rating}</span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-white leading-tight">
                        {spot.name}
                      </h3>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-white/70" />
                        <span className="text-xs text-white/70">{spot.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
