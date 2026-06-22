import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="relative h-[50vh] min-h-[360px] flex items-end">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1510797215324-95aa89f43c33?w=1920&q=85"
          alt="Basecamp Gunung Merbabu dengan pemandangan pegunungan di latar belakang"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 w-full">
        <p className="text-white/65 text-sm font-medium mb-3">Kami siap membantu</p>
        <h1 className="font-heading text-5xl sm:text-6xl font-bold text-white mb-4">
          Hubungi Kami
        </h1>
        <p className="text-white/70 text-lg max-w-lg">
          Punya pertanyaan tentang pendakian atau butuh bantuan booking? Kami selalu siap.
        </p>
      </div>
    </section>
  );
}
