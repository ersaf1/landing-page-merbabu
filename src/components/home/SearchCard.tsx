"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const trails = [
  "Jalur Selo",
  "Jalur Wekas",
  "Jalur Suwanting",
  "Jalur Cuntel",
  "Jalur Thekelan",
  "Jalur Sipit Urang",
];

export default function SearchCard() {
  const router = useRouter();
  const [jalur, setJalur] = useState("");
  const [tanggalNaik, setTanggalNaik] = useState("");
  const [tanggalTurun, setTanggalTurun] = useState("");
  const [jumlah, setJumlah] = useState("1");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (jalur) params.set("jalur", jalur);
    if (tanggalNaik) params.set("naik", tanggalNaik);
    if (tanggalTurun) params.set("turun", tanggalTurun);
    if (jumlah) params.set("pendaki", jumlah);
    router.push(`/jalur#booking?${params.toString()}`);
  };

  return (
    <section className="relative z-20 -mt-16 pb-0">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <form
            onSubmit={handleSearch}
            className="bg-white rounded-2xl shadow-2xl shadow-black/10 border border-border p-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="jalur-search"
                  className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5"
                >
                  <MapPin className="w-3 h-3" />
                  Jalur Pendakian
                </label>
                <select
                  id="jalur-search"
                  value={jalur}
                  onChange={(e) => setJalur(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                >
                  <option value="">Semua Jalur</option>
                  {trails.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="tanggal-naik"
                  className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5"
                >
                  <Calendar className="w-3 h-3" />
                  Tanggal Naik
                </label>
                <input
                  id="tanggal-naik"
                  type="date"
                  value={tanggalNaik}
                  onChange={(e) => setTanggalNaik(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full h-11 px-3 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="tanggal-turun"
                  className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5"
                >
                  <Calendar className="w-3 h-3" />
                  Tanggal Turun
                </label>
                <input
                  id="tanggal-turun"
                  type="date"
                  value={tanggalTurun}
                  onChange={(e) => setTanggalTurun(e.target.value)}
                  min={tanggalNaik || new Date().toISOString().split("T")[0]}
                  className="w-full h-11 px-3 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="jumlah-pendaki"
                  className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5"
                >
                  <Users className="w-3 h-3" />
                  Jumlah Pendaki
                </label>
                <div className="flex gap-2">
                  <input
                    id="jumlah-pendaki"
                    type="number"
                    value={jumlah}
                    onChange={(e) => setJumlah(e.target.value)}
                    min="1"
                    max="50"
                    placeholder="1"
                    className="flex-1 h-11 px-3 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                  />
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-xl bg-primary text-white font-semibold text-sm flex items-center gap-2 hover:bg-primary/90 transition-colors whitespace-nowrap"
                  >
                    <Search className="w-4 h-4" />
                    Cari
                  </button>
                </div>
              </div>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
