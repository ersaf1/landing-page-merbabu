"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

const faqs = [
  {
    q: "Apa itu SIMAKSI dan apakah wajib?",
    a: "SIMAKSI (Surat Izin Masuk Kawasan Konservasi) adalah izin resmi yang dikeluarkan oleh Taman Nasional Gunung Merbabu (TNGM). Wajib dimiliki oleh setiap pendaki yang masuk kawasan. Tanpa SIMAKSI, pendaki tidak diperbolehkan melintas pos perizinan.",
  },
  {
    q: "Berapa biaya SIMAKSI Gunung Merbabu?",
    a: "Biaya SIMAKSI untuk WNI adalah Rp 20.000/orang/hari untuk hari kerja dan Rp 35.000/orang/hari untuk hari libur/akhir pekan. WNA dikenakan tarif berbeda. Harga dapat berubah sewaktu-waktu sesuai kebijakan TNGM.",
  },
  {
    q: "Jalur mana yang direkomendasikan untuk pemula?",
    a: "Jalur Wekas dari Magelang adalah jalur terpendek dan paling landai, sangat cocok untuk pemula. Jalur Selo juga direkomendasikan karena paling populer dengan akses basecamp yang lengkap dan pemandu yang mudah ditemukan.",
  },
  {
    q: "Apa saja perlengkapan wajib yang harus dibawa?",
    a: "Perlengkapan wajib: jaket tebal, sleeping bag, sepatu trekking, headlamp + baterai cadangan, rain cover atau jas hujan, air minum minimal 3 liter, logistik makanan, P3K dasar, trekking pole (opsional tapi sangat disarankan), dan obat-obatan pribadi.",
  },
  {
    q: "Kapan waktu terbaik mendaki Gunung Merbabu?",
    a: "Musim kemarau April hingga Oktober adalah waktu terbaik. Cuaca lebih stabil, jalur tidak licin, dan view lautan awan serta sunrise sangat jelas. Hindari mendaki saat musim hujan November–Maret karena jalur licin dan visibility buruk.",
  },
  {
    q: "Apakah tersedia pemandu atau porter?",
    a: "Ya, pemandu dan porter tersedia di setiap basecamp resmi. Sangat disarankan bagi pendaki pemula atau yang baru pertama kali mendaki Merbabu. Hubungi basecamp terdekat untuk informasi tarif dan ketersediaan.",
  },
  {
    q: "Berapa lama rata-rata pendakian Gunung Merbabu?",
    a: "Rata-rata 2 hari 1 malam. Hari pertama: naik dari basecamp ke area camping (6–10 jam tergantung jalur). Hari kedua: summit attack subuh (2–3 jam) lalu turun ke basecamp (4–6 jam). Total perjalanan sekitar 14–18 jam berjalan.",
  },
  {
    q: "Apa yang harus dilakukan jika cuaca buruk di gunung?",
    a: "Segera turun ke pos atau area yang lebih rendah dan terlindung. Jangan mendirikan tenda di tempat terbuka saat hujan lebat atau angin kencang. Hubungi petugas pos terdekat atau basecamp untuk bantuan. Keselamatan selalu menjadi prioritas utama.",
  },
];

export default function ContactFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24" style={{ backgroundColor: "oklch(0.97 0.01 148)" }}>
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Pertanyaan Umum
            </h2>
            <p className="text-muted-foreground text-lg">
              Jawaban untuk pertanyaan yang paling sering ditanyakan seputar pendakian Gunung Merbabu.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 0.04}>
              <div className="bg-white rounded-2xl border border-border overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
                  aria-expanded={open === i}
                >
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: open === i ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0"
                  >
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5">
                        <div className="h-px bg-border mb-4" />
                        <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
