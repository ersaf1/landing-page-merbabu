import Link from "next/link";
import { Mountain, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  explore: [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Explore" },
    { href: "/jalur", label: "Jalur Pendakian" },
    { href: "/galeri", label: "Galeri" },
    { href: "/contact", label: "Contact" },
  ],
  jalur: [
    { href: "/jalur#selo", label: "Jalur Selo" },
    { href: "/jalur#wekas", label: "Jalur Wekas" },
    { href: "/jalur#suwanting", label: "Jalur Suwanting" },
    { href: "/jalur#cuntel", label: "Jalur Cuntel" },
    { href: "/jalur#thekelan", label: "Jalur Thekelan" },
    { href: "/jalur#sipit-urang", label: "Jalur Sipit Urang" },
  ],
  support: [
    { href: "/contact#faq", label: "FAQ" },
    { href: "/jalur#booking", label: "Booking SIMAKSI" },
    { href: "/contact", label: "Hubungi Kami" },
    { href: "/contact#kebijakan", label: "Kebijakan" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Mountain className="w-4 h-4 text-white" />
              </div>
              <span className="font-heading font-bold text-lg">Merbabu Explore</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Platform wisata resmi Gunung Merbabu. Informasi pendakian, galeri foto, dan booking SIMAKSI dalam satu tempat.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://instagram.com/merbabuexplore"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-xs font-bold"
                aria-label="Instagram Merbabu Explore"
              >
                IG
              </a>
              <a
                href="https://youtube.com/@merbabuexplore"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-xs font-bold"
                aria-label="YouTube Merbabu Explore"
              >
                YT
              </a>
              <a
                href="https://facebook.com/merbabuexplore"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-xs font-bold"
                aria-label="Facebook Merbabu Explore"
              >
                FB
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Navigasi</h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Jalur Pendakian</h3>
            <ul className="space-y-3">
              {footerLinks.jalur.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Info & Kontak</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white/40 mt-0.5 shrink-0" />
                <span className="text-sm text-white/60">Basecamp Selo, Boyolali, Jawa Tengah</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white/40 shrink-0" />
                <a href="tel:+6285100000000" className="text-sm text-white/60 hover:text-white transition-colors">
                  +62 851 0000 0000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-white/40 shrink-0" />
                <a href="mailto:info@merbabupexplore.id" className="text-sm text-white/60 hover:text-white transition-colors">
                  info@merbabuexplore.id
                </a>
              </li>
            </ul>
            <div className="mt-6 space-y-3">
              {footerLinks.support.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Merbabu Explore. Seluruh hak cipta dilindungi.
          </p>
          <p className="text-xs text-white/40">
            Gunung Merbabu, Jawa Tengah &mdash; 3.145 mdpl
          </p>
        </div>
      </div>
    </footer>
  );
}
