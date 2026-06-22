import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const highlights = [
  {
    title: "Savana yang Mengagumkan",
    description:
      "Padang savana luas di ketinggian 2.800 mdpl menawarkan pemandangan yang tiada duanya — hamparan hijau bertemu langit biru.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    alt: "Savana hijau Gunung Merbabu dengan latar langit biru cerah",
    href: "/explore#savana",
  },
  {
    title: "Sunrise Terbaik di Jawa",
    description:
      "Saksikan matahari terbit dari puncak Kenteng Songo. Langit berubah jingga, merah, hingga emas — momen yang tak terlupakan.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80",
    alt: "Sunrise di puncak Gunung Merbabu dengan warna langit yang dramatis",
    href: "/explore#sunrise",
  },
  {
    title: "Lautan Awan",
    description:
      "Berdiri di atas awan. Pemandangan lautan awan dari puncak Merbabu adalah salah satu panorama paling dramatis di Pulau Jawa.",
    image:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
    alt: "Lautan awan putih menyelimuti lembah di bawah puncak Gunung Merbabu",
    href: "/explore#awan",
  },
];

export default function HighlightsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-16">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Kenapa Merbabu?
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Gunung yang menyimpan keindahan paling beragam di Jawa Tengah.
              Setiap musim, setiap jalur, selalu ada hal baru untuk ditemukan.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {highlights.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <Link href={item.href} className="group block">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-5">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all duration-300">
                  Selengkapnya
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
