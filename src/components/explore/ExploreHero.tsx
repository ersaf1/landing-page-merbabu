import Image from "next/image";

export default function ExploreHero() {
  return (
    <section className="relative h-[55vh] min-h-[400px] flex items-end">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=85"
          alt="Lautan awan dari puncak Gunung Merbabu saat pagi hari"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 w-full">
        <p className="text-white/65 text-sm font-medium mb-3">Gunung Merbabu, Jawa Tengah</p>
        <h1 className="font-heading text-5xl sm:text-6xl font-bold text-white mb-4">
          Explore Merbabu
        </h1>
        <p className="text-white/70 text-lg max-w-lg">
          Setiap sudut Gunung Merbabu menyimpan keindahan yang berbeda. Temukan spot favorit mu.
        </p>
      </div>
    </section>
  );
}
