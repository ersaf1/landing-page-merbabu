"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, MapPin, ArrowRight, Mountain, Tent, Sun, TreePine, Cloud } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const categories = ["Semua", "Puncak", "Savana", "Sunrise", "Camping", "Hutan", "Panorama"];

const spots = [
  {
    id: "savana",
    name: "Savana Merbabu",
    category: "Savana",
    location: "Ketinggian 2.800 mdpl",
    rating: 4.9,
    reviews: 1248,
    altitude: "2.800 mdpl",
    description:
      "Padang savana terluas di Gunung Merbabu. Hamparan rumput hijau yang bertemu langit membiru menciptakan landscape seperti di Afrika. Terbaik dikunjungi saat musim kemarau.",
    image: "https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=700&q=80",
    alt: "Savana hijau luas Gunung Merbabu di ketinggian 2800 mdpl",
    icon: Mountain,
    tag: "Wajib Dikunjungi",
  },
  {
    id: "puncak",
    name: "Puncak Kenteng Songo",
    category: "Puncak",
    location: "Puncak Tertinggi, 3.145 mdpl",
    rating: 5.0,
    reviews: 2156,
    altitude: "3.145 mdpl",
    description:
      "Puncak tertinggi Gunung Merbabu. Dari sini Anda bisa melihat Merapi, Sindoro, Sumbing, bahkan Semeru di hari cerah. Momen tak terlupakan di setiap pendakian.",
    image: "https://images.unsplash.com/photo-1536257104079-aa99c6460a5a?w=700&q=80",
    alt: "Puncak Kenteng Songo Gunung Merbabu dengan pemandangan gunung-gunung di kejauhan",
    icon: Mountain,
    tag: "Puncak Tertinggi",
  },
  {
    id: "sunrise",
    name: "Sunrise Point",
    category: "Sunrise",
    location: "Sabuk Awan, 3.000 mdpl",
    rating: 4.9,
    reviews: 987,
    altitude: "3.000 mdpl",
    description:
      "Spot sunrise terbaik di jalur pendakian Merbabu. Cahaya pertama matahari menyinari savana dan lautan awan — momen yang membuat setiap langkah pendakian terasa sepadan.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700&q=80",
    alt: "Matahari terbit dramatis di Gunung Merbabu dengan warna langit jingga kemerahan",
    icon: Sun,
    tag: "Foto Terbaik",
  },
  {
    id: "camping",
    name: "Camping Area Pos 3",
    category: "Camping",
    location: "Pos 3, Jalur Selo",
    rating: 4.7,
    reviews: 654,
    altitude: "2.700 mdpl",
    description:
      "Area camping paling strategis di Gunung Merbabu. Datar, terlindung angin, dan pemandangan malam hari yang dipenuhi bintang. Kapasitas sekitar 50 tenda.",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=700&q=80",
    alt: "Area camping dengan tenda-tenda di padang rumput Gunung Merbabu dengan latar bintang",
    icon: Tent,
    tag: "Camping Favorit",
  },
  {
    id: "hutan",
    name: "Hutan Cemara",
    category: "Hutan",
    location: "Jalur Tengah, 2.200 mdpl",
    rating: 4.6,
    reviews: 432,
    altitude: "2.200 mdpl",
    description:
      "Jalur hutan cemara yang sejuk dan tenang. Pohon-pohon tinggi menjulang membentuk kanopi alami. Suasana mistis dan damai — favorit para pendaki yang suka foto nature.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=700&q=80",
    alt: "Hutan cemara lebat di jalur pendakian Gunung Merbabu yang sejuk dan hijau",
    icon: TreePine,
    tag: "Nature Therapy",
  },
  {
    id: "awan",
    name: "Lautan Awan",
    category: "Panorama",
    location: "Di atas 2.900 mdpl",
    rating: 4.9,
    reviews: 1876,
    altitude: "2.900 mdpl",
    description:
      "Pemandangan lautan awan putih yang menyelimuti lembah dan kota di bawah. Terbaik saat musim kemarau pagi hari, sebelum pukul 08.00. Salah satu view paling dramatis di Jawa.",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=700&q=80",
    alt: "Lautan awan putih tebal terlihat dari ketinggian puncak Gunung Merbabu",
    icon: Cloud,
    tag: "Panorama Terbaik",
  },
];

export default function SpotGrid() {
  const [active, setActive] = useState("Semua");

  const filtered =
    active === "Semua" ? spots : spots.filter((s) => s.category === active);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-6">
              Semua Spot & Destinasi
            </h2>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    active === cat
                      ? "bg-primary text-white"
                      : "bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((spot, i) => (
            <ScrollReveal key={spot.id} delay={i * 0.07}>
              <article className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={spot.image}
                    alt={spot.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary text-white">
                      {spot.tag}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-heading text-xl font-bold text-foreground">
                      {spot.name}
                    </h3>
                    <div className="flex items-center gap-1 shrink-0">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold text-foreground">{spot.rating}</span>
                      <span className="text-xs text-muted-foreground">({spot.reviews})</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 mb-4">
                    <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{spot.location}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-3">
                    {spot.description}
                  </p>
                  <a
                    href={`#${spot.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all duration-300"
                  >
                    Detail Lokasi
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
