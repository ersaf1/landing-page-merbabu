import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const basecamps = [
  {
    name: "Basecamp Selo",
    address: "Desa Selo, Kec. Selo, Boyolali, Jawa Tengah",
    phone: "+62 276 123456",
    hours: "Senin–Minggu, 06.00–22.00 WIB",
    color: "oklch(0.94 0.02 148)",
    accent: "oklch(0.38 0.11 148)",
  },
  {
    name: "Basecamp Wekas",
    address: "Desa Wekas, Kec. Pakis, Magelang, Jawa Tengah",
    phone: "+62 293 789012",
    hours: "Senin–Minggu, 06.00–22.00 WIB",
    color: "oklch(0.94 0.015 200)",
    accent: "oklch(0.40 0.10 200)",
  },
  {
    name: "Basecamp Thekelan",
    address: "Kopeng, Kec. Getasan, Kab. Semarang, Jawa Tengah",
    phone: "+62 298 345678",
    hours: "Senin–Minggu, 06.00–22.00 WIB",
    color: "oklch(0.95 0.015 100)",
    accent: "oklch(0.42 0.09 100)",
  },
];

export default function ContactInfo() {
  const waNumber = "6285100000000";
  const waMessage = encodeURIComponent(
    "Halo Merbabu Explore! Saya ingin bertanya tentang pendakian Gunung Merbabu."
  );

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Contact cards */}
          <div>
            <ScrollReveal>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-3">
                Informasi Kontak
              </h2>
              <p className="text-muted-foreground mb-8">
                Hubungi basecamp terdekat atau kontak pusat kami untuk informasi pendakian.
              </p>
            </ScrollReveal>

            <div className="space-y-4 mb-8">
              {basecamps.map((bc, i) => (
                <ScrollReveal key={bc.name} delay={i * 0.08}>
                  <div
                    className="rounded-2xl p-6 border border-border"
                    style={{ backgroundColor: bc.color }}
                  >
                    <h3 className="font-semibold text-foreground mb-3">{bc.name}</h3>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: bc.accent }} />
                        <span className="text-sm text-muted-foreground">{bc.address}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 shrink-0" style={{ color: bc.accent }} />
                        <a
                          href={`tel:${bc.phone.replace(/\s/g, "")}`}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {bc.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 shrink-0" style={{ color: bc.accent }} />
                        <span className="text-sm text-muted-foreground">{bc.hours}</span>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.2}>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${waNumber}?text=${waMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat via WhatsApp
                </a>
                <a
                  href="mailto:info@merbabuexplore.id"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-border text-foreground font-semibold text-sm hover:bg-muted transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Kirim Email
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Map embed + social */}
          <ScrollReveal delay={0.1}>
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden border border-border" style={{ height: "380px" }}>
                <iframe
                  title="Lokasi Basecamp Selo Gunung Merbabu"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.6!2d110.4541!3d-7.4567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a7c3b4f000001%3A0x1!2sBasecamp+Selo+Merbabu!5e0!3m2!1sid!2sid!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="rounded-2xl border border-border p-6" style={{ backgroundColor: "oklch(0.97 0.01 148)" }}>
                <h3 className="font-semibold text-foreground mb-4">Ikuti Kami</h3>
                <div className="flex items-center gap-3">
                  <a
                    href="https://instagram.com/merbabuexplore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border bg-white text-sm font-medium text-foreground hover:bg-muted transition-colors"
                    aria-label="Instagram Merbabu Explore"
                  >
                    <span className="text-xs font-bold">IG</span>
                    @merbabuexplore
                  </a>
                  <a
                    href="https://youtube.com/@merbabuexplore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border bg-white text-sm font-medium text-foreground hover:bg-muted transition-colors"
                    aria-label="YouTube Merbabu Explore"
                  >
                    <span className="text-xs font-bold">YT</span>
                    Merbabu Explore
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
