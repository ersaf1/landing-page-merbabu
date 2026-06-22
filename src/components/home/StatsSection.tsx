"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const stats = [
  { value: "3.145", unit: "mdpl", label: "Ketinggian Puncak" },
  { value: "6", unit: "jalur", label: "Jalur Resmi Pendakian" },
  { value: "12.000+", unit: "pendaki", label: "Pendaki Setiap Tahun" },
  { value: "2", unit: "hari", label: "Rata-rata Durasi Pendakian" },
];

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80"
          alt="Pemandangan panorama Gunung Merbabu dari kejauhan"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-foreground/75" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
              Gunung Merbabu dalam Angka
            </h2>
            <p className="text-white/65 text-lg max-w-lg mx-auto">
              Salah satu gunung paling dicintai di Pulau Jawa, dengan keanekaragaman
              alam yang luar biasa.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-center"
            >
              <div className="font-heading text-5xl sm:text-6xl font-bold text-white leading-none mb-1">
                {stat.value}
              </div>
              <div
                className="text-sm font-semibold mb-2"
                style={{ color: "oklch(0.85 0.12 68)" }}
              >
                {stat.unit}
              </div>
              <div className="text-sm text-white/55">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
