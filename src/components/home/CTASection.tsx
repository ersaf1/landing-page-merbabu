import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function CTASection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ScrollReveal>
            <Link href="/jalur#booking" className="group relative block rounded-3xl overflow-hidden aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1510797215324-95aa89f43c33?w=800&q=80"
                alt="Pendaki menatap pemandangan dari puncak Gunung Merbabu"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 photo-overlay" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-white/70 text-sm font-medium mb-2">Mulai petualanganmu</span>
                <h3 className="font-heading text-3xl font-bold text-white mb-4">
                  Booking Pendakian
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-sm">
                  Daftar SIMAKSI online, pilih jalur, dan rencanakan pendakian impianmu ke Gunung Merbabu.
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:gap-3 transition-all duration-300">
                  Booking Sekarang
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Link href="/jalur" className="group relative block rounded-3xl overflow-hidden aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80"
                alt="Jalur pendakian Gunung Merbabu melewati hutan pinus"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="absolute inset-0 photo-overlay" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <span className="text-white/70 text-sm font-medium mb-2">Rencanakan perjalanan</span>
                <h3 className="font-heading text-3xl font-bold text-white mb-4">
                  Peta Jalur Pendakian
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-sm">
                  6 jalur resmi pendakian dengan informasi lengkap — medan, estimasi waktu, dan tingkat kesulitan.
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:gap-3 transition-all duration-300">
                  Lihat Jalur
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
