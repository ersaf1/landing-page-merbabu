import Image from "next/image";
import Link from "next/link";
import { Clock, Thermometer, CloudRain, Compass, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const tips = [
  {
    icon: Clock,
    title: "Waktu Terbaik",
    desc: "Musim kemarau April–Oktober. Mulai pendakian pukul 00.00–04.00 untuk sunrise di puncak.",
  },
  {
    icon: Thermometer,
    title: "Suhu Gunung",
    desc: "8–15°C di malam hari, 15–25°C di siang hari. Bawa jaket tebal dan sleeping bag.",
  },
  {
    icon: CloudRain,
    title: "Musim Hujan",
    desc: "November–Maret curah hujan tinggi. Jalur bisa licin dan visibility terbatas.",
  },
  {
    icon: Compass,
    title: "Jalur Resmi",
    desc: "6 jalur resmi dengan basecamp dan petugas TNGM. Jangan mendaki tanpa SIMAKSI.",
  },
];

export default function ExploreInfoSection() {
  return (
    <>
      <section className="py-24" style={{ backgroundColor: "oklch(0.97 0.01 148)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-12">
              Tips Sebelum Mendaki
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tips.map((tip, i) => (
              <ScrollReveal key={tip.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 border border-border">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: "oklch(0.94 0.02 148)" }}
                  >
                    <tip.icon
                      className="w-5 h-5"
                      style={{ color: "oklch(0.38 0.11 148)" }}
                    />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{tip.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tip.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1920&q=80"
            alt="Jalur pendakian Gunung Merbabu dengan pemandangan hutan hijau yang lebat"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-xl">
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-5">
                Siap Memulai Petualangan?
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                Pilih jalur yang sesuai kemampuanmu, daftar SIMAKSI, dan jadilah bagian dari ribuan pendaki
                yang sudah merasakan keindahan Gunung Merbabu.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/jalur#booking"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-all duration-300 hover:gap-3"
                >
                  Booking Pendakian
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/jalur"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-all duration-300"
                >
                  Lihat Jalur Pendakian
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
