import Image from "next/image";

export default function GaleriHero() {
  return (
    <section className="relative h-[55vh] min-h-[400px] flex items-end">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=85"
          alt="Golden hour di Gunung Merbabu dengan panorama langit yang dramatis"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 w-full">
        <h1 className="font-heading text-5xl sm:text-6xl font-bold text-white mb-4">
          Moments From Merbabu
        </h1>
        <p className="text-white/70 text-lg max-w-xl">
          Keindahan Gunung Merbabu dalam satu lensa — setiap foto menceritakan seribu langkah perjalanan.
        </p>
      </div>
    </section>
  );
}
