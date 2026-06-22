"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, MapPin } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const categories = ["Semua", "Sunrise", "Savana", "Puncak", "Camping", "Jalur", "Panorama"];

const photos = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    alt: "Golden hour dramatis di puncak Gunung Merbabu dengan warna langit yang membakar",
    category: "Sunrise",
    location: "Puncak Kenteng Songo",
    span: "col-span-2 row-span-2",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
    alt: "Pemandangan panorama gunung hijau dari ketinggian",
    category: "Panorama",
    location: "Sabuk Awan, 2.900 mdpl",
    span: "",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80",
    alt: "Lautan awan putih tebal di bawah puncak Gunung Merbabu",
    category: "Panorama",
    location: "Puncak, 3.100 mdpl",
    span: "",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&q=80",
    alt: "Sunrise berwarna jingga keemasan dari atas awan di gunung",
    category: "Sunrise",
    location: "Sunrise Point, 3.000 mdpl",
    span: "row-span-2",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=600&q=80",
    alt: "Savana hijau luas Gunung Merbabu di musim kemarau",
    category: "Savana",
    location: "Savana Merbabu, 2.800 mdpl",
    span: "",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1536257104079-aa99c6460a5a?w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1536257104079-aa99c6460a5a?w=600&q=80",
    alt: "Pendaki di puncak Gunung Merbabu dengan pemandangan gunung-gunung",
    category: "Puncak",
    location: "Puncak Kenteng Songo",
    span: "",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=600&q=80",
    alt: "Jalur trekking Gunung Merbabu melewati padang savana yang luas",
    category: "Jalur",
    location: "Jalur Selo",
    span: "col-span-2",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80",
    alt: "Tenda-tenda pendaki di area camping Gunung Merbabu di bawah bintang",
    category: "Camping",
    location: "Camping Area Pos 3",
    span: "",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
    alt: "Hutan cemara lebat di jalur pendakian Gunung Merbabu yang sejuk",
    category: "Jalur",
    location: "Hutan Cemara, 2.200 mdpl",
    span: "",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80",
    alt: "Jalur pendakian menembus kabut pagi di Gunung Merbabu",
    category: "Jalur",
    location: "Jalur Thekelan",
    span: "",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1510797215324-95aa89f43c33?w=1200&q=85",
    thumb: "https://images.unsplash.com/photo-1510797215324-95aa89f43c33?w=600&q=80",
    alt: "Siluet pendaki di puncak gunung saat matahari terbenam",
    category: "Puncak",
    location: "Puncak Merbabu",
    span: "col-span-2",
  },
];

export default function GaleriGrid() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [lightbox, setLightbox] = useState<(typeof photos)[0] | null>(null);

  const filtered =
    activeCategory === "Semua"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-primary text-white"
                    : "bg-muted text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[220px]">
          {filtered.map((photo, i) => (
            <ScrollReveal key={photo.id} delay={i * 0.05} className={photo.span}>
              <button
                onClick={() => setLightbox(photo)}
                className="group relative w-full h-full rounded-2xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                aria-label={`Lihat foto: ${photo.alt}`}
              >
                <Image
                  src={photo.thumb}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-white/80" />
                      <span className="text-xs text-white/80 font-medium">{photo.location}</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ZoomIn className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-5xl w-full max-h-[85vh] aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                className="object-contain rounded-xl"
                sizes="90vw"
                priority
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-white/90 transition-colors shadow-lg"
                aria-label="Tutup foto"
              >
                <X className="w-4 h-4 text-foreground" />
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent rounded-b-xl">
                <p className="text-sm text-white font-medium">{lightbox.alt}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <MapPin className="w-3 h-3 text-white/65" />
                  <span className="text-xs text-white/65">{lightbox.location}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
