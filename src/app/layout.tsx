import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Merbabu Explore — Jelajahi Keindahan Gunung Merbabu",
    template: "%s | Merbabu Explore",
  },
  description:
    "Temukan keindahan Gunung Merbabu — savana, sunrise, jalur pendakian, dan galeri foto. Booking SIMAKSI, panduan jalur, dan informasi lengkap pendakian Merbabu.",
  keywords: [
    "Gunung Merbabu",
    "pendakian Merbabu",
    "jalur Selo",
    "SIMAKSI Merbabu",
    "wisata Merbabu",
    "hiking Jawa Tengah",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Merbabu Explore",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
