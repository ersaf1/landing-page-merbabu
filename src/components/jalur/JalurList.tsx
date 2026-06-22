import Image from "next/image";
import { Clock, TrendingUp, MapPin, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const jalurData = [
  {
    id: "selo",
    name: "Jalur Selo",
    start: "Basecamp Selo, Boyolali",
    difficulty: "Sedang",
    difficultyColor: "text-yellow-700 bg-yellow-50",
    duration: "7–8 jam (naik)",
    distance: "8,2 km",
    altitude: "1.560 → 3.145 mdpl",
    description:
      "Jalur paling populer dan paling banyak digunakan. Medan bervariasi — hutan, savana, dan tanjakan terbuka. Pemandangan terbaik dengan akses termudah.",
    terrain: ["Hutan pinus", "Savana luas", "Tanjakan berbatu", "Medan terbuka"],
    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=800&q=80",
    alt: "Jalur Selo Gunung Merbabu dengan padang savana di latar belakang",
  },
  {
    id: "wekas",
    name: "Jalur Wekas",
    start: "Basecamp Wekas, Magelang",
    difficulty: "Mudah",
    difficultyColor: "text-green-700 bg-green-50",
    duration: "6–7 jam (naik)",
    distance: "7,5 km",
    altitude: "1.400 → 3.145 mdpl",
    description:
      "Jalur terpendek dengan medan yang lebih landai. Cocok untuk pemula dan pendaki keluarga. Melewati perkebunan warga dan hutan yang rindang.",
    terrain: ["Perkebunan warga", "Hutan lebat", "Medan landai", "Jalur lebar"],
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
    alt: "Jalur Wekas Gunung Merbabu melewati hutan hijau yang sejuk",
  },
  {
    id: "suwanting",
    name: "Jalur Suwanting",
    start: "Basecamp Suwanting, Magelang",
    difficulty: "Sulit",
    difficultyColor: "text-red-700 bg-red-50",
    duration: "9–10 jam (naik)",
    distance: "10,1 km",
    altitude: "1.350 → 3.145 mdpl",
    description:
      "Jalur paling menantang dengan kontur yang curam dan panjang. Direkomendasikan untuk pendaki berpengalaman. Namun, pemandangannya sangat memukau.",
    terrain: ["Tanjakan curam", "Jalur sempit", "Hutan tropis", "Tebing berbatu"],
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    alt: "Jalur Suwanting yang curam dan menantang di Gunung Merbabu",
  },
  {
    id: "cuntel",
    name: "Jalur Cuntel",
    start: "Basecamp Cuntel, Salatiga",
    difficulty: "Sedang",
    difficultyColor: "text-yellow-700 bg-yellow-50",
    duration: "8–9 jam (naik)",
    distance: "9,0 km",
    altitude: "1.450 → 3.145 mdpl",
    description:
      "Jalur dari sisi Salatiga dengan pemandangan kota yang indah di bawah. Melewati kawasan hutan TNGM yang asri dan beberapa mata air alami.",
    terrain: ["Hutan TNGM", "Mata air alami", "Tanjakan bertahap", "View Salatiga"],
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
    alt: "Jalur Cuntel Gunung Merbabu dari sisi Salatiga dengan pemandangan kota",
  },
  {
    id: "thekelan",
    name: "Jalur Thekelan",
    start: "Basecamp Thekelan, Kopeng",
    difficulty: "Sedang",
    difficultyColor: "text-yellow-700 bg-yellow-50",
    duration: "7–8 jam (naik)",
    distance: "8,8 km",
    altitude: "1.500 → 3.145 mdpl",
    description:
      "Jalur melalui kawasan wisata Kopeng yang sejuk. Trek bervariasi dengan pemandangan hutan cemara yang sangat instagrammable dan udara yang segar.",
    terrain: ["Hutan cemara", "Kawasan Kopeng", "Medan bervariasi", "Udara segar"],
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80",
    alt: "Jalur Thekelan Gunung Merbabu melalui hutan cemara yang indah di kawasan Kopeng",
  },
  {
    id: "sipit-urang",
    name: "Jalur Sipit Urang",
    start: "Basecamp Sipit Urang, Boyolali",
    difficulty: "Sulit",
    difficultyColor: "text-red-700 bg-red-50",
    duration: "9–11 jam (naik)",
    distance: "10,5 km",
    altitude: "1.380 → 3.145 mdpl",
    description:
      "Jalur paling jarang digunakan, memberikan pengalaman pendakian yang tenang dan sunyi. Trek panjang dengan medan yang bervariasi dan alam yang masih sangat alami.",
    terrain: ["Alam liar", "Jalur jarang", "Medan panjang", "Sangat sepi"],
    image: "https://images.unsplash.com/photo-1536257104079-aa99c6460a5a?w=800&q=80",
    alt: "Jalur Sipit Urang Gunung Merbabu yang sepi dan alami",
  },
];

const difficultyLabel: Record<string, string> = {
  Mudah: "Cocok untuk pemula",
  Sedang: "Diperlukan pengalaman dasar",
  Sulit: "Untuk pendaki berpengalaman",
};

export default function JalurList() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-12">
            6 Jalur Resmi Pendakian
          </h2>
        </ScrollReveal>

        <div className="space-y-8">
          {jalurData.map((jalur, i) => (
            <ScrollReveal key={jalur.id} delay={i * 0.06}>
              <article
                id={jalur.id}
                className="group grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all duration-500"
              >
                <div className="lg:col-span-2 relative aspect-video lg:aspect-auto min-h-[220px]">
                  <Image
                    src={jalur.image}
                    alt={jalur.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                  />
                </div>

                <div className="lg:col-span-3 p-7 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <h3 className="font-heading text-2xl font-bold text-foreground">
                        {jalur.name}
                      </h3>
                      <span
                        className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${jalur.difficultyColor}`}
                      >
                        {jalur.difficulty}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-x-6 gap-y-2 mb-4">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        {jalur.start}
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {jalur.duration}
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <TrendingUp className="w-4 h-4" />
                        {jalur.altitude}
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {jalur.description}
                    </p>
                    <p className="text-xs text-muted-foreground/70 mb-4">
                      {difficultyLabel[jalur.difficulty]}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {jalur.terrain.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{
                            backgroundColor: "oklch(0.94 0.02 148)",
                            color: "oklch(0.38 0.11 148)",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <a
                      href="#booking"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Booking Jalur Ini
                    </a>
                    <a
                      href={`#${jalur.id}`}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors"
                    >
                      Detail
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
